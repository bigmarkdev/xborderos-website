# XBorderOS Website

A responsive public website for XBorder OS, positioned as modern checkout infrastructure for globally connected businesses. The redesign follows the 32-section FigCraft master prompt, the application design system, and the product documentation.

## Included

- Responsive single-page website
- Product, workflow, merchant use-case, trial, and security sections
- Dedicated pricing section and Slack-inspired workspace finder login page
- Redesigned desktop and mobile Phase 1 landing-page frames
- Product-led hero combining merchant workspace, customer checkout, QR request, and verified payment status
- Marketing product imagery sourced from the editable frontend FigCraft boards
- Merchant-dashboard and customer-checkout interface mockups built in HTML/CSS
- Mobile navigation
- FigCraft source and full-page PNG preview
- No build step or application dependencies

## Run locally

From this folder, start any static web server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Files

```text
.
├── app.js
├── index.html
├── login.html
├── login.js             Mock workspace lookup used by the login page
├── pricing.css
├── phase1.css
├── product-imagery.css
├── assets/product/      Product UI exports used in website compositions
├── xborderos-phase1-desktop.png
├── xborderos-phase1-mobile.png
├── logo-mark.svg
├── README.md
├── styles.css
├── xborderos-website.figcraft
└── xborderos-website-preview.png
```

## Trial offer

The current website presents 50 successful transactions with XBorderOS orchestration fees waived for up to 45 days. Payment-provider fees and provider approval requirements still apply. Update the offer consistently in `index.html` and the FigCraft source if the commercial policy changes.

## Workspace finder

`login.html` resolves ready merchant workspaces through `GET https://api.xborderos.com/api/v1/public/merchant-portals/{slug}`. A successful lookup displays the merchant name and optional logo, then offers a link to `https://{slug}.pos.xborderos.com`. Workspace creation is intentionally excluded because it belongs to merchant onboarding.

## Before launch

Replace the placeholder `hello@xborderos.com` email and mock workspace flows with production services. Legal and compliance teams should approve the final trial terms and provider disclosures.
