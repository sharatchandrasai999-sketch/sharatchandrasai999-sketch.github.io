"""Build one standalone page per project from showcase/index.html.

Each page reuses the showcase's exact demo section and the whole
shared script (Pyodide loader + every DEMOS entry) unchanged, so a
demo on its own page runs the same code the showcase verified live
(10 of 10 demos, 2026-11-27). The page only changes the frame:
title, header, results strip, and footer links.

VeriClaim has no showcase demo, so it gets a recorded-run page
instead (built separately, same frame, no Run button). Career
Compass already has its own live site, so it is not rebuilt here.

Run from the profile-site repo root: python3 scripts/build_project_pages.py
"""

import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOWCASE = os.path.join(ROOT, "showcase", "index.html")

# name: (tagline, results line) — every number verified against the
# repo (test counts) or its docs/BENCHMARK.md (benchmark numbers).
PROJECTS = {
    "tokenlens": (
        "See what an LLM request costs before you send it.",
        "138 tests · benchmark: baseline 54.5% accuracy with 21 unsafe "
        "approvals vs optimised 100% with 1 unsafe · 96.9% less cost",
    ),
    "extracteval": (
        "Check whether structured output from a model is actually right.",
        "90 tests · benchmark: baseline 50.9% accuracy with 27 errors "
        "escaped vs optimised 100% with 0 escaped · 99.8% less spend",
    ),
    "video-summarizer": (
        "Turn a video into a written summary and key points.",
        "97 tests · benchmark: baseline 29.1% accuracy with 39 errors "
        "escaped vs optimised 100% with 0 escaped",
    ),
    "promptvault": (
        "Save versions of a prompt and test which one works better.",
        "9 tests · prompt versions on disk, A/B tested on a fixed test set",
    ),
    "meetingscribe": (
        "Paste a meeting transcript, get a short summary and action items.",
        "11 tests · transcript in, summary and action items out",
    ),
    "supportsage": (
        "Sort support tickets by type and priority, with a draft reply "
        "for each one.",
        "8 tests · keyword triage with draft replies",
    ),
    "datadrift": (
        "Compare two CSV files and report what changed.",
        "10 tests · recorded run: the browser Python ships pandas 2, "
        "this project needs pandas 3",
    ),
    "codereviewbot": (
        "Paste a code diff, get a review with findings and a verdict.",
        "11 tests · diff in, findings and a verdict out",
    ),
    "newsdigest": (
        "Build a daily news digest from RSS feeds.",
        "9 tests · RSS in, daily digest out",
    ),
    "churnsignal": (
        "Train a small model that predicts which customers might leave.",
        "7 tests · trains a small churn model on synthetic data in your browser",
    ),
    "emailpilot": (
        "Sort email into urgent, important, FYI, and spam, with draft "
        "replies for the urgent ones.",
        "10 tests · keyword triage into urgent, important, FYI, spam",
    ),
}

PAGE = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>{name} - Sharat Chandra Sai Boddu</title>
<meta name="description" content="{tagline} Run it in your browser." />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
{style}
</head>
<body>
<div class="wrap">
<header>
<p class="label">Sharat Chandra Sai Boddu</p>
<h1>{name}</h1>
<p><strong>{tagline}</strong></p>
<p>{results}</p>
<p>Press Run and the real project code runs here, in your browser. No server, no API keys, nothing leaves your computer. First run loads Python, which takes a few seconds.</p>
</header>
<main>
{section}
</main>
<footer>
<p><a href="../">Back to the portfolio</a> &middot; <a href="../showcase/">All projects</a> &middot; <a href="https://github.com/sharatchandrasai999-sketch/{name}">Repo</a></p>
<p>Built with Python in the browser (Pyodide). The demo fetches the project source from GitHub and runs it here.</p>
</footer>
</div>
{script}
</body>
</html>
"""


def main():
    with open(SHOWCASE) as f:
        showcase = f.read()
    style = re.search(r"<style>.*?</style>", showcase, re.S).group(0)
    script = re.search(r"<script>.*?</script>", showcase, re.S).group(0)
    built = []
    for name, (tagline, results) in PROJECTS.items():
        section = re.search(
            rf'<section id="{re.escape(name)}">.*?</section>',
            showcase,
            re.S,
        ).group(0)
        # The page header already names the project and says what it
        # does; drop the section's own heading and tagline.
        section = re.sub(r"<h2>.*?</h2>\n", "", section, count=1, flags=re.S)
        section = re.sub(
            r'<p class="what">.*?</p>\n', "", section, count=1, flags=re.S
        )
        page = PAGE.format(
            name=name,
            tagline=tagline,
            results=results,
            style=style,
            section=section,
            script=script,
        )
        out_dir = os.path.join(ROOT, name)
        os.makedirs(out_dir, exist_ok=True)
        with open(os.path.join(out_dir, "index.html"), "w") as f:
            f.write(page)
        built.append(name)
    # The video-summarizer page embeds the explainer video by a
    # relative path; copy the file alongside it.
    import shutil

    shutil.copyfile(
        os.path.join(ROOT, "showcase", "video-summarizer-explainer.mp4"),
        os.path.join(ROOT, "video-summarizer", "video-summarizer-explainer.mp4"),
    )
    print(f"built {len(built)} pages: {', '.join(built)}")


if __name__ == "__main__":
    main()
