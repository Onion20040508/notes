# Website configuration

This folder (hidden in Obsidian because its name starts with a dot) configures the public website
built from this vault by `.github/workflows/deploy-site.yml`.

| File | Purpose |
|---|---|
| `quartz.config.yaml` | Quartz settings: site title, base URL, ignored folders, LaTeX macros (copied from `preamble.sty`) |
| `custom.scss` | Callout colours and figure styling, matching `.obsidian/snippets/` |
| `looks.js`, `postbuild.py` | Page-style switcher (palette button next to dark mode); `postbuild.py` adds it to every built page, the looks are in `custom.scss` |
| `prepare.py` | Copies the vault into Quartz and rewrites figure embeds so Quartz can find them |

**Not published:** course solutions (题解), i.e. the `Problem Sets/` folders and notes named
`* Problem Set *`, `* HW Drill`, `* PS Drill`, `* Worksheet*`, `* Practice Midterm*`, `*(Solutions)`
(see `PRIVATE_DIRS` / `PRIVATE_NAMES` in `prepare.py`), plus any note with `publish: false` in its
frontmatter. Links to them become plain text on the site. This only affects the website: the notes
are still in the public GitHub repo.

If you add a macro to `preamble.sty`, add the same macro under `customMacros` in `quartz.config.yaml`.
