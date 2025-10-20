International Robowars — Responsive Landing Page (Demo)
=========================================================

What's included
---------------
- index.html — single-page responsive site
- styles.css — modern, accessible styling
- script.js — client-side validation + mobile nav
- netlify.toml — optional Netlify config
- README.md — this file

How to preview locally
----------------------
1. Unzip the project and open `index.html` in your browser.
2. For a local server (recommended):
   - Python 3: `python -m http.server 8000` then open `http://localhost:8000`

Deploying (Netlify)
-------------------
1. Go to https://app.netlify.com and sign up / log in.
2. Choose "Deploy site" → "Deploy manually" and drag the unzipped folder, or link a Git repo.
3. Your site will be live within seconds.

Deploying (GitHub Pages)
------------------------
1. Create a new GitHub repo and push these files to the `main` branch.
2. In repo settings → Pages, choose the `main` branch and `/ (root)` folder.
3. Save — your site will be published at `https://<username>.github.io/<repo>/`

Notes
-----
- This demo uses client-side validation and does not send emails. To receive real emails, connect the form to a backend endpoint or a service (Formspree, Netlify Forms, or a serverless function).
- Colors and content are customizable — edit `index.html` & `styles.css`.
