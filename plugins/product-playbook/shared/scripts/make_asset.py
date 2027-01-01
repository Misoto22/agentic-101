#!/usr/bin/env python3
"""Make one image or video with whichever generator this computer has.

  make_asset.py image "a paper crane, soft window light" --out crane.png [--ref master.png] [--aspect 1:1]
  make_asset.py video "slow drift of clouds" --ref sky.png --out sky.mp4 [--seconds 5] --max-usd 1
  make_asset.py list

Generators come from the settings file (see product-setup): the Antigravity CLI, fal, the Gemini API, the OpenAI API or
any server that copies it, and your own command, which can be a model on another machine. A paid generator runs only
with --max-usd, which the user has agreed to. With --log, that limit covers everything recorded in the log.
Exit 0: made. 1: failed. 2: wrong use. 3: no generator available. 4: would cost more than allowed, or cost unknown.
"""
import argparse
import base64
import datetime
import json
import mimetypes
import os
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.parse
import urllib.request

CONFIG = pathlib.Path(os.environ.get("PRODUCT_PLAYBOOK_CONFIG", "~/.config/product-playbook/config.json")).expanduser()
BUILT_IN = {
    "antigravity": {"type": "antigravity", "kinds": ["image"], "paid": False},
    "gemini": {"type": "gemini", "kinds": ["image"], "paid": True, "key_env": "GEMINI_API_KEY", "model": "gemini-nano-banana-3",
               "base_url": "https://generativelanguage.googleapis.com/v1beta"},
    "openai": {"type": "openai", "kinds": ["image"], "paid": True, "key_env": "OPENAI_API_KEY", "model": "gpt-image-2.6-flare",
               "base_url": "https://api.openai.com/v1"},
    "fal": {"type": "fal", "kinds": ["image", "video"], "paid": True, "key_env": "FAL_KEY", "model": "fal-ai/nano-banana-pro",
            "edit_model": "fal-ai/nano-banana-pro/edit", "video_model": "kling/v4/image-to-video",
            "base_url": "https://queue.fal.run", "price_url": "https://api.fal.ai/v1/models/pricing/estimate"},
}
MAGIC = {"image": (b"\x89PNG", b"\xff\xd8\xff", b"RIFF", b"GIF8"), "video": (b"\x1aE\xdf\xa3",)}


class Stop(Exception):
    def __init__(self, code, text):
        super().__init__(text)
        self.code = code


def settings():
    """Built-in generators plus the user's. Only the user's own file is read: it can name commands to run."""
    try:
        conf = json.loads(CONFIG.read_text())
    except FileNotFoundError:
        conf = {}
    except ValueError as e:
        raise Stop(2, f"{CONFIG} is not valid JSON: {e}")
    gens = {n: dict(v) for n, v in BUILT_IN.items()}
    for n, v in conf.get("generators", {}).items():
        base = gens.get(n, {"kinds": ["image"], "paid": v.get("type") != "command"})
        gens[n] = {**base, **v}
    return conf, gens


def key(g):
    if g.get("key_command"):
        r = subprocess.run(g["key_command"], capture_output=True, text=True, timeout=60)
        return r.stdout.strip() if r.returncode == 0 else ""
    return os.environ.get(g.get("key_env", ""), "")


def agy():
    return shutil.which("agy") or next((p for p in [os.path.expanduser("~/.local/bin/agy")] if os.access(p, os.X_OK)), None)


def ready(g):
    """'' when it can be tried, otherwise what is missing. Does not run key commands or use the network."""
    t = g.get("type")
    if t == "antigravity":
        return "" if agy() else "Antigravity CLI is not installed"
    if t == "command":
        c = g.get("command") or []
        return "" if c and shutil.which(os.path.expanduser(c[0])) else "its command was not found"
    if t in ("openai", "gemini", "fal"):
        if g.get("key_command") or not g.get("key_env") or os.environ.get(g["key_env"]):
            return ""
        return f"{g['key_env']} is not set"
    return f"unknown type {t!r}"


