# CLAUDE.md

Guidance for AI coding assistants working on this project.

## Project

VOLT is a static one-page landing page that advertises the **MSI GeForce RTX 5060 8G VENTUS 2X OC**. It's a university workshop project.
The folder is named `rtx5070-landing-page`, but the product is the **RTX 5060**. Don't rename the product to match the folder.

## Stack and Constraints

- Plain **HTML5 + CSS3 + vanilla JavaScript**. No frameworks, no build tools, no npm, and no Java.
- The page must work when `index.html` is opened directly from disk (`file://`). Avoid `fetch()` of local files and avoid ES modules.
- The only external resource is Google Fonts (Orbitron + Inter). It has system-font fallbacks.

## Files

- `index.html`: nav plus 7 sections in this order, with these ids: `#image`, `#details`, `#pros`, `#cons`, `#review`, `#buy`, `#contact`. The nav links depend on these ids.
- `style.css`: organized into numbered sections. Theme tokens are CSS variables in `:root`, so change colors there.
  Breakpoints: 1100, 1024, 900 (hamburger menu), 560 px.
- `script.js`: one IIFE with numbered blocks: mobile menu, smooth scroll, active-nav highlighting, reveal animations, count-up, spotlight, gallery and demo form validation.
- `images/*.webp`: product photos taken from MSI's official datasheet PDF, with transparent backgrounds.

## Conventions

- BEM-style class names (`.block__element--modifier`). State classes use `is-` (`is-active`, `is-visible`, `is-open`).
- Animate an element on scroll by adding the class `.reveal`. The JS staggers siblings automatically.
- Use inline SVG icons that use `stroke="currentColor"`. Don't use an icon font.
- Keep `prefers-reduced-motion` support whenever you add animations.
- Keep the copy in simple, easy-to-read English.

## Content Rules (Important)

- **Don't invent specs, prices, stock, benchmark numbers or customer reviews.** Every spec comes from the MSI datasheet
  (model G5060-8V2C) or from NVIDIA. If you add a claim, cite an official source in `README.md`.
- The Review section is an **editorial** summary of published independent reviews. Never present it as real customer reviews.
- The Buy section shows no fixed price. The approximate Thai prices in the note are labelled with their research date.
- The contact form is a **demo**: `preventDefault()` always runs, and no network request is made. Keep the "demo only" notice visible.
- Keep the footer disclaimer that VOLT is not affiliated with MSI or NVIDIA.

## Testing Checklist

- Every nav link scrolls to its section, and the active link updates while scrolling.
- The hamburger menu opens and closes at ≤ 900 px. Escape and clicking a link close it.
- The form shows errors for an empty or invalid name, email or message, and shows the success message when the input is valid.
- No horizontal scrolling at 360 px width.
- All external links open in a new tab with `rel="noopener"`.
