# portfolio

Personal portfolio of **Mark Redfield (ch33rsl0v3)**, game designer.
Live at **https://ch33rsl0v3.github.io/portfolio/** (EN) and **/portfolio/ru/** (RU).

**v3** (2026-12): plain HTML/CSS/JS in [`site/`](site/), no build step. The look is the
MSA game site's (painted paper at the top that rots into grime further down); its code is
reused as is (`styles.css`, `main.js`), with the portfolio's own parts on top
(`portfolio.css`, `portfolio.js`: the shipped-games table and its EN/RU data).

- `site/index.html` is English and `site/ru/index.html` is Russian. They share the same markup, so edit both.
- Game icons in `site/assets/games/` come from the Roblox thumbnails API.
- To build the resumes, run `sh resume/build.sh`. It turns `resume/*.html` into `site/resume_*.pdf` and needs Microsoft Edge.
- Every push to `main` deploys: `.github/workflows/deploy.yml` uploads `site/` to Pages.
- To preview locally, copy `site/` to `<dir>/portfolio/` and run `python -m http.server` in `<dir>`, then open `/portfolio/`.
  The 404 page uses absolute `/portfolio/` paths.

Earlier versions:
- `v2-react` (git tag): the purple React/Vite site in EN/RU/ES.
- `legacy/index.html`: the original single-file site.