def choose(kind, name, conf, gens, may_pay):
    if name:
        if name not in gens:
            raise Stop(2, f"no generator called {name}")
        order = [name]
    else:
        first = conf.get(kind, {}).get("generator")
        order = ([first] if first in gens else []) + sorted((n for n in gens if n != first), key=lambda n: gens[n]["paid"])
    why = []
    for n in order:
        g = gens[n]
        problem = f"does not make {kind}s" if kind not in g["kinds"] else ready(g)
        if not problem and g["paid"] and not may_pay:
            problem = "costs money: agree a limit with the user, then pass --max-usd"
        if not problem:
            return n, g
        why.append(f"  {n}: {problem}")
    paid = any("costs money" in w for w in why)
    raise Stop(4 if paid else 3, f"No {kind} generator to use:\n" + "\n".join(why) +
               "\nWithout one: keep the prompt in the repository, and draw in SVG or code, or render in Blender.")


def call(url, body=None, headers=None, timeout=300):
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(url, data=data, headers={"Content-Type": "application/json", "User-Agent": "product-playbook", **(headers or {})})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        raise Stop(1, f"{urllib.parse.urlsplit(url).netloc} answered {e.code}: {e.read(600).decode(errors='replace')}")
    except (urllib.error.URLError, TimeoutError, ValueError) as e:
        raise Stop(1, f"{urllib.parse.urlsplit(url).netloc}: {e}")


def fetch(url):
    if url.startswith("data:"):
        return base64.b64decode(url.split(",", 1)[1])
    p = urllib.parse.urlsplit(url)
    if p.scheme != "https" and p.hostname not in ("127.0.0.1", "localhost"):
        raise Stop(1, "the result is not on https")
    with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "product-playbook"}), timeout=300) as r:
        return r.read()


def mime(p):
    return mimetypes.guess_type(p)[0] or "image/png"


def b64(p):
    return base64.b64encode(pathlib.Path(p).read_bytes()).decode()


FORMATS = {".png": (b"\x89PNG", "png"), ".jpg": (b"\xff\xd8", "jpeg"), ".jpeg": (b"\xff\xd8", "jpeg")}


def save(data, out):
    """Generators may answer JPEG for a .png name: convert, so the name tells the truth."""
    magic, fmt = FORMATS.get(out.suffix.lower(), (b"", ""))
    if data.startswith(magic):
        out.write_bytes(data)
        return
    with tempfile.TemporaryDirectory() as tmp:
        src = pathlib.Path(tmp, "in")
        src.write_bytes(data)
        for tool, cmd in (("magick", ["magick", str(src), f"{fmt}:{out}"]), ("sips", ["sips", "-s", "format", fmt, str(src), "--out", str(out)])):
            if shutil.which(tool) and subprocess.run(cmd, capture_output=True).returncode == 0:
                return
    out.write_bytes(data)
    print(f"note: {out.name} is not really {fmt}; no converter found", file=sys.stderr)


def add_to_log(path, entry):
    """Read again under a lock: several pictures may finish at once."""
    lock = pathlib.Path(str(path) + ".lock")
    for _ in range(100):
        try:
            lock.touch(exist_ok=False)
            break
        except FileExistsError:
            time.sleep(0.1)
    try:
        p = pathlib.Path(path)
        log = json.loads(p.read_text()) if p.exists() else []
        p.write_text(json.dumps(log + [entry], indent=1, ensure_ascii=False) + "\n")
    finally:
        lock.unlink(missing_ok=True)


def by_antigravity(g, a):
    """agy saves under its own folder and prints the paths. Take only paths it names, so parallel runs cannot mix."""
    brain = pathlib.Path("~/.gemini/antigravity-cli/brain").expanduser()
    refs = "".join(f"\n- {os.path.abspath(r)}" for r in a.ref)
    task = ("Use the image-generator subagent to make exactly one image. Wait until the file exists."
            + (f"\nRead these reference images first and pass them to it:{refs}" if refs else "")
            + f"\nAspect ratio: {a.aspect}\nImage: {a.prompt}\n\nReply with only the full path of the image file.")
    cmd = [agy(), "-p", task, "--mode", "accept-edits", "--print-timeout", "300s"]
    for d in sorted({os.path.dirname(os.path.abspath(r)) for r in a.ref}):
        cmd += ["--add-dir", d]
    start = time.time() - 2
    for wait in (0, 45, 90):  # several pictures at once meet a short rate limit
        time.sleep(wait)
        with tempfile.TemporaryDirectory() as tmp:
            r = subprocess.run(cmd, cwd=tmp, capture_output=True, text=True, timeout=360, stdin=subprocess.DEVNULL)
        if not re.search(r"\b429\b|RESOURCE_EXHAUSTED|rate limit|quota", r.stdout + r.stderr, re.I):
            break
    for m in re.findall(r"/[^\n`\"')\]]+?\.(?:png|jpe?g|webp)", r.stdout, re.I):
        p = pathlib.Path(m)
        if p.is_file() and brain.resolve() in p.resolve().parents and p.stat().st_mtime >= start:
            return p.read_bytes()
    new = [str(p) for p in brain.rglob("*") if p.suffix.lower() in (".png", ".jpg", ".jpeg", ".webp") and p.stat().st_mtime >= start]
    if new:  # not taken by itself: another run could have made it
        raise Stop(1, "Antigravity did not name its file. Made since the start; look, and copy the right one:\n  " + "\n  ".join(new[:8]))
    raise Stop(1, "Antigravity made no image; `agy usage` shows what is left and when it resets: " + (r.stdout + r.stderr).strip()[-500:])


