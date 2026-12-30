import subprocess
from pathlib import Path
import anthropic

MODEL = "claude-opus-5-6"
MAX_STEPS = 30          # passes through the loop per run
COMPACT_AT = 60_000     # input tokens
ROOT = Path.cwd().resolve()
MEMORY = ROOT / "MEMORY.md"
client = anthropic.Anthropic()

# Tools: a description for the model, a function for the harness.
def read_file(path):
    return inside(path).read_text()[:20_000]

def write_file(path, content):
    inside(path).write_text(content)
    return f"wrote {path}"

def run(command):
    p = subprocess.run(command, shell=True, cwd=ROOT, capture_output=True, text=True, timeout=120)
    return f"exit {p.returncode}\n{(p.stdout + p.stderr)[-8_000:]}"

def remember(note):
    with MEMORY.open("a") as f:
        f.write(f"- {note}\n")
    return "saved for future runs"

def inside(path):
    full = (ROOT / path).resolve()
    if not full.is_relative_to(ROOT):
        raise PermissionError(f"{path} is outside the project")
    return full

def tool(fn, description, *params):
    schema = {"type": "object", "properties": {p: {"type": "string"} for p in params},
              "required": list(params), "additionalProperties": False}
    return fn, {"name": fn.__name__, "description": description, "input_schema": schema}

TOOLS = {fn.__name__: (fn, spec) for fn, spec in [
    tool(read_file, "Read a text file in the project.", "path"),
    tool(write_file, "Create or replace a file in the project.", "path", "content"),
    tool(run, "Run a shell command in the project folder.", "command"),
    tool(remember, "Save one lasting fact about this project.", "note"),
]}
SPECS = [spec for _, spec in TOOLS.values()]

# Permission: the harness decides.
ALLOWED = {"read_file"}   # saving a note asks too: it enters every later run

def permitted(name, args):
    if name in ALLOWED:
        return True
    return input(f"Allow {name} {args}? [y/N] ").strip().lower() == "y"

def execute(call):
    result = {"type": "tool_result", "tool_use_id": call.id}
    try:
        if call.name not in TOOLS:
            raise ValueError(f"unknown tool {call.name}")
        if not permitted(call.name, call.input):
            raise PermissionError("the user said no")
        return {**result, "content": TOOLS[call.name][0](**call.input)}
    except Exception as e:
        return {**result, "content": f"{type(e).__name__}: {e}", "is_error": True}

def ask(system, messages, **extra):
    return client.messages.create(model=MODEL, max_tokens=16_000, system=system,
                                  tools=SPECS, messages=messages, **extra)

def text_of(reply):
    return "".join(b.text for b in reply.content if b.type == "text")

def compact(system, messages, task):
    note = "Pause here. Summarise what was done, what you learned and what is left."
    messages[-1]["content"].append({"type": "text", "text": note})
    reply = ask(system, messages, tool_choice={"type": "none"})
    if reply.stop_reason != "end_turn":
        raise RuntimeError(f"compaction failed: {reply.stop_reason}")
    return [{"role": "user", "content": f"Task: {task}\n\nProgress so far:\n{text_of(reply)}"}]

def agent(task):
    memory = MEMORY.read_text() if MEMORY.exists() else "(empty)"
    system = f"You are a careful coding agent. Check your work.\n\nProject memory:\n{memory}"
    messages = [{"role": "user", "content": task}]
    for _ in range(MAX_STEPS):
        reply = ask(system, messages)
        if reply.stop_reason == "end_turn":
            return text_of(reply)
        if reply.stop_reason != "tool_use":
            raise RuntimeError(f"stopped early: {reply.stop_reason}")
        messages.append({"role": "assistant", "content": reply.content})
        calls = [b for b in reply.content if b.type == "tool_use"]
        messages.append({"role": "user", "content": [execute(c) for c in calls]})
        if reply.usage.input_tokens > COMPACT_AT:
            messages = compact(system, messages, task)
    return f"Stopped after {MAX_STEPS} steps."

if __name__ == "__main__":
    print(agent(input("Task: ")))
