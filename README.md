# portfolio

Personal portfolio of **Mark Redfield (ch33rsl0v3)**, game designer and producer.
Live at **https://ch33rsl0v3.github.io/portfolio/** (EN) and **/portfolio/ru/** (RU).

**v4** (2026-12): plain HTML/CSS/JS in [`site/`](site/), no build step. The palette (ink, bone, blood)
comes from Both Barrels. Fonts are self-hosted in `site/fonts/`.

- `site/index.html` is English and `site/ru/index.html` is Russian. They share the same markup, so edit both.
- To add a game to the "My games" slider, add one more `<article class="slide">` to both pages.
- To build the resumes, run `sh resume/build.sh`. It turns `resume/*.html` into `site/resume_*.pdf` and needs Microsoft Edge.
- Every push to `main` deploys: `.github/workflows/deploy.yml` uploads `site/` to Pages.
- To preview locally, copy `site/` to `<dir>/portfolio/` and run `python -m http.server` in `<dir>`, then open `/portfolio/`.
  The 404 page uses absolute `/portfolio/` paths.

Earlier versions:
- `v2-react` (git tag): the purple React/Vite site in EN/RU/ES.
- `legacy/index.html`: the original single-file site.
