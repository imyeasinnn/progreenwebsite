# Local Trade Website Template

A reusable static website for local trade businesses: plumbing, roofing, HVAC, electrical, remodeling and similar. It uses Astro and Tailwind CSS. Every page reads its business details from one file.

## Run the site

Requires Node.js 22.23.4 or newer and npm.

```bash
npm install       # install packages
npm run dev       # local dev server
npm run check     # Astro and TypeScript checks
npm run build     # static build in dist/
npm run preview   # preview the built site
```

## Swap in a new business

1. Open `src/data/site.json`. Replace every `[bracketed]` placeholder for the business:
   - `name`, `trade`, `phone`, `email`, `address`, `hours`, `hoursNote`
   - `seo`, `hero`, `about`, `form`, `processNote`, `localInfo`
   - `logo`, `socialLinks`
2. **Services:** edit the 8 entries. The `slug` becomes the page URL `/services/<slug>/`. The menu, footer, cards and service pages update on the next build.
3. **Towns:** edit the 13 entries. Each `slug` becomes `/service-areas/<slug>/`. Edit `intro`, `description`, `landmarks` and the image label.
4. **Steps and FAQs:** edit the 5 `steps` and 10 `faqs`. Each step gets a quote link on the page.
5. **Reviews:** set `text`, `author`, `location`, `source`, `sourceUrl` and `date`. Keep `rating` as `null` to hide stars, or use a real rating from 1 to 5. Add only real reviews.
6. **Gallery:** edit the 12 items. `serviceSlug` must match a service `slug`. The placeholder box shows the alt label and ratio until `src` has a value.
7. **Blog:** edit the 3 posts. Each `slug` becomes `/blog/<slug>/`. `content` is a list of sections with `heading`, `paragraphs` and optional `bullets`.
8. **Social links:** add full URLs. An empty link shows an inactive placeholder in the footer. A Google review link also turns on the review button on the Reviews page.
9. **Images:** create `public/images/`, put your files there and set a path such as `"/images/hero.jpg"` on the image object. When `src` is empty, the page shows a gray box with the alt label and ratio. The header and footer show a text wordmark until `logo.src` is set.
10. **Colors and fonts:** edit `colors` and `fonts` in `site.json`. The layout reads them as CSS variables. The included fonts are Bricolage Grotesque (display, 600 to 700) and Instrument Sans (body, 400 to 500), loaded from Google Fonts in `src/layouts/BaseLayout.astro`. To use another font, change that Google Fonts link, add its stack in `src/lib/site.ts`, then set the name in `site.json`.
11. **Forms:** the quote forms check fields in the browser, but they do **not** send messages. Connect them to a form service or backend before launch, then replace `form.successMessage` with your real confirmation text.

## Design system

- **Colors:** deep navy `#10233F` for the header, footer and headings; white `#FFFFFF` and cool off-white `#F4F6F8` for backgrounds; charcoal `#1B2430` for body text; burnt orange `#C2500A` for main buttons and links. Electric lime `#D8FF3E` and neon aqua `#53F5D2` are accent colors for small markers, icons on navy, hover fills and button offset shadows. Each color is stored in `site.json` and exposed as a CSS variable.
- **Type:** Bricolage Grotesque for headings and Instrument Sans for body text. Body copy is 17px on phones and 18px on desktop, with 1.6 line height.
- **Layout:** sections use an 8px spacing scale, varied layouts, left-aligned text, flat rules and large image areas. Cards do not use soft drop shadows; buttons and icon boxes get a hard offset shadow on hover.
- **Icons:** line icons come from `src/components/Icon.astro`. Service and process-step icons are mapped by slug in `src/lib/visuals.ts`. Icon boxes fill with neon on hover and lift with a hard shadow. Do not use neon for body text on white or light backgrounds.
- **Motion:** links, buttons, dropdowns, the mobile menu, FAQs and icon boxes use 220 to 300ms motion with a smooth `cubic-bezier(0.16, 1, 0.3, 1)` curve. Buttons lift and their arrow slides on hover. The hero has one 640ms entrance with a short delay. All motion is disabled for visitors who set reduced motion.
- **Images:** empty `src` values show a flat gray box with the subject label and ratio. Add a real photo path to replace the box.

## Content rules for the new site

- Keep claims true. Do not add reviews, ratings, license numbers, insurance claims, years in business or statistics unless they are correct.
- Replace every placeholder image with a photo you own or have permission to use. Write a useful alt label for each one.
- Have a qualified professional review the Privacy and Terms pages before launch. They are general starting text.
- Keep one `H1` per page and one unique title and meta description per page. Titles and descriptions for static pages are set in each file under `src/pages/`; detail pages build them from `site.json`.

## Project map

| Path | Purpose |
| --- | --- |
| `src/data/site.json` | All business data, content and design tokens |
| `src/lib/site.ts` | Typed data export and link helpers |
| `src/styles/global.css` | Tailwind theme, fonts and shared classes |
| `src/layouts/BaseLayout.astro` | Head tags, Google Fonts, header, footer and skip link |
| `src/components/` | Header, footer, service and post cards, gallery mosaic, FAQ, steps, forms, CTA and image placeholder |
| `src/components/Icon.astro`, `src/lib/visuals.ts` | Inline line-icon set, service and step icon maps |
| `src/pages/` | Homepage, inner pages and the service, town and blog templates |
| `dist/` | Static output after `npm run build` |

## QA notes

- Checked at 375px phone width and 1440px desktop width. All 37 built pages have no horizontal overflow.
- All local links and anchors resolve in the static build. Every page has a unique title and meta description.
- Bricolage Grotesque and Instrument Sans load from Google Fonts. The dropdown, mobile menu, FAQ, form validation, icon-box hovers, button hovers and reduced-motion behavior were checked in the browser.
- No form handler is included. Uploaded photos, the favicon, real business details, legal review and deployment are still for you to add.
