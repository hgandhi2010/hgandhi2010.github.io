# hgandhi2010.github.io

Personal portfolio site, hosted free on GitHub Pages.

## Files
- `index.html` — layout and styling
- `main.js` — page logic: CSS 3D hardware, the animated cable, live GitHub data, contact reveal
- `data.js` — all the content (edit this one to update the site)
- `profile.jpg` — headshot · `og.png` — LinkedIn/social preview image

## Security
- A Content-Security-Policy only allows this site's own scripts, Google Fonts, and read-only calls to the GitHub API.
- Email and phone are stored encoded in `data.js` and only shown after a visitor clicks, so bots that scrape page source don't collect them.
- No forms, cookies, trackers or analytics.

## Updating
1. Edit `data.js` (add a project to `current`, a cert to `certifications`, a role to `experience`).
2. Change `updated:` to today's date.

The 3D hardware is pure CSS (no WebGL), so it runs smoothly on phones and pauses when off screen.
3. Commit with a clear message, e.g. `content: add AWS CLF-C02 certification`.
GitHub Pages republishes in about a minute. Repositories and recent commits update on their own.
