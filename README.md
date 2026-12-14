# Hanif Jamadar – Neon 3D Portfolio

A static portfolio built with React 18, Three.js (r128) and htm. There is **no build step**: edit the files and open `index.html`.

## Folder structure
```
hanif-portfolio/
├── index.html          Page shell: loads CSS, libraries and scripts
├── css/
│   └── style.css       All styling, colors (:root variables), animations
├── js/
│   ├── data.js         YOUR INFO: name, roles, about, skills, projects, links
│   └── app.js          React components, 3D robot, cursor, scroll animations
├── images/
│   ├── profile.svg     Dummy profile photo (shown in the logo, grows on hover)
│   └── project-1..6.svg  Placeholder project images
├── vendor/             Libraries stored locally (no CDN needed)
│   ├── react.production.min.js     React 18.3.1
│   ├── react-dom.production.min.js ReactDOM 18.3.1
│   ├── three.min.js                Three.js r128
│   └── htm.js                      htm 3.1.1 (JSX-like templates)
├── favicon.svg
├── robots.txt
├── netlify.toml        Netlify settings (cache headers)
├── package.json        Optional, for `npm start`
└── README.md
```
Fonts (Manrope, Unbounded) load from Google Fonts in `index.html`.

## Edit your content
1. Open `js/data.js` and change the text: name, roles, tagline, about, stats, skills, projects, experience, education, email, phone, location and social links.
2. Replace the pictures in `images/` with your own and update the file names in `data.js` (`photo:` and each project's `img:`). Square photos around 400x400 px look best; project images around 800x440 px.
3. Change colors in `css/style.css` at the top: `--c` (cyan), `--m` (magenta), `--v` (violet), `--bg` (background).

## Project buttons (Live demo and Source code)
In `js/data.js`, each project has `live:` (website/app URL) and `code:` (GitHub URL). Set them to your real links. If a field is `""`, that button is hidden.

## Run locally
- Simplest: double-click `index.html`.
- Or run a local server: `npx serve .` (or `python3 -m http.server 8000`) and open the address it prints.

## Deploy
**Netlify:** drag the whole folder into Netlify (Sites > Add new site > Deploy manually), or connect the Git repo. No build command is needed and the publish directory is `.`.

**Your own domain:** in Netlify go to Domain management > Add a domain, then follow the DNS instructions at your registrar (usually an A/ALIAS record for the root and a CNAME for `www`). HTTPS is added automatically.

**Any other host** (Vercel, GitHub Pages, cPanel): upload every file and folder as they are, keeping the structure.

## Tips
- The robot's mood distances are in `js/app.js`, in the `Person` component (search for `near=`).
- Edit particles and floating shapes in the `Scene` component.
- To change social links, edit the `social` list in `data.js`.
