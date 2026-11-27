# Portfolio — sharatchandrasai999-sketch.github.io

Personal portfolio site for Sharat Chandra Sai Boddu, AI Engineer.

Live: https://sharatchandrasai999-sketch.github.io/

## What it is

A single-page site (Dark Developer theme) with a short intro, a proof strip
(merged upstream PR, test counts, model counts), project cards, and two working
demos built into the page. The downloadable resume is the same one-page PDF
linked from the page.

## Files

- `index.html` — the whole site. Pure HTML/CSS/JS, no build step.
- `resume.pdf` — the current one-page resume (GPA 3.64). Replace this file
  whenever the resume changes, so the page and the download stay in sync.
- `llm-pr-1726.png` — screenshot of the merged simonw/llm pull request,
  shown in the proof section.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000/.

## Deploy

Push to `main` and GitHub Pages serves the site. No build, no secrets.
