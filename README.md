# 🧑‍💻 Portfolio: Sharat Chandra Sai Boddu, AI Engineer

[![Live site](https://img.shields.io/badge/live%20site-open-brightgreen)](https://sharatchandrasai999-sketch.github.io/) ![HTML/CSS/JS](https://img.shields.io/badge/HTML%2FCSS%2FJS-no%20framework-orange) ![Pyodide](https://img.shields.io/badge/demos-Pyodide%20in%20browser-blue) ![License](https://img.shields.io/github/license/sharatchandrasai999-sketch/sharatchandrasai999-sketch.github.io)

**Can a recruiter try the projects in under a minute, without installing anything?**

This site is the front door to 16 repos with 574 passing tests and a merged pull request to simonw/llm. Most project demos run the real Python code in the browser with Pyodide, so there is no server and no signup.

| | |
|---|---|
| ▶️ **Live site** | [sharatchandrasai999-sketch.github.io](https://sharatchandrasai999-sketch.github.io/) |
| 🧪 **All demos on one page** | [/showcase/](https://sharatchandrasai999-sketch.github.io/showcase/) |
| ⚡ **Featured project** | [Energy Usage Forecasting](https://github.com/sharatchandrasai999-sketch/energy-demand-forecasting) |
| 📄 **Resume** | [resume.pdf](resume.pdf) |

![Portfolio home page](docs/screenshots/home.png)

## Project pages

Each page is a standalone demo built from the showcase by `scripts/build_project_pages.py`.

| Project | Live page | Code |
|---|---|---|
| TokenLens | [/tokenlens/](https://sharatchandrasai999-sketch.github.io/tokenlens/) | [repo](https://github.com/sharatchandrasai999-sketch/tokenlens) |
| ExtractEval | [/extracteval/](https://sharatchandrasai999-sketch.github.io/extracteval/) | [repo](https://github.com/sharatchandrasai999-sketch/extracteval) |
| VeriClaim | [/vericlaim/](https://sharatchandrasai999-sketch.github.io/vericlaim/) | [repo](https://github.com/sharatchandrasai999-sketch/vericlaim) |
| Video Summarizer | [/video-summarizer/](https://sharatchandrasai999-sketch.github.io/video-summarizer/) | [repo](https://github.com/sharatchandrasai999-sketch/video-summarizer) |
| ChurnSignal | [/churnsignal/](https://sharatchandrasai999-sketch.github.io/churnsignal/) | [repo](https://github.com/sharatchandrasai999-sketch/churnsignal) |
| CodeReviewBot | [/codereviewbot/](https://sharatchandrasai999-sketch.github.io/codereviewbot/) | [repo](https://github.com/sharatchandrasai999-sketch/codereviewbot) |
| DataDrift | [/datadrift/](https://sharatchandrasai999-sketch.github.io/datadrift/) | [repo](https://github.com/sharatchandrasai999-sketch/datadrift) |
| EmailPilot | [/emailpilot/](https://sharatchandrasai999-sketch.github.io/emailpilot/) | [repo](https://github.com/sharatchandrasai999-sketch/emailpilot) |
| MeetingScribe | [/meetingscribe/](https://sharatchandrasai999-sketch.github.io/meetingscribe/) | [repo](https://github.com/sharatchandrasai999-sketch/meetingscribe) |
| NewsDigest | [/newsdigest/](https://sharatchandrasai999-sketch.github.io/newsdigest/) | [repo](https://github.com/sharatchandrasai999-sketch/newsdigest) |
| PromptVault | [/promptvault/](https://sharatchandrasai999-sketch.github.io/promptvault/) | [repo](https://github.com/sharatchandrasai999-sketch/promptvault) |
| SupportSage | [/supportsage/](https://sharatchandrasai999-sketch.github.io/supportsage/) | [repo](https://github.com/sharatchandrasai999-sketch/supportsage) |

Career Compass has its own live site at [/career-compass/](https://sharatchandrasai999-sketch.github.io/career-compass/), served from its repo. ClaimGuard, CargoPulse and PatchBudget run locally (FastAPI plus React); see their READMEs.

## How it works

```mermaid
flowchart LR
    A[Project repos<br/>Python code] --> B[showcase/index.html<br/>Pyodide loader + demos]
    B --> C[scripts/build_project_pages.py]
    C --> D[One page per project<br/>/name/index.html]
    E[index.html + styles.css + main.js] --> F[GitHub Pages]
    B --> F
    D --> F
    F --> G[Visitor's browser<br/>runs the Python code]
```

## Files

```
index.html                    Home page: intro, proof strip, project cards
styles.css, main.js           Styling and small interactions (command menu, cards)
photo.jpg, llm-pr-1726.png    Profile photo and the merged simonw/llm PR screenshot
resume.pdf                    One-page resume. Replace it when the resume changes
showcase/                     All demos on one page, plus the video-summarizer explainer video
<project>/index.html          Standalone demo page per project (generated)
scripts/build_project_pages.py  Builds the project pages from the showcase
docs/screenshots/             README images
```

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000/.

## Deploy

Push to `main` and GitHub Pages serves the site. No build step, no secrets. After you change a demo in `showcase/index.html`, run `python scripts/build_project_pages.py` so the project pages stay in sync.

## License

MIT. See [LICENSE](LICENSE).
