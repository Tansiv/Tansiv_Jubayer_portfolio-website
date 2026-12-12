# Tansiv Jubayer — Portfolio

A responsive, single-page portfolio presenting Tansiv Jubayer’s work across full stack development, AI/ML, AI automation, data analytics, research, and professional experience.

[Visit the live portfolio](https://tansiv.github.io/Tansiv_Jubayer_portfolio-website/) · [Contact](mailto:jtansiv@gmail.com) · [Report an issue](https://github.com/Tansiv/Tansiv_Jubayer_portfolio-website/issues)

## Project overview

The site is built with semantic HTML, embedded CSS, and browser-native JavaScript. The complete application lives in `index.html`; it has no framework, package manager, build step, or server-side component. GitHub Pages serves the repository root directly.

## Portfolio sections and features

- **Profile and evidence:** professional summary, skills, and evidence panels.
- **Experience and education:** roles, academic background, credentials, and references.
- **Selected work:** 11 projects in Full Stack Development, AI/ML, AI & Automation, and Data Analytics. Category tabs retain the full project cards. The **All** tab builds a compact, responsive overview from those same cards, including their preview effects, titles, and links.
- **Research:** four IEEE and Springer publications, including the earthquake magnitude prediction survey.
- **Contact:** validated client-side form that prepares an email, plus direct contact channels.
- **Site controls:** responsive navigation, persistent dark/light theme choice, shortlist controls, dialogs, and scroll progress.

## Visual and motion system

- A deep ink canvas with restrained violet, glacier blue, and mint aurora gradients, plus a light theme.
- Frosted glass navigation and cards with subtle borders, blur, and layered shadows.
- Responsive layouts with reduced-motion support.
- An optional desktop cursor with a crisp dot, trailing aurora halo, interactive hover states, and text-field beam. It activates only for fine hover pointers; touch and reduced-motion users keep the native cursor.
- Scroll progress and subtle parallax shift the background aurora according to page position. Cursor glow and aurora share the scroll phase.
- Motion uses transforms and opacity where practical and honors `prefers-reduced-motion`.

## Repository structure

```text
.
├── index.html                 # Portfolio markup, styles, and JavaScript
├── README.md                  # Project documentation
└── assets/
    ├── favicon.svg            # Existing TJ brand mark
    ├── my_photo.jpg           # Portfolio portrait
    └── Tansiv Jubayer_Resume.pdf # Downloadable CV
```

## Run locally

No dependencies are required. With Python 3 installed, run:

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000). You can also open `index.html` directly or use a static development server.

## Editing the portfolio

Page copy, projects, publications, styles, interaction logic, and metadata are maintained in `index.html`. Update images, the favicon, and the CV in `assets/`. Keep project outcomes, publication details, dates, and external links accurate when editing content.

The contact form validates in the browser and opens a prefilled email to `jtansiv@gmail.com`; it does not send data to a backend. Google Fonts, Three.js, GSAP/ScrollTrigger, and Lenis are optional CDN resources. The page remains usable without those animation enhancements, though external resources require an internet connection.

## Deploy

GitHub Pages should publish from the `main` branch and repository root (`/(root)`). No build command is needed. After deployment, check the live page at desktop and mobile widths, including navigation, category filters, the All overview, theme toggle, project links, portrait, CV download, and contact flow.

## Accessibility and performance

- Semantic landmarks, keyboard-accessible controls, visible focus styling, and accessible tab state.
- Reduced-motion settings disable cursor and decorative motion; touch devices retain native pointer behavior.
- Theme preferences and saved project choices use browser storage when available.
- No project content is submitted to a server by the contact form.

## Content and reuse

This repository contains personal identity, career, portrait, and project information. Please do not reuse those materials or claims without permission. No standalone open-source license is included.
