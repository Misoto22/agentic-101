#!/usr/bin/env python3
"""Report what this computer can and cannot do for a product. Read-only: installs, signs in to and changes nothing.

  doctor.py --for web,ios,android,rust,infra,visuals,growth [--online] [--json]

Without --online, accounts are listed as "not checked", never as working. With it, the command asks GitHub and
Cloudflare who is signed in. Exit 1 when something required for the chosen parts is missing or signed out.
"""
import argparse
import glob
import json
import os
import pathlib
import re
import shutil
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.dont_write_bytecode = True
import make_asset  # noqa: E402  the one owner of the generator list

R, S, O = "required", "recommended", "optional"
# name, need, commands (any one), what it is for, how to get it
TOOLS = {
    "core": [("git", R, ["git"], "history", "https://git-scm.com"),
             ("GitHub CLI", S, ["gh"], "repository, pull requests", "https://cli.github.com")],
    "web": [("Node.js", R, ["node"], "site build", "https://nodejs.org"),
            ("package manager", R, ["pnpm", "npm", "bun"], "site build", "https://pnpm.io/installation")],
    "infra": [("OpenTofu", R, ["tofu"], "DNS, storage and access as code", "https://opentofu.org/docs/intro/install/"),
              ("Wrangler", S, ["wrangler", "npx"], "Cloudflare deploys", "npm install --save-dev wrangler in the project")],
    "ios": [("Xcode", R, ["xcodebuild"], "Apple builds", "Mac App Store"),
            ("XcodeGen", S, ["xcodegen"], "project file from text", "https://github.com/yonaskolb/XcodeGen")],
    "android": [("Java", R, ["java", "/Applications/Android Studio.app/Contents/jbr/Contents/Home/bin/java", "/opt/homebrew/opt/openjdk/bin/java"], "Android builds", "install Android Studio"),
                ("adb", S, ["adb", "~/Library/Android/sdk/platform-tools/adb", "~/Android/Sdk/platform-tools/adb"], "run on a device", "install Android Studio")],
    "rust": [("Rust", R, ["cargo"], "shared core", "https://rustup.rs")],
    "growth": [("uv", O, ["uvx"], "runs the Search Console server", "https://docs.astral.sh/uv/")],
    "visuals": [("Blender", O, ["blender", "/Applications/Blender.app/Contents/MacOS/Blender"], "3D objects and light", "https://www.blender.org/download/"),
                ("ffmpeg", O, ["ffmpeg"], "video loops and conversion", "https://ffmpeg.org/download.html"),
                ("ImageMagick", O, ["magick"], "resize and convert", "https://imagemagick.org"),
                ("SVG renderer", O, ["rsvg-convert", "magick", "inkscape"], "icons to pixels", "https://wiki.gnome.org/Projects/LibRsvg")],
}


STUBS = {"git": ["--version"], "java": ["-version"]}


def run(*cmd, timeout=40):
    try:
        r = subprocess.run(cmd, capture_output=True, text=True, timeout=timeout, stdin=subprocess.DEVNULL)
        return r.returncode, r.stdout + r.stderr
    except (OSError, subprocess.TimeoutExpired):
        return 1, ""


def account(name, need, ok, online, purpose, fix):
    state = "not checked" if not online else "ok" if ok() else "signed out"
    return (name, need, state, purpose, {"ok": "", "signed out": fix}.get(state, "add --online"))


