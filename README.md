<p align="center">
  <a href="https://tansiv.github.io/Tansiv_Jubayer_portfolio-website/">
    <img src="assets/favicon.svg" width="72" height="72" alt="TJ monogram">
  </a>
</p>

<h1 align="center">Tansiv Jubayer</h1>
<p align="center"><strong>Data Analytics · Machine Learning · Data Engineering</strong></p>
<p align="center">A polished, accessible portfolio for selected projects, research, and professional collaboration.</p>

<p align="center">
  <a href="https://tansiv.github.io/Tansiv_Jubayer_portfolio-website/">Visit the live portfolio</a>
  ·
  <a href="https://github.com/Tansiv/Tansiv_Jubayer_portfolio-website/issues">Report an issue</a>
  ·
  <a href="mailto:jtansiv@gmail.com">Contact</a>
</p>

<p align="center">
  <a href="https://github.com/Tansiv/Tansiv_Jubayer_portfolio-website/stargazers">
    <img src="https://img.shields.io/github/stars/Tansiv/Tansiv_Jubayer_portfolio-website?style=for-the-badge&logo=github&label=Stars" alt="GitHub stars">
  </a>
  <img src="https://img.shields.io/badge/HTML5-semantic-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-responsive-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111111" alt="Vanilla JavaScript">
</p>

---

## Overview

This repository contains the source for **Tansiv Jubayer's personal portfolio**, presenting work across data analysis, applied machine learning, data engineering, research, and software development. It is designed as a fast, direct introduction to the work: visitors can explore project case studies, review publications and capabilities, save projects locally, and get in touch.

The site uses semantic HTML, custom responsive CSS, and browser-native JavaScript. There is no framework, build step, package manager, or server-side application required.

## Portfolio features

| Area | Highlights |
| --- | --- |
| Projects | Eleven projects across Full Stack Development, AI/ML, AI & Automation, and Data Analytics, plus a compact three-column All overview |
| Research | Four publication entries across forecasting, computer vision, agriculture, and predictive modelling |
| Profile | Experience, education, services, certifications, and downloadable CV |
| Navigation | Responsive menu, keyboard-accessible quick navigation, and scroll progress |
| Presentation | Light and dark themes, responsive layouts, motion effects, and reduced-motion support |
| Contact | Client-side validation and a prepared email draft |
| Motion | Three.js scene, GSAP transitions, Lenis scrolling when CDN libraries load, phrase-based hero motion, and lightweight parallax |
| Metadata | Open Graph tags, a Person JSON-LD profile, page description, and SVG favicon |

## Architecture

```mermaid
flowchart LR
    V[Visitor] --> UI[Single-page site<br/>index.html]
    UI --> JS[Embedded vanilla JavaScript]
    JS --> P[Project cards, filters<br/>and case studies]
    JS --> S[Skills, theme<br/>and saved shortlist]
    JS --> F[Contact form]
    F --> M[Visitor email app]
    UI --> CDN[Fonts, Three.js, GSAP<br/>and Lenis from CDNs]
```

<p align="center"><em>Figure 1. Browser-side portfolio features and optional external integrations.</em></p>

## Technology

- **HTML5** in `index.html` for semantic structure, metadata, and page content
- **CSS3** embedded in `index.html` for responsive layouts, themes, motion, and the visual system
- **Vanilla JavaScript** embedded in `index.html` for navigation, filtering, dialogs, and form behavior
- **GitHub Pages** for static hosting

## Repository contents

```text
.
├── index.html                 # Page content, embedded styles, and interactions
├── README.md                  # Project overview and developer guide
└── assets/
    ├── my_photo.jpg           # Optimized portfolio portrait
    ├── favicon.svg            # Browser and README monogram
    └── Tansiv Jubayer_Resume.pdf # Downloadable CV
```

## Run locally

**Requirements:** Python 3 for the optional local web server. No dependencies need to be installed.

