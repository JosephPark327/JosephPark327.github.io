# Portfolio Site — Handoff

## What this is

A simple, static personal portfolio page for Joseph Park: a "Joseph Park" banner up top, with clickable cards below linking out to his projects. Built minimal and clean on purpose — single audience (himself), no fluff, easy to keep extending as new projects come in. Not tied to any particular job application; it's a living, ongoing collection point.

**Live at:** https://josephpark327.github.io
**Repo:** https://github.com/JosephPark327/JosephPark327.github.io
**Local path:** `/Users/josephpark/Personal/jobsearch2026/portfolio-site/`

## Status as of 2026-07-14

- Site built, previewed locally, and pushed live. Confirmed working by Joseph.
- Currently shows one placeholder entry ("Example Project") — needs to be replaced with a real project.
- No custom domain, no CMS, no build step — plain HTML/CSS/JS, deliberately.

## Architecture

- `index.html` — page shell (banner + containers for links/projects)
- `style.css` — all styling (light/dark mode aware via `prefers-color-scheme`)
- `data.js` — **the only file that normally needs editing.** Two arrays:
  - `projects`: `{ title, description, url }` — one entry per project card
  - `links`: `{ label, url }` — for GitHub/LinkedIn/resume/etc. Empty array hides the row entirely; not yet populated.
- `script.js` — renders both arrays into the page on load
- `README.md` — quick reference for adding projects/links and redeploying

## How to add a new project

1. Edit `data.js`, add an object to `projects`: `{ title: "...", description: "...", url: "..." }`
2. From the `portfolio-site` folder: `git add data.js && git commit -m "Add <project> to portfolio"`
3. `git push` — see auth note below.
4. Check https://josephpark327.github.io after a minute or two.

## Auth note for pushing

Git is configured with the macOS keychain credential helper (`osxkeychain`). The first push required Joseph to authenticate manually in his own terminal (GitHub no longer accepts account passwords over HTTPS — a Personal Access Token is needed as the password, generated at github.com/settings/tokens with `repo` scope). That credential may now be cached in the keychain, so future pushes might succeed silently — but if a push fails asking for a username/password again, Joseph needs to run it himself in his own terminal (an agent should not enter his GitHub credentials).

## What's likely next

- **Claims Data Project** (healthcare claims capstone, in progress at `Personal/jobsearch2026/Claims Data Project/`) is the intended first real project to replace the placeholder once finished. See that folder's `portfolio-project-handoff.md` for its own context.
- Joseph may eventually want a `links` entry for GitHub and/or LinkedIn — the architecture already supports this, just populate the `links` array in `data.js`.
- No other pending decisions or blockers on the site itself.
