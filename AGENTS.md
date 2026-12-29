# Repository Guidelines

## Project Structure & Module Organization

Vuesion Theme is a standalone, data-only theme plugin for OpenIDEA: a manifest plus CSS-variable token files, no compiled code. Keep it that way: do not add compiled code, bundlers, or build tooling.

- `resources/` — the plugin package root; this folder is what gets installed and packed.
- `resources/plugin.toml` — manifest: `id`, `name`, `version`, `authors`, `icon`, `engines.openidea`, `change-notes`, and the `[[contributes.themes]]` entries.
- `resources/themes/vuesion.theme.json` — UI tokens (`id`, `name`, `kind`, `tokens`; 154 keys).
- `resources/themes/vuesion.scheme.json` — editor colour scheme tokens (syntax, editor surfaces, console ANSI; 169 keys).
- `resources/icon.svg` — plugin icon.
- `scripts/check-theme.mjs` — dependency-free Node validator.
- `README.md`, `LICENSE` — docs and MIT licence (`CLAUDE.md` links here).

## Build, Test, and Development Commands

- Validate: `node scripts/check-theme.mjs` (manifest keys, paths, comment-tolerant JSON, token values) and `openidea-plugin check resources` (official, install-equivalent).
- Live development: `openidea-plugin link resources`; reload in OpenIDEA after edits.
- Install/redeploy: copy `resources\*` into `%APPDATA%\ai.l0ng.openidea\plugins\tai-weihua.vuesion-theme\1.0.0\` (folder name equals `version`; sibling `active` holds the active version), then “从磁盘重新加载” in Settings → Plugins → 已安装 or restart OpenIDEA.
- Package: `openidea-plugin pack resources --key <publisher>.key --publisher tai-weihua` writes `tai-weihua.vuesion-theme-1.0.0.oiplugin`.
- OpenIDEA creates `.package-hash` in the installed folder itself; never commit or copy it into `resources/`.
- No compiler, bundler, package manager, or runtime dependency; Node only runs the validator.

## Coding Style & Naming Conventions

- Indent JSON and TOML with two spaces; keep tokens grouped under the existing `// Surfaces`, `// Syntax`, and similar section comments; `//` comments are allowed in theme JSON.
- Colours are lowercase six- or eight-digit hex: `#202831`, or `#3d8beb26` for alpha. `var(--other-token)` and `color-mix(...)` are accepted.
- Reuse the palette instead of inventing colours: background `#202831`, borders `#303a45`/`#434e5b`, text `#c9cbcf`/`#ececee`, accent `#3d8beb`, pink `#f43b6c`, green `#40bf77`, red `#c82600`, yellow `#f3c811`.
- Use only token names OpenIDEA understands (`kind: "dark"` runs on Islands Dark); keep `id` and `[[contributes.themes]]` paths in sync with the files.

## Testing Guidelines

No automated test suite. Run both validators, reinstall, and inspect OpenIDEA: window chrome, tabs, popups, diffs, warnings, editor syntax. Bump `version` and `change-notes` in `plugin.toml` for every installed change, and rename the install folder to match.

## Commit & Pull Request Guidelines

- Follow the existing prefixes: `fix: ...`, `feat(theme): ...`, `chore: ...`; release commits are the bare version (`1.0.0`).
- Pull requests describe the affected UI area and include before/after screenshots.
