# Portfolio site

Plain HTML/CSS/JS. No build step.

## Add a project or experience
1. Open `content.js`.
2. Copy a `{ ... }` block inside `projects` (or `experience`), paste it at the top, change the text.
3. Set `status` to `"ongoing"` or `"completed"`. Add `links: [{ label: "GitHub", url: "https://..." }]` for buttons.
4. Save, refresh `index.html`. To preview locally, just double-click `index.html`.

## Add your resume
Put a PDF named `resume.pdf` next to `index.html`, then set `resume: "resume.pdf"` in `content.js`.

## Publish free on GitHub Pages
1. Create a repo named `<your-username>.github.io` (public) at github.com/new.
2. Upload every file in this folder (drag and drop on the repo page works), including `.nojekyll`.
3. Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`. Save.
4. After about a minute the site is live at `https://<your-username>.github.io`.
To update later: edit `content.js` on GitHub (pencil icon) and commit. The site refreshes in a minute.
