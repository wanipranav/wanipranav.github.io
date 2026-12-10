# Pranav Wani — Engineering Portfolio

Static, responsive portfolio, built with HTML, CSS and vanilla JavaScript. No framework, server, build step, account fee, or external font service is required.

## Publish using GitHub Pages (free)

1. Sign in to GitHub as `wanipranav`.
2. Create a **public** repository named exactly `wanipranav.github.io`.
3. Extract the downloaded ZIP. Upload its **contents** (not the enclosing directory) to the root of the repository, including the `assets/` folder and `.nojekyll`. Commit to `main`.
4. In repository **Settings → Pages**, choose **Deploy from a branch** under Source. Select `main` and `/ (root)`, then Save.
5. Once GitHub Pages completes deployment, the expected address is `https://wanipranav.github.io/`. Changes committed to the publishing branch will be deployed automatically.

## Preview locally

Open `index.html` in a browser or run `python -m http.server 8000` inside this folder and visit `http://localhost:8000`.

## Files

- `index.html` — website copy, experience, project cards, navigation and accessibility markup.
- `styles.css` — responsive layout, dark/light palette, graphics and styling.
- `script.js` — theme toggle, project filter, footer year.
- `projects.json` — structured reference data for the six project cards. Cards are pre-rendered in `index.html` to work without JavaScript, so update both files when changing projects.
- `assets/favicon.svg` — custom PW monogram.
- `resume.pdf` — original résumé provided by Pranav. **It includes a phone number**; review it before publishing or replace with a public-safe version.
- `.nojekyll` — disables unnecessary GitHub Pages Jekyll processing.

## Editing

Update the text in `index.html`. Change CSS variables at the top of `styles.css` to adjust colors. To update the résumé, replace `resume.pdf` with the latest PDF. The portfolio uses relative paths and works locally and on GitHub Pages. Project links point to GitHub repositories rather than unverified live demos. The architecture drawing is a conceptual illustration, not a screenshot or proprietary client architecture.
