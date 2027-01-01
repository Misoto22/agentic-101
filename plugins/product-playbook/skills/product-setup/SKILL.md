---
name: product-setup
description: Check and set up what this computer needs to design, build and launch a product - command-line tools, Cloudflare, GitHub, Xcode and Android accounts, Blender, and image or video generators (Antigravity, fal, Gemini, OpenAI, a local model or one reached over SSH). Use when someone starts with the product skills on a new machine, asks for a doctor or environment check, wants to connect or change an image or video generator, or a product step failed because a tool, key or login was missing - 检查环境, 配置生图, 接本地模型, 装 Blender, doctor.
---

# Product setup

Find out what works here, fix only what the product needs, and keep the answer in one settings file.

## 1. Check

Choose the parts the product needs, from `web`, `infra`, `ios`, `android`, `rust`, `visuals`:

```bash
python3 ${CLAUDE_PLUGIN_ROOT}/shared/scripts/doctor.py --for web,infra,visuals --online
```

`--online` asks GitHub and Cloudflare who is signed in. The script changes nothing. Never assume a tool or login from
an earlier project; "found" is not "works" until it has done something once.

## 2. Say what matters

Give three short lists: what works; what is missing and blocks this product, with the one command or link that fixes it;
what is missing but has a fallback, with the fallback. Do not list tools the product does not need.

| Missing | Fallback |
|---|---|
| Image generator | Draw in SVG or code, or render in Blender; keep the prompts for later |
| Video generator | A loop from code, a shader or Blender; or a still |
| Blender | Generated images, SVG, CSS or Metal lighting |
| OpenTofu or a Cloudflare login | Write the files and run `tofu validate`; deploy later |
| Xcode or the Android SDK | Build the other surfaces; say the app was not run |

Install a tool only when the user agrees. Signing in, creating accounts, agreeing to terms and entering keys are theirs.

## 3. Settings

`~/.config/product-playbook/config.json`, or the file named by `PRODUCT_PLAYBOOK_CONFIG`. It belongs to the user, never to
a repository, because it can name commands to run. It holds no secrets. Write it only after showing the change.

```json
{
  "preferences": "~/.config/product-playbook/preferences.md",
  "precedents": "~/.config/product-playbook/precedents.md",
  "image": { "generator": "studio" },
  "video": { "generator": "fal" },
  "generators": {
    "studio": { "type": "command", "kinds": ["image"], "command": ["ssh", "studio", "~/bin/make-image"] },
    "local": { "type": "openai", "base_url": "http://127.0.0.1:8080/v1", "model": "flux", "paid": false },
    "fal": { "key_command": ["op", "read", "op://Private/fal/credential"] }
  }
}
```

- **preferences:** the user's own choices: hosting, design system, languages, password manager, what they always want or
  never want. These win over the defaults in this plugin.
- **precedents:** their earlier projects and which part to copy from each.
- **generators:** see below. `make_asset.py list` shows what can be used.

All are optional. Offer to write `preferences` after a first product, from choices the user made more than once.

## 4. Generators

| Type | Needs | Makes |
|---|---|---|
| `antigravity` | The Antigravity CLI, signed in; uses the Google subscription | Images |
| `fal` | `FAL_KEY` | Images and video, paid per file |
| `gemini`, `openai` | `GEMINI_API_KEY`, `OPENAI_API_KEY` | Images, paid per file |
| `openai` with a `base_url` | Any server that copies that API, such as a local model or one behind an SSH tunnel | Images |
| `command` | A program of the user's, here or over `ssh` | What it makes |

A `command` reads one JSON object on standard input (`kind`, `prompt`, `aspect`, `seconds`, `model`, `refs` in base64)
and writes the file itself to standard output. Prompts never go on the command line, so nothing needs quoting.

If this session has a connected image or video tool of its own, that also works: save the file and add it to the log.

A key comes from an environment variable or `key_command`. Never ask for a key in chat, and never write one to a file.
Model names go out of date: when one is refused, look up the current one in the provider's documentation and set `model`.

Test a new generator with one small picture, look at it, and say what it cost.