def by_command(g, a):
    """The request goes in as JSON on standard input, never on the command line; the file comes back on standard output."""
    req = {"kind": a.kind, "prompt": a.prompt, "aspect": a.aspect, "seconds": a.seconds, "model": a.model or g.get("model", ""),
           "refs": [{"mime": mime(r), "data": b64(r)} for r in a.ref]}
    cmd = [os.path.expanduser(c) if c.startswith("~/") and i == 0 else c for i, c in enumerate(g["command"])]
    r = subprocess.run(cmd, input=json.dumps(req).encode(), capture_output=True, timeout=g.get("timeout", 900))
    if r.returncode:
        raise Stop(1, f"the command failed ({r.returncode}): {r.stderr.decode(errors='replace')[-500:]}")
    return r.stdout


def by_openai(g, a):
    size = {"1:1": "1024x1024"}.get(a.aspect)
    if not size:
        w, h = map(int, a.aspect.split(":"))
        size = "1536x1024" if w > h else "1024x1536"
    body = {"model": a.model or g.get("model", ""), "prompt": a.prompt, "n": 1, "size": size}
    if a.ref:
        body["images"] = [{"image_url": f"data:{mime(r)};base64,{b64(r)}"} for r in a.ref]
    k = key(g)
    d = call(f"{g['base_url']}/images/{'edits' if a.ref else 'generations'}", body, {"Authorization": f"Bearer {k}"} if k else {})
    item = d["data"][0]
    return base64.b64decode(item["b64_json"]) if item.get("b64_json") else fetch(item["url"])


def by_gemini(g, a):
    body = {"model": a.model or g["model"], "input": [{"type": "text", "text": a.prompt}]
            + [{"type": "image", "mime_type": mime(r), "data": b64(r)} for r in a.ref],
            "response_format": {"type": "image", "aspect_ratio": a.aspect}}
    d = call(f"{g['base_url']}/interactions", body, {"x-goog-api-key": key(g), "Api-Revision": "2026-05-20"})
    for step in d.get("steps", []):
        for c in step.get("content", []) if step.get("type") == "model_output" else []:
            if c.get("type") == "image":
                return base64.b64decode(c["data"])
    raise Stop(1, "Gemini returned no image: " + json.dumps(d)[:400])


def fal_request(g, a):
    refs = [f"data:{mime(r)};base64,{b64(r)}" for r in a.ref]
    if a.kind == "video":
        if not refs:
            raise Stop(2, "video starts from a still: pass --ref")
        return a.model or g["video_model"], {"prompt": a.prompt, "start_image_url": refs[0], "duration": a.seconds, "resolution": "1080p"}
    body = {"prompt": a.prompt, "aspect_ratio": a.aspect, "num_images": 1, "output_format": "png"}
    if refs:
        body["image_urls"] = refs
    return a.model or (g["edit_model"] if refs else g["model"]), body


def by_fal(g, a):
    model, body = fal_request(g, a)
    h = {"Authorization": f"Key {key(g)}"}
    job = call(f"{g['base_url']}/{model}", body, h)
    host = urllib.parse.urlsplit(g["base_url"]).netloc
    if any(urllib.parse.urlsplit(job[u]).netloc != host for u in ("status_url", "response_url")):
        raise Stop(1, "unexpected address in the answer")
    end = time.time() + 1200
    while (state := call(job["status_url"], headers=h).get("status")) != "COMPLETED":
        if state not in ("IN_QUEUE", "IN_PROGRESS") or time.time() > end:
            raise Stop(1, f"the job stopped as {state}")
        time.sleep(float(g.get("poll", 3)))
    out = call(job["response_url"], headers=h)
    return fetch(out["video"]["url"] if a.kind == "video" else out["images"][0]["url"])


