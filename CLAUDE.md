# CLAUDE.md — ihf-scripts

Static donation tile grids (temple + Goshala) for WordPress embeds and GitHub Pages CDN.
GitHub: `madhupurinivaasadasa/ihf-scripts` → `madhupurinivaasadasa.github.io/ihf-scripts/`.

## Rules that bite

1. **Ship minified assets** — After editing JS/CSS, run `bash minify.sh`; production loads `.min.js` / `.min.css`.
2. **Test locally** — `donations-goshala.html` uses local assets; CDN HTML uses GitHub Pages URLs.
3. **Playwright** — `node test_donations.js` needs a local server (`python3 -m http.server 9090`).
4. **Employer matching** — VPF **tier** only for employers on the VPF list **and not** on the IHF/matching list; overlap + everyone else uses `-ihf` URLs. Policy matches `crm_python/docs/EMPLOYER_MATCH.md`. State in cookie + `localStorage`. **Do not hand-edit list arrays** for sheet-driven changes — from `crm_python/` run `python3 scripts/sync_matching_companies_from_sheet.py`, then `bash minify.sh` here and commit `.js` + `.min.js`. Same run updates `../KBMWebsites/lib/employer-match-lists.json`.
5. **Iframe embeds** — `donation-iframe-resize.js` posts height to parent; matcher calls `notifyIframeHeight()` on employer UI changes.

## Extended docs

- [`docs/AGENT_GUIDE.md`](docs/AGENT_GUIDE.md) — file map, UX flow, design tokens, Lighthouse notes, change history.
