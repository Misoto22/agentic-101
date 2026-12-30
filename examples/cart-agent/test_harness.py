from types import SimpleNamespace as NS
import harness

def reply(stop, *blocks):
    return NS(stop_reason=stop, content=list(blocks), usage=NS(input_tokens=100))

script = [
    reply("tool_use", NS(type="tool_use", id="t1", name="write_file",
                         input={"path": "hello.txt", "content": "hi"})),
    reply("end_turn", NS(type="text", text="done")),
]
harness.client = NS(messages=NS(create=lambda **request: script.pop(0)))
harness.input = lambda question: "n"       # the user refuses

assert harness.agent("write a file") == "done"
assert not (harness.ROOT / "hello.txt").exists()
print("refusal works")
