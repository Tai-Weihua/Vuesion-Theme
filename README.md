# Vuesion Theme for OpenIDEA

A dark UI theme and editor colour scheme for [OpenIDEA](https://github.com/l0ng-ai/openidea): deep blue-grey surfaces (`#202831`), blue accent (`#3d8beb`) and pink primary buttons (`#f43b6c`). The palette comes from the Vuesion colour scheme.

It is a data-only plugin: `plugin.toml` plus JSON token files. There is no WebAssembly, no capability request and nothing to compile.

> UI labels below are quoted in English. Localized OpenIDEA builds show the translated label in the same place.

## Theme

| Theme | Kind | UI tokens | Editor tokens |
| --- | --- | --- | --- |
| Vuesion Theme | dark | 154 | 169 |

`kind: "dark"` runs the theme on OpenIDEA's built-in Islands Dark base. Tokens the theme does not set keep the base value, and tokens derived from them follow automatically.

## Installation

Requires an OpenIDEA build with plugin API 1.2 or newer (`engines.openidea = "^1.2"`).

- Download `tai-weihua.vuesion-theme-1.0.0.oiplugin` from the latest release.
- In OpenIDEA, open **Settings → Plugins → Install Plugin from Package File** and choose the file.
- Open the plugin's details and apply **Vuesion Theme**.
- Or install it from the community marketplace: **Settings → Plugins → Available** and search for "Vuesion Theme".

## How it works

`resources/plugin.toml` is the manifest: id `tai-weihua.vuesion-theme`, version 1.0.0, authors, homepage, MIT license, `categories = ["themes"]`, icon, `engines.openidea = "^1.2"`, change notes and a single `[[contributes.themes]]` entry pointing at:

- `resources/themes/vuesion.theme.json` - 154 UI tokens: surfaces, lines, text, accent, status, VCS and diff colours, shadows, window controls, tooltips and the Islands contract.
- `resources/themes/vuesion.scheme.json` - 169 editor tokens: syntax, editor surfaces, console and terminal ANSI palettes, plus language-specific keys.

The split and `//` group comments follow OpenIDEA's official theme template (Harbor Night) so the files stay easy to edit by hand. Every token in OpenIDEA's published token reference is set; extra keys mirror the vocabulary of the bundled GitHub Theme package (repository colours, Python/Scala/Go keys and so on) so the files stay complete against `tokens.css`.

Design choices:

- Palette: background `#202831`, borders `#303a45`/`#434e5b`, text `#c9cbcf`/`#ececee`, accent `#3d8beb`, pink `#f43b6c`, green `#40bf77`, red `#c82600`, yellow `#f3c811`.
- Primary buttons use Vuesion's pink (`#f43b6c`, hover `#cd0940`); selected tabs, focus rings and links use the blue accent.
- Diff colours are semantic: inserted green, deleted red, modified blue, conflict yellow. The original scheme kept deletions neutral grey; this port maps them onto the red family for readability.
- Comments and doc comments are italic `#6f7a86`; strings are green, numbers orange, keywords pink, classes yellow and functions light green.
- Scala and Go keys that the original scheme left at stock Material colours are re-derived from the Vuesion palette; the original Scala trait colour `#c76bff` is kept.

## Development

```sh
node scripts/check-theme.mjs        # repository validator, no dependencies
openidea-plugin check resources     # official validator, same rules as install
```

The repository validator checks the required manifest fields, that every referenced path exists, that both theme files parse with `//` comments, and that every token value has a valid colour or CSS shape. The official tool additionally sanitizes the icon and reports what the plugin contributes. Validated with `openidea-plugin` 0.1.63 (plugin API 1.27.0).

There is no compiler, bundler, package manager or runtime dependency; Node is needed only for the repository validator.

### Load from this checkout

Link the package folder with the host tool:

```sh
openidea-plugin link resources
```

Then open **Settings → Plugins** to load the change and allow **Vuesion Theme** (it requests no special permissions). A linked folder is read in place and reloads shortly after any file in it changes, so there is no need to reinstall while editing. Without the tool, place (or symlink) the package under a trusted project's plugins directory and use **Reload Plugins** after edits:

```sh
mkdir -p <project>/.openidea/plugins
ln -s "$PWD/resources" <project>/.openidea/plugins/vuesion-theme
```

After editing tokens, redeploy and reload:

```powershell
Copy-Item -Recurse -Force resources\* "$env:APPDATA\ai.l0ng.openidea\plugins\tai-weihua.vuesion-theme\1.0.0\"
```

Then click **Reload from Disk** on the plugin page (or restart OpenIDEA). With a linked folder, changes reload automatically. `//` comments are allowed in the theme JSON; values may be six- or eight-digit hex (`#3d8beb26` for alpha), `var(--token)` or `color-mix(...)`.

## Publishing

Packaging and signing use the official tool:

```sh
openidea-plugin keygen ~/.config/openidea/tai-weihua.key
openidea-plugin pack resources --key ~/.config/openidea/tai-weihua.key --publisher tai-weihua --out dist/tai-weihua.vuesion-theme-1.0.0.oiplugin
openidea-plugin check dist/tai-weihua.vuesion-theme-1.0.0.oiplugin
```

- `keygen` runs once. The Ed25519 private key stays outside this repository and is never committed; anyone holding it can publish as the publisher.
- The publisher id is the prefix of the plugin id (`tai-weihua` for `tai-weihua.vuesion-theme`). Omitting `--key` and `--publisher` produces an unsigned local package.
- `pack` runs `check` first and stops on failure, then bundles the manifest, every file its contributions reference, and `LICENSE` / `README.md` when they sit inside the packed folder.
- Signing covers the plugin id, version and a digest of every packaged file; editing a file after signing invalidates the signature.

To publish through the community registry, attach the signed `.oiplugin` to a GitHub Release, record its SHA-256, and open a pull request to [l0ng-ai/openidea-plugins](https://github.com/l0ng-ai/openidea-plugins) adding `publishers/tai-weihua.toml` and `plugins/tai-weihua.vuesion-theme.toml`. For a private market, `openidea-plugin index <dir> --publisher tai-weihua --name "Tai-Weihua" --key <key>` builds a static `index.json` that OpenIDEA can use as its plugin repository.

## Project layout

```text
resources/                the installable plugin package
  plugin.toml             manifest (id tai-weihua.vuesion-theme, version 1.0.0)
  icon.svg                40x40 plugin icon
  themes/
    vuesion.theme.json    154 UI tokens
    vuesion.scheme.json   169 editor, syntax and ANSI tokens
scripts/
  check-theme.mjs         validator for the package
AGENTS.md                 contributor guide (CLAUDE.md is a symlink to it)
README.md
LICENSE
```

## Credits

Palette and colour scheme based on Vuesion. Token grouping, manifest fields and install flow follow OpenIDEA's official theme plugin guide and the bundled GitHub Theme package by Dimas Avrian F. (MIT). See [LICENSE](LICENSE).

## License

MIT, Copyright (c) 2026 Tai-Weihua. See [LICENSE](LICENSE).
