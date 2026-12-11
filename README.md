# Riverside Farmers Market Website

A responsive, single-page website for a local farmers market. Built with plain HTML, CSS and JavaScript (no frameworks, no build step).

## Features
- Hero with a "this week" produce price board
- Visit info: hours, location, parking, payment
- Vendor list with category filter (JavaScript)
- Vendor application form (demo, does not send yet)
- Responsive layout, light/dark mode, keyboard-friendly focus styles

## Project structure
```
index.html      page content
css/style.css   all styling and color tokens
js/main.js      vendor data, filter buttons, form message
```

## Run locally
Open `index.html` in a browser. No install needed.

## Host on GitHub Pages
1. Create a new repository on GitHub.
2. Upload all files from this folder (keep the `css` and `js` folders).
3. Go to Settings > Pages.
4. Under "Build and deployment", choose "Deploy from a branch", select `main` and `/ (root)`, then Save.
5. After a minute your site is live at `https://YOUR-USERNAME.github.io/REPO-NAME/`.

## Customize
- Change market name, hours and address in `index.html`.
- Edit the vendor list at the top of `js/main.js`.
- Change colors in the `:root` block of `css/style.css`.
