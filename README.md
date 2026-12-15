# SHAN FF SENSI TOOL SL

A responsive, static website for browsing and copying custom Free Fire sensitivity profiles.

## Files
- `index.html` — page content and SEO metadata
- `style.css` — black and neon-red responsive design
- `app.js` — device selection, display, copy buttons and local admin editor
- `phones.js` — public phone models and sensitivity values
- `robots.txt`, `sitemap.xml` — search-engine discovery
- `assets/favicon.svg` — browser icon

## Change the public sensitivity values
Edit `phones.js`. Example:

```js
"Infinix": {
  "Infinix NOTE 60": {
    "General": 160,
    "Red Dot": 150,
    "2x Scope": 145,
    "4x Scope": 135,
    "Sniper Scope": 90,
    "Free Look": 120
  }
}
```

Add a new phone model under the correct brand. Keep values as whole numbers from 0 to 200. Upload the changed `phones.js` to GitHub to publish changes to all visitors.

The website's Admin Panel saves edits in the current browser only (localStorage). It is not a shared admin database and does not publish public changes.

## Publish free with GitHub Pages
1. Sign in or create an account at https://github.com/
2. Create a **Public** repository named `SHAN-FF-SENSI-TOOL`.
3. Upload all files and folders from this project. Keep `index.html` in the repository root.
4. Open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main`, folder `/ (root)`, then Save.
7. Wait for GitHub Pages to publish. Your address will be:
   `https://YOUR-USERNAME.github.io/SHAN-FF-SENSI-TOOL/`
8. Replace `YOUR-USERNAME` in the canonical URL in `index.html`, and in `robots.txt` and `sitemap.xml`, with your GitHub username. Upload those updated files.

## Submit to Google
1. Open https://search.google.com/search-console/
2. Add the exact published URL as a URL-prefix property.
3. Verify ownership using one of the verification methods Google provides. For GitHub Pages, HTML file verification may be easiest: download the Google verification HTML file and upload it to the repository root.
4. In Search Console, submit the sitemap URL:
   `https://YOUR-USERNAME.github.io/SHAN-FF-SENSI-TOOL/sitemap.xml`
5. Use URL Inspection to request indexing for the home page.

Google decides when and whether a page is indexed. Search results are not immediate or guaranteed. A new site may take days or longer to appear.

## Notes
- GitHub Pages is static hosting. There is no secure shared admin login or central database in this project.
- Do not put passwords, API keys, or private data in these files.
- Sensitivity examples are editable starting points, not guaranteed optimal settings.
- This is an independent fan-made tool and is not affiliated with Garena or Free Fire.
