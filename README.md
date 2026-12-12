# Tansiv Jubayer — Portfolio

A responsive portfolio for Tansiv Jubayer, presenting work in full stack development, AI/ML, AI automation, data analytics, research, and professional experience.

[Visit the live portfolio](https://tansiv.github.io/Tansiv_Jubayer_portfolio-website/) · [Contact](mailto:jtansiv@gmail.com) · [Report an issue](https://github.com/Tansiv/Tansiv_Jubayer_portfolio-website/issues)

## Project overview

The site is a static, single-page application built with semantic HTML, embedded CSS, and browser-native JavaScript. The complete portfolio implementation is in `index.html`; there is no framework, package manager, build step, or backend. GitHub Pages serves the repository root.

## Portfolio content

- **Profile and evidence:** summary, skills, selected outcomes, and evidence panels.
- **Experience and education:** roles, academic background, credentials, and references.
- **Selected work:** 11 projects across Full Stack Development, AI/ML, AI & Automation, and Data Analytics. Each category shows the full project cards. The **All** tab creates a compact responsive grid from the same projects, with visual previews, titles, and original links.
- **Research:** four IEEE and Springer publications, including the earthquake magnitude prediction survey.
- **Contact:** validated client-side enquiry form, direct contact channels, and a prepared email flow.

## Design, responsive layout, and motion

The visual system uses a deep ink base with restrained violet, glacier-blue, and mint aurora accents. Frosted glass panels, fine borders, and layered shadows distinguish navigation, cards, and controls. A light theme is also available and the visitor’s theme choice is saved when browser storage is available.

The homepage hero is a unified card with a maximum desktop width of 1080px. Its introduction and code panel sit side by side on larger screens and stack on tablet and mobile widths. The card height follows its content instead of forcing a large fixed square. Project grids, navigation, forms, dialogs, and touch-scrollable category tabs adapt to narrow screens.

Motion includes a complete-phrase hero title transition, project-preview animations, hover feedback, scroll progress, and a subtle scroll-reactive aurora. On desktop fine-pointer devices, the custom cursor uses a crisp dot and a soft trailing aurora halo. The earlier text-input beam effect is removed; text fields retain their native selection and caret behavior.

The Three.js background targets up to 60 FPS on larger screens and 30 FPS on small screens, uses a reduced pixel ratio on mobile, and pauses while the document is hidden. The custom cursor is limited to devices with hover and a fine pointer. `prefers-reduced-motion` disables decorative motion and restores native cursor behavior.

## Repository structure

```text
.
├── index.html                   # Portfolio markup, styles, and JavaScript
├── README.md                    # Project documentation
└── assets/
    ├── favicon.svg              # TJ brand mark
    ├── my_photo.jpg             # Portfolio portrait
    └── Tansiv Jubayer_Resume.pdf  # Downloadable CV
```

## Run locally

No dependencies are required. With Python 3 installed:

```bash
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). You can also open `index.html` directly or use a static server.

## Editing

Page copy, projects, publications, styles, interactions, and metadata are maintained in `index.html`. Update the portrait, favicon, and CV in `assets/`. Keep project results, publication details, dates, and external URLs accurate.

Google Fonts, Three.js, GSAP/ScrollTrigger, and Lenis are optional CDN resources. The page remains a static site and does not require them to serve the portfolio. The contact form validates in the browser and opens a prepared email to `jtansiv@gmail.com`; it does not submit information to a server.

## Deploy

Configure GitHub Pages to publish the `main` branch from the repository root (`/(root)`). No build command is needed. After deployment, review the page on desktop and mobile, including the category tabs, compact All overview, theme toggle, portrait, CV link, and contact flow.

## Accessibility and privacy

- Semantic landmarks, keyboard-operable controls, visible focus styles, and accessible tab state.
- Reduced-motion support; touch users retain native pointer behavior.
- Theme and saved-project preferences use browser storage when available.
- Contact details and form content are not sent to a portfolio backend.
- This repository contains personal identity, career, portrait, and project information. Please do not reuse it without permission. No standalone open-source license is included.