def price(g, a):
    """Dollars for this request, or None when the service gives no estimate."""
    if not g["paid"]:
        return 0.0
    if g["type"] == "fal":
        model, body = fal_request(g, a)
        slim = {k: v for k, v in body.items() if not k.endswith(("_url", "_urls"))}
        try:
            d = call(g["price_url"], {"items": [{"endpoint_id": model, "input": slim}]}, {"Authorization": f"Key {key(g)}"}, 30)
            return float(d["cost_total"])
        except (Stop, KeyError, TypeError, ValueError):
            return None
    return float(g["usd_each"]) if g.get("usd_each") is not None else None


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("kind", choices=["image", "video", "list"])
    ap.add_argument("prompt", nargs="?", default="")
    ap.add_argument("--out")
    ap.add_argument("--ref", action="append", default=[], help="reference or start image; repeat for more")
    ap.add_argument("--aspect", default="1:1")
    ap.add_argument("--seconds", type=int, default=5)
    ap.add_argument("--generator")
    ap.add_argument("--model")
    ap.add_argument("--max-usd", type=float, default=0, help="limit agreed with the user; with --log it is the total")
    ap.add_argument("--unknown-cost-ok", action="store_true", help="the user agreed although no estimate is available")
    ap.add_argument("--log", help="JSON file recording prompt, generator, model, date and cost of each file")
    ap.add_argument("--dry-run", action="store_true", help="say which generator and price, make nothing")
    a = ap.parse_args()
    conf, gens = settings()
    if a.kind == "list":
        for n, g in gens.items():
            print(f"{n:<14}{'+'.join(g['kinds']):<13}{'paid' if g['paid'] else 'free':<6}{ready(g) or 'can be tried'}")
        return 0
    if not a.prompt or not (a.out or a.dry_run):
        raise Stop(2, "a prompt and --out are needed")
    if not re.fullmatch(r"\d+:\d+", a.aspect):
        raise Stop(2, "--aspect looks like 16:9")
    for r in a.ref:
        if not os.path.isfile(r):
            raise Stop(2, f"not found: {r}")
    out = pathlib.Path(a.out) if a.out else None
    if out and out.exists():
        raise Stop(2, f"{out} exists already; choose another name")
    log = json.loads(pathlib.Path(a.log).read_text()) if a.log and os.path.exists(a.log) else []
    name, g = choose(a.kind, a.generator, conf, gens, a.max_usd > 0 or a.dry_run)
    cost = price(g, a)
    spent = sum(x.get("usd") or 0 for x in log)
    if a.dry_run:
        print(f"{name}: {'price unknown' if cost is None else f'about ${cost:.2f}'}; ${spent:.2f} recorded so far")
        return 0
    if cost is None and not a.unknown_cost_ok:
        raise Stop(4, f"{name} gives no estimate. Look up its price, ask the user, then pass --unknown-cost-ok.")
    if cost and spent + cost > a.max_usd:
        raise Stop(4, f"${spent:.2f} spent and about ${cost:.2f} more would pass the limit of ${a.max_usd:.2f}")
    data = {"antigravity": by_antigravity, "command": by_command, "openai": by_openai, "gemini": by_gemini, "fal": by_fal}[g["type"]](g, a)
    if not (data.startswith(MAGIC[a.kind]) or (a.kind == "video" and data[4:8] == b"ftyp")):
        raise Stop(1, f"{name} did not return a {a.kind} file")
    out.parent.mkdir(parents=True, exist_ok=True)
    save(data, out)
    if a.log:
        model = a.model or (fal_request(g, a)[0] if g["type"] == "fal" else g.get("model", ""))
        entry = {"file": os.path.relpath(out, os.path.dirname(os.path.abspath(a.log))), "generator": name, "model": model,
                    "prompt": a.prompt, "refs": [os.path.basename(r) for r in a.ref],
                    "date": datetime.date.today().isoformat(), "usd": cost}
        add_to_log(a.log, entry)
    print(out)
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Stop as e:
        print(e, file=sys.stderr)
        sys.exit(e.code)
    except subprocess.TimeoutExpired:
        print("timed out", file=sys.stderr)
        sys.exit(1)
