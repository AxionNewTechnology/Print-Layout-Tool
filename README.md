# AXION Print Layout Tool — Website

A responsive, static website for GitHub Pages.

## Files
- `index.html` — website content
- `styles.css` — responsive styling
- `script.js` — mobile navigation and download-link setup
- `assets/` — supplied AXION logo artwork

## Before publishing
1. Create a GitHub repository, for example `axion-print-layout`.
2. Open `script.js` and replace:
   `https://github.com/axionnewtechnology/Print-Layout-Tool/releases/latest`
   with your real GitHub Releases URL.
3. Also replace the placeholder URL in the download button `href` in `index.html`.
4. In GitHub, create a Release and upload your Windows installer `.exe` file.
5. For the easiest setup, name the installer `PrintLayoutTool-Setup.exe`.
6. Push all website files to the repository's `main` branch.
7. Go to **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then Save.

## Local preview
Open `index.html` in a browser. No build tools are required.

## Important
The download button is intentionally not connected to a real installer yet. Upload the final `.exe` to GitHub Releases and update the URL before publishing the public website. Do not use a self-signed certificate as a way to bypass Windows security warnings; use a trusted code-signing certificate if you later decide to sign the installer.
