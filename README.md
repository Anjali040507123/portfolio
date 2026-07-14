# Anjali Navathe — Portfolio Website

A simple, clean personal portfolio website built with plain HTML, CSS, and
vanilla JavaScript — no frameworks or build tools required.

## Folder structure

```
portfolio/
├── index.html          Main (and only) HTML page — all sections live here
├── css/
│   └── style.css        All styling, organized section by section
├── js/
│   └── script.js         Mobile nav toggle + auto footer year
├── assets/
│   ├── Anjali_Navathe_Resume.pdf   Downloadable resume
│   └── img/
│       └── profile.jpg             Profile photo used in the hero section
└── README.md
```

## Sections included

- Hero / Home
- About Me
- Education (timeline)
- Technical Skills (grouped by category)
- Projects
- Achievements
- Certifications (with links to view each certificate)
- Co-Curricular Activities
- Contact
- Footer

## How to run it locally

Since this is a static site (no build step), you have a couple of easy options:

**Option 1 — just open it**
Double-click `index.html` and it will open in your browser. This works fine,
though a couple of browsers restrict local file access slightly, so Option 2
is a bit more reliable.

**Option 2 — use a local server (recommended)**
If you have Python installed:

```bash
cd portfolio
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

If you use VS Code, the **Live Server** extension also works great — right
click `index.html` and choose "Open with Live Server".

## Dependencies

None to install. The only external resources are Google Fonts (Fraunces,
Work Sans, and JetBrains Mono), loaded directly via a `<link>` tag in
`index.html`.

## Customizing

- **Colors / fonts**: all defined as CSS variables at the top of
  `css/style.css` under `:root`, so they're easy to tweak in one place.
- **Content**: everything is in `index.html`, organized with comments per
  section (`<!-- ============ SECTION NAME ============ -->`).
- **Photo**: swap `assets/img/profile.jpg` with a new image of the same name,
  or update the path in the hero section of `index.html`.
- **Resume**: replace `assets/Anjali_Navathe_Resume.pdf` with an updated PDF
  (keep the same filename, or update the `href` in `index.html`).
