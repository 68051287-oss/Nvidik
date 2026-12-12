# VOLT – MSI GeForce RTX 5060 8G VENTUS 2X OC Landing Page

VOLT is a one-page product advertisement website for the **MSI GeForce RTX 5060 8G VENTUS 2X OC** graphics card.
It was built for a university workshop with plain HTML5, CSS3 and JavaScript. No frameworks, no build step and no Java.

> This is a student project. It is not affiliated with MSI or NVIDIA.

## How to Run

1. Download or clone this folder.
2. Open `index.html` in any modern browser (Chrome, Edge, Firefox or Safari).

You don't need a server. If you prefer a local server, you can use the VS Code **Live Server** extension or run
`python -m http.server` in this folder and open `http://localhost:8000`.

## Project Structure

```
rtx5070-landing-page/
├── index.html        # Page content: nav + 7 sections + footer
├── style.css         # All styles, theme variables and responsive rules
├── script.js         # Navigation, scroll effects, gallery and form validation
├── images/           # Optimized WebP product images
│   ├── card-box.webp
│   ├── card-front.webp
│   ├── card-back.webp
│   └── card-io.webp
├── CLAUDE.md         # Notes for AI coding assistants
└── README.md
```

## Sections

| # | Nav link | What it shows |
|---|----------|---------------|
| 1 | Image   | Hero with the large product image, the "LEVEL UP YOUR GAME." headline, an intro and an Explore button |
| 2 | Details | Spec cards, a product image gallery and the full datasheet table |
| 3 | Pros    | Six advantages with icons |
| 4 | Cons    | Four honest drawbacks, each with a practical tip |
| 5 | Review  | An editorial review: performance, gaming, creative work and a verdict |
| 6 | Buy     | Buttons to JIB, Advice and BaNANA, plus a price disclaimer |
| 7 | Contact | Demo contact form with validation and a success message |

## Features

- **Sticky navigation:** smooth scrolling, active-section highlighting, a scroll progress bar and a mobile hamburger menu.
- **Animations:** scroll-reveal, number count-up, a floating hero image, a cursor spotlight on spec cards and an image gallery.
- **Responsive design:** layouts for desktop, tablet (≤ 1024 px / ≤ 900 px) and mobile (≤ 560 px).
- **Accessibility:** semantic HTML, a skip link, ARIA labels, visible focus styles and `prefers-reduced-motion` support.
- **Form validation:** name (2+ characters), a valid email and a message (10+ characters), with inline error messages.
- **Optimized images:** transparent WebP files, about 290 KB in total, with width and height set to prevent layout shift.

## Research and Sources

Every specification on the page was checked against official sources:

| Spec | Value | Source |
|------|-------|--------|
| GPU | NVIDIA GeForce RTX 5060 | MSI datasheet |
| Model name | G5060-8V2C | MSI datasheet |
| Architecture | NVIDIA Blackwell | NVIDIA |
| CUDA cores | 3,840 | MSI datasheet, NVIDIA |
| Boost clock | 2527 MHz (2535 MHz Extreme Performance via MSI Center) | MSI datasheet |
| Memory | 8GB GDDR7, 28 Gbps | MSI datasheet |
| Memory bus / bandwidth | 128-bit / 448 GB/s | MSI datasheet / NVIDIA |
| Interface | PCIe Gen 5 x16 (uses x8) | MSI datasheet |
| Outputs | 3× DisplayPort 2.1b, 1× HDMI 2.1b | MSI datasheet |
| Power | 145 W, 1× 8-pin, 550 W PSU recommended | MSI datasheet |
| Size / weight | 197 × 120 × 41 mm, 511 g | MSI datasheet |
| Cooling | Dual TORX FAN 5.0, heat pipes, vented backplate | MSI product overview page |
| DLSS 4 | Supported (incl. Multi Frame Generation) | NVIDIA |

- MSI datasheet: https://storage-asset.msi.com/datasheet/vga/us/GeForce-RTX-5060-8G-VENTUS-2X-OC.pdf
- MSI product page: https://www.msi.com/Graphics-Card/GeForce-RTX-5060-8G-VENTUS-2X-OC
- NVIDIA RTX 5060 family: https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5060-family/

**Performance:** The review section summarizes independent launch reviews from 2025, including
[TechSpot](https://www.techspot.com/review/2992-nvidia-geforce-rtx-5060/),
[Gamers Nexus](https://gamersnexus.net/gpus/forbidden-review-nvidia-rtx-5060-gpu-benchmarks) and
[HWCooling](https://www.hwcooling.net/en/msi-geforce-rtx-5060-ventus-2x-oc-8-gb-review-a-solid-baseline/2/).
These reviews found the card about 10–25% faster than the RTX 4060 at 1080p in most games, with the 8GB VRAM as the main
limitation. We did **not** run our own benchmarks. The site shows no fake customer reviews.

**Price in Thailand (approximate, December 2026):** A JIB listing showed about ฿11,900.
MSI's Thai online store listed ฿17,500 but was out of stock. Prices change often, so the website shows no fixed price
and asks visitors to check each retailer. The US launch price (MSRP) for the RTX 5060 was $299.

**Not verified:** The HWCooling review describes the backplate as plastic. MSI only calls it a "reinforcing backplate".
For that reason, the site avoids naming the backplate material.

## Notes

- **The contact form is a demo.** It validates input and shows a success message, but it does not send emails or store data.
- **Buy buttons** open each retailer's homepage, as the brief asks. They don't link to a product page, because product links can change.
- **Images** come from MSI's official product datasheet and are used for this educational project only.
- MSI, NVIDIA, GeForce, RTX and DLSS are trademarks of their respective owners.
