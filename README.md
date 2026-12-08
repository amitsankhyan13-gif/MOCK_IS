# Mock Call Practice (Mobile Service Center)

Static website for practising inbound and outbound service center calls, with a live voice call mode. No server, database or API key.

## Folders
- `index.html` – main page (must sit in the repository root)
- `style/style.css` – styling
- `code/data.js` – the 36 scenarios and keyword sets (edit here)
- `code/app.js` – scoring engine and typed practice mode
- `code/live.js` – live voice call
- `assets/` – icon and images
- `html/standalone.html` – the whole site in one file (backup)

## Publish on GitHub Pages
1. Unzip this package on your computer.
2. In your repository choose Add file → Upload files. Open the unzipped folder, select everything inside it (index.html, style, code, assets, html) and drag it in. Do not upload the zip itself or the outer folder.
3. Commit. Check that `index.html` is listed in the repository root.
4. Settings → Pages → Deploy from a branch → main → / (root) → Save.

Use Chrome or Edge for voice. Scoring is an automatic practice check, not an official evaluation. Use "xyz" for any center name.