```bash
git clone https://github.com/Tansiv/Tansiv_Jubayer_portfolio-website.git
cd Tansiv_Jubayer_portfolio-website
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in a browser. You can also open `index.html` directly or use another static server such as the VS Code Live Server extension.

## Customize the site

| Change | File |
| --- | --- |
| Page copy, project cards, research, profile, contact details, and links | `index.html` |
| Colors, typography, component styles, and responsive behavior | Embedded `<style>` in `index.html` |
| Navigation, filters, dialogs, theme, and contact behavior | Embedded `<script>` in `index.html` |
| Portrait, favicon, or CV | `assets/` |

Project and skill content is authored in the page and rendered through DOM APIs where needed. Keep professional claims, publication details, project metrics, and links accurate when editing them. Design tokens are defined in the embedded stylesheet's custom property blocks.

## Visual system

The visual layer combines restrained Northern Lights color with the existing portfolio content and controls:

- **Glassmorphism:** translucent cards and navigation use restrained blur, layered shadows, and a subtle iridescent edge.
- **Aurora and gradient mesh:** deep ink surfaces sit below soft violet, glacier blue, and mint gradients. Dark mode is the first-visit default; a saved light or dark choice takes precedence.
- **Liquid Glass:** cards and navigation use translucent fills, 18px backdrop blur, restrained saturation, hairline borders, and inner highlights.
- **Typography and motion:** the existing responsive grid anchors subtle entrance and hover motion. A passive scroll listener schedules parallax updates through `requestAnimationFrame` and changes only composited transforms.
- **Landing page:** a single glass hero surface brings the introduction and profile code panel together; the animated role line switches complete phrases to remain legible.
- **Accessibility:** body copy uses high-contrast neutral colors, controls retain visible focus indicators and 44px touch targets, and reduced-motion preference disables parallax and looping backgrounds.
- **Brand:** the header uses `assets/favicon.svg`, preserving the supplied monogram artwork.

Core visual tokens include:

| Token group | Values |
| --- | --- |
| Base | Deep ink `#070511` and soft paper neutrals for light mode |
| Accents | Muted violet, glacier blue, and aurora mint drawn from the brand mark |
| Surfaces | Translucent fills, 18px blur, hairline borders, and soft elevation shadows |

The values live as custom properties in `index.html` so dark and light themes can share one component layer.

## Contact and external services

### Contact form

The form validates the visitor's name, email, subject, and message in the browser, then opens a prepared email to `jtansiv@gmail.com`. It does not submit form data to a server.

### External assets

Google Fonts, Three.js, GSAP/ScrollTrigger, and Lenis are loaded from CDNs. The page remains a static site, but those fonts and animation enhancements need an internet connection.

> **Security:** Never put API keys, credentials, or private tokens in a static site. If a server endpoint is added later, validate and protect submissions on the server.

## Deploy with GitHub Pages

The portfolio is available at [tansiv.github.io/Tansiv_Jubayer_portfolio-website](https://tansiv.github.io/Tansiv_Jubayer_portfolio-website/). To configure or verify deployment, open the repository's **Settings → Pages** and select **Deploy from a branch**, branch **`main`**, folder **`/(root)`**. No build command is needed.

After publishing changes, allow GitHub Pages a short time to deploy, then verify the live page, image and CV links, mobile navigation, and the contact flow.

## Contributing and Git workflow

This is a personal portfolio, but corrections and thoughtful suggestions are welcome through [GitHub Issues](https://github.com/Tansiv/Tansiv_Jubayer_portfolio-website/issues). For a change, use a branch and review the diff before opening a pull request:

```bash
git switch -c docs-or-fix/short-description
# Make and review your changes
git diff --check
git add README.md
git commit -m "Improve portfolio documentation"
git push -u origin docs-or-fix/short-description
```

If this project was useful or you would like to follow its updates, you can [star the repository](https://github.com/Tansiv/Tansiv_Jubayer_portfolio-website/stargazers).

## Accessibility and performance

- Semantic landmarks and a skip link support assistive technology and keyboard navigation.
- Icon-only buttons have descriptive accessible names; tab controls expose their selected state, and dialogs and quick navigation support keyboard use.
- High-visibility focus rings and high-contrast text/button colors support WCAG AA contrast targets.
- `prefers-reduced-motion` disables decorative motion; `prefers-reduced-transparency` provides opaque surface fallbacks.
- The hero portrait declares dimensions and uses prioritized loading to reduce layout shift.
- Project and skill content is rendered with DOM APIs rather than interpolated HTML strings.
- Theme and shortlist preferences use browser storage when it is available.

## Build and verification

This is a static site with no package manager, linter, type checker, or production build step. Run it locally with `python -m http.server 8000`, then check the page in a browser at desktop and mobile widths. Deploy the project root directly to GitHub Pages.

## Further reading

- [GitHub README guidance](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes)
- [GitHub Mermaid diagrams](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams)
- [GitHub Pages documentation](https://docs.github.com/en/pages)
- [Shields.io badge documentation](https://shields.io/)

## Content and reuse

This repository includes personal identity, career, and project information. Please do not reuse the portrait, CV, personal details, or project claims without permission. No standalone open-source license is included in this repository.