def search_console_server():
    """Name of a Search Console MCP server in the settings of Claude Code or Codex. Names only: the rest can hold keys."""
    def claude(path):
        try:
            conf = json.loads(pathlib.Path(path).expanduser().read_text("utf-8"))
        except (OSError, ValueError):
            return
        project = conf.get("projects", {}).get(os.getcwd(), {})
        for name, server in {**conf.get("mcpServers", {}), **project.get("mcpServers", {})}.items():
            yield name, " ".join(map(str, [server.get("command", ""), *server.get("args", []), server.get("url", "")]))
    found = [*claude("~/.claude.json"), *claude(".mcp.json")]
    try:
        codex = pathlib.Path("~/.codex/config.toml").expanduser().read_text("utf-8")
        found += [(name, body) for name, body in re.findall(r"^\[mcp_servers\.([\w-]+)\]\n((?:(?!\[).*\n?)*)", codex, re.M)]
    except OSError:
        pass
    return next((n for n, how in found if re.search(r"search.?console|\bgsc", f"{n} {how}", re.I)), "")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--for", dest="parts", default="web,infra,visuals", help="comma-separated: " + ", ".join(k for k in TOOLS if k != "core"))
    ap.add_argument("--online", action="store_true")
    ap.add_argument("--json", action="store_true")
    a = ap.parse_args()
    parts = [p.strip() for p in a.parts.split(",") if p.strip()]
    if bad := [p for p in parts if p not in TOOLS]:
        ap.error("unknown part: " + ", ".join(bad))
    rows = []
    for part in dict.fromkeys(["core", *parts]):
        for name, need, cmds, purpose, get in TOOLS[part]:
            # macOS ships placeholders for some commands that only offer an install
            found = next((c for c in map(os.path.expanduser, cmds) if shutil.which(c) and not (c in STUBS and run(c, *STUBS[c])[0])), None)
            rows.append((name, need, "ok" if found else "missing", purpose, os.path.basename(found) if found else get))
    if shutil.which("gh"):
        rows.append(account("GitHub account", S, lambda: run("gh", "auth", "status")[0] == 0, a.online, "push, checks", "gh auth login"))
    if "infra" in parts:
        w = ["wrangler"] if shutil.which("wrangler") else ["npx", "--no-install", "wrangler"]
        token = bool(os.environ.get("CLOUDFLARE_API_TOKEN"))
        rows.append(account("Cloudflare account", S, lambda: "not authenticated" not in (o := run(*w, "whoami"))[1].lower() and o[0] == 0,
                            a.online, "deploy", "wrangler login"))
        rows.append(("Cloudflare token", O, "ok" if token else "missing", "OpenTofu plan and apply", "" if token else "CLOUDFLARE_API_TOKEN, from the user's password manager"))
    if "ios" in parts and shutil.which("xcodebuild"):
        code, out = run("xcodebuild", "-version")
        rows.append(("Xcode set up", R, "ok" if code == 0 else "problem", "Apple builds", out.split("\n")[0] if code == 0 else "open Xcode once; xcode-select -p"))
        n = len(re.findall(r"^iOS ", run("xcrun", "simctl", "list", "runtimes")[1], re.M))
        rows.append(("iOS simulator", S, "ok" if n else "missing", "run and screenshot", f"{n} runtimes" if n else "Xcode, Settings, Components"))
    if "android" in parts:
        sdk = os.environ.get("ANDROID_HOME") or next(iter(glob.glob(os.path.expanduser("~/Library/Android/sdk")) + glob.glob(os.path.expanduser("~/Android/Sdk"))), "")
        rows.append(("Android SDK", R, "ok" if os.path.isdir(sdk) else "missing", "Android builds", "" if sdk else "install Android Studio"))
        if "rust" in parts:
            ndk = glob.glob(os.path.join(sdk, "ndk", "*")) if sdk else []
            rows.append(("Android NDK", R, "ok" if ndk else "missing", "Rust core on Android", "" if ndk else "sdkmanager --install 'ndk;<version>'"))
            rows.append(("cargo-ndk", S, "ok" if shutil.which("cargo-ndk") else "missing", "Rust core on Android", "" if shutil.which("cargo-ndk") else "cargo install cargo-ndk"))
    if "rust" in parts and shutil.which("rustup"):
        have = run("rustup", "target", "list", "--installed")[1].split()
        need = {"ios": ["aarch64-apple-ios", "aarch64-apple-ios-sim"], "android": ["aarch64-linux-android", "x86_64-linux-android"]}
        for part in ("ios", "android"):
            lack = [t for t in need[part] if t not in have] if part in parts else []
            if part in parts:
                rows.append((f"Rust targets for {part}", R, "missing" if lack else "ok", "shared core", "rustup target add " + " ".join(lack) if lack else ""))
    if {"web", "visuals"} & set(parts):
        chrome = [c for c in ("google-chrome", "chromium", "chrome") if shutil.which(c)] or glob.glob("/Applications/Google Chrome.app")
        rows.append(("browser", S, "ok" if chrome else "missing", "screenshots", "" if chrome else "https://www.google.com/chrome/"))
    if "growth" in parts:
        name = search_console_server()
        rows.append(("Search Console server", O, "not tested" if name else "missing", "queries, places and indexing",
                     f"{name}; list the properties to be sure" if name else "product-setup, part 5; a claude.ai connector does not show here"))
    if "visuals" in parts:
        conf, gens = make_asset.settings()
        for n, g in gens.items():
            why = make_asset.ready(g)
            if a.online and not why and g["type"] == "antigravity":
                left = re.findall(r"Gemini Models\s+(.+?) Remaining\s+(\d+)%", run(make_asset.agy(), "usage")[1])
                why = "" if left and all(int(p) for _, p in left) else "signed out, or no quota left: run agy usage"
            rows.append((f"{n} ({'+'.join(g['kinds'])}{', paid' if g['paid'] else ''})", O, "missing" if why else "not tested", "generated art", why or "found; make one test picture to be sure"))
    print_rows(rows, a.json)
    conf = make_asset.CONFIG
    if not a.json:
        print(f"\nSettings: {conf} {'found' if conf.exists() else 'not there; the defaults are used'}")
    return int(any(need == R and state != "ok" for _, need, state, *_ in rows))


def print_rows(rows, as_json):
    if as_json:
        print(json.dumps([dict(zip(("name", "need", "state", "purpose", "note"), r)) for r in rows], indent=1))
        return
    for name, need, state, purpose, note in rows:
        print(f"{name:<34}{need:<13}{state:<13}{purpose:<32}{note}".rstrip())


if __name__ == "__main__":
    try:
        sys.exit(main())
    except make_asset.Stop as e:
        print(e, file=sys.stderr)
        sys.exit(e.code)
