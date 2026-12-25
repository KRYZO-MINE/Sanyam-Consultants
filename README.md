# Sanyam Consultants Website

![Sanyam Consultants Website](https://files.catbox.moe/fvliwl.jpg)

Official website for **Sanyam Consultants**, a Tally Certified 3-Star Sales & Implementation Partner based in Hisar, Haryana — serving businesses across the region since 2004.

The site is a fast, framework-free static build covering the homepage, dedicated product landing pages, and a full blog/knowledge base with SEO-ready markup.

## Highlights

- **Framework-free stack** — plain HTML, CSS, and vanilla JavaScript. No build step, no dependencies.
- **Homepage** — animated hero carousel, services grid, product directory, stats, testimonials, service areas, FAQ, and contact sections.
- **Dedicated product pages** — TallyPrime, TallyPrime Silver/Gold/Edit, Tally.ERP 9, Tally Server 9, Tally on Mobile, TallyDrive, and TallyiRA.
- **Blog / knowledge base** — 24 in-depth posts on TallyPrime, GST, e-Invoicing, invoicing templates, banking, and upgrades, with live search and topic filtering.
- **Lead generation** — enquiry forms with Indian mobile validation and pre-filled WhatsApp delivery, plus a floating WhatsApp contact button.
- **Conversion & tracking hooks** — GA4 `gtag` events for WhatsApp clicks, form starts, and form submissions.
- **SEO ready** — per-page titles/descriptions, canonical URLs, Open Graph, Twitter cards, JSON-LD (`LocalBusiness`, `FAQPage`, `BlogPosting`, `BreadcrumbList`), `robots.txt`, and `sitemap.xml`.
- **Performance & UX** — preloaded self-hosted webfonts, `srcset` responsive images, `loading="lazy"`, and `prefers-reduced-motion` support.
- **Accessible** — semantic landmarks, skip link, ARIA states, and keyboard-friendly menus, carousel, FAQ accordion, and popup.

## Project Structure

```text
Sanyam/
├── index.html                     # Homepage (hero, services, products, FAQ, contact)
├── blog.html                      # Blog index with search + topic filter
├── tallyprime.html                # TallyPrime overview / plan comparison
├── tallyprime-silver.html         # TallyPrime Silver (single-user)
├── tallyprime-gold.html           # TallyPrime Gold (multi-user LAN)
├── tallyprime-edit.html           # TallyPrime Edit (annual SaaS)
├── tally-erp9.html                # Tally.ERP 9 (legacy)
├── tally-server9.html             # Tally Server 9 (enterprise)
├── tally-on-mobile.html           # Tally on Mobile (Android / iOS)
├── tallydrive.html                # TallyDrive cloud backup
├── tallyira.html                  # TallyiRA AI insights
├── blogs/                         # 24 blog articles (HTML)
├── css/
│   └── style.css                  # Layout, theming, responsive styles, animations
├── js/
│   └── main.js                    # Navigation, carousel, FAQ, blog filter, forms, popup, reveal
├── fonts/                         # Self-hosted DM & Manrope webfonts (+ licenses)
├── images/                        # Site imagery, section art, favicon, blog covers
│   └── blogs/                     # Blog featured / preview images
├── robots.txt                     # Crawler instructions
├── sitemap.xml                    # Search engine sitemap
└── README.md                      # Project documentation
```

## How to Run

Open `index.html` directly in a browser, or serve the folder with any static web server.

```bash
# Example: serve locally with Python
python -m http.server 5500
```

For local development, VS Code **Live Server** works too. No build step or framework is required.

## Editing Guide

- Update homepage content and SEO data in `index.html`.
- Update product page content in the relevant `tally*.html` file.
- Add or edit blog articles inside `blogs/`, and register them in `blog.html` and `sitemap.xml`.
- Update visual styles, theming tokens, and responsive behavior in `css/style.css`.
- Update navigation, carousel, FAQ, blog filtering, forms, and animations in `js/main.js`.
- Keep existing IDs, data attributes, and classes when changing markup — the CSS and JavaScript depend on them.

## Contact & Business Information

- **Business:** Sanyam Consultants
- **Service:** Tally Certified 3-Star Sales and Implementation Partner
- **Since:** 2004
- **Address:** 10-A, Bhutani Colony, Opposite Sohan Cinema, Hisar, Haryana 125001, India
- **Phone:** +91 92540 07440, +91 99967 37440, +91 89506 65440, +91 72067 67999, +91 74040 20530
- **Email:** sanyamconsultants@gmail.com
- **Working hours:** Monday to Saturday, 9:30 AM to 6:00 PM
- **Website:** https://www.sanyamconsultants.com/
- **Social:** [Facebook](https://www.facebook.com/sanjaymehtatally) · [Instagram](https://www.instagram.com/sanyamconsultants/) · [YouTube](https://www.youtube.com/@SanjayMehtahisar)

## License

Copyright 2026 Sanyam Consultants. All rights reserved.
