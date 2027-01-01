# Package

A library, CLI, design system, SDK, or a set of agent skills: something people install rather than visit.

- [ ] Name free on the registry (npm, PyPI, crates.io, Homebrew, Swift Package Index) and on GitHub.
- [ ] README: what it is, install, a first example that runs as pasted, supported versions.
- [ ] Licence chosen; `SECURITY.md`; `CONTRIBUTING.md` if contributions are welcome.
- [ ] Small public interface, typed and documented. Internals are not exported.
- [ ] Semantic versioning, one changelog, releases made by CI (release-please or Changesets).
- [ ] Publish from CI with short-lived trusted publishing where the registry offers it, not a stored token.
- [ ] CI installs the built package in an empty project and runs the first example.
- [ ] Size budget for browser packages; tested on every platform and version it claims.
- [ ] CLI: `--help`, exit codes, output for machines, nothing destructive without a flag.
- [ ] Docs site when the README is no longer enough. `llms.txt` helps agents that use the package.
- [ ] Repository description, topics, social image and homepage link set on GitHub.
