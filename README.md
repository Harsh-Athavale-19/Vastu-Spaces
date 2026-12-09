# Vastu Spaces – Static Website

Plain HTML + CSS + vanilla JavaScript (Bootstrap 5.3, AOS, Swiper, GLightbox, Font Awesome 6).
No frameworks, no jQuery, no Tailwind. Header and footer are written out in every page (no JS injection).

## Run locally

Open `index.html` in a browser, or serve the folder:
`python3 -m http.server 8000` then visit http://localhost:8000
Libraries are in `/vendor` (works offline). Only Google Fonts needs internet.

## Brand

- Colours: navy `#0c2c3a` (`--navy`, headings, dark sections, buttons), ivory `#F5F1EB`, beige `#DED4C7`, muted gold `#B69A72`, darker navy `--navy-deep` for the footer.
- Fonts: **Marcellus** (headings, uppercase, single weight) and Inter (body text). Both are loaded by the Google Fonts link in each page `<head>`.

## Pages

index · about · services (8 sections with anchors) · projects (filter + lightbox) · project-detail (template) · process · contact · privacy · terms

## Folder map

- `css/style.css` (organised by numbered sections), `css/responsive.css` (all breakpoints)
- `js/main.js` (header, mobile sidebar, AOS, sliders, counters, timeline, form validation), `js/projects.js` (filter + lightbox)
- `images/logo/` logo files (`logo-mark.png` dark, `logo-mark-light.png` for transparent header/footer, `logo-full.png`)
- `images/placeholder.svg` shown automatically if any photo fails to load
- `vendor/` local copies of the libraries

## BEFORE LAUNCH – content that must be replaced

1. **Photos**: all images are local WebP files in `images/` (banners, about, services, interior, home, process). To change one, replace the file and keep the name. `images/projects/` is still empty: the sample project cards currently reuse other photos, so add real project photos there and point the cards at them.
2. **Projects** (home, projects.html, project-detail.html): all names, locations and images are samples.
3. **Testimonials** (home): placeholders, not real reviews.
4. **Social links**: `href="#"` in footer and contact page.
5. **Google Map**: placeholder box on contact.html; paste the Google Maps `<iframe>` there.
6. **Privacy / Terms**: placeholder pages.
7. **Contact form**: front-end validation only. It does NOT send anything (the success message says so). Backend comes with the WordPress conversion.
8. **WhatsApp** link uses 00000 00000 (`wa.me/910000000000`). Change if another number is preferred.
9. Vision and Mission wording (about.html) is drafted from the brief's themes. Please confirm it.

## Mobile navigation

Off-canvas sidebar from the right below 992px: overlay, X button, Escape key, link click all close it; body scroll is locked while open; focus is trapped inside; Services has a collapsible submenu. Logic is in `main.js > initMobileNav` (commented).

## Notes for WordPress conversion

Header/footer markup is identical on every page (→ `header.php` / `footer.php`). Repeating blocks (service cards, project cards, testimonials) map to custom post types. Image `src` values are the only content-specific paths to swap.
