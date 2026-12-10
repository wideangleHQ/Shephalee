# SHEPHALEE — Visual Design System & AI Development Guidelines

> **Purpose:** Define the visual language, layout rules, component styling, spacing,
> alignment, responsive behaviour, and implementation standards for the SHEPHALEE
> website.
>
> This file governs **how the interface looks and behaves visually**. Use
> `architecture.md` for page structure, navigation hierarchy, content requirements,
> and section-level information architecture. Do not duplicate or invent those
> decisions here.
>
> Treat this file as the primary visual authority before changing UI, creating
> components, generating assets, or implementing a page.

---

## 1. Visual Objective

SHEPHALEE should look and feel like a contemporary Indian designer fashion house:
editorial in its visual expression, confident in its presentation, and effortless
to shop.

The interface must balance three qualities:

1. **Editorial character:** Strong campaign imagery, intentional composition,
   distinctive visual rhythm, and confident typography.
2. **Craft-led visual detail:** Garment textures, fabric close-ups, construction
   details, and authentic photography presented with care.
3. **Premium ecommerce clarity:** Structured navigation, readable product grids,
   visible prices, intuitive controls, and a direct path to purchase.

### Core principle

**Create an editorial first impression with a highly usable shopping interface.**

Premium does not mean empty. Avoid excessive negative space, oversized gaps, and
unnecessarily sparse product layouts. Every section should feel composed and
purposeful while keeping enough breathing room for the garments and photography.

Do not reproduce another website's exact layout, branding, or components. Use the
visual references supplied for this project only to understand proportions,
hierarchy, image treatment, alignment, and shopping density.

---

## 2. Overall Visual Character

### Use

- A clean, predominantly light canvas.
- Large campaign imagery with deliberate crops and strong focal points.
- Clear, centred section headings where the section is editorial or category-led.
- Structured product grids with consistent image ratios and compact metadata.
- A deliberate alternation between light shopping sections and occasional dark,
  image-led editorial sections.
- Fine separators, restrained borders, and minimal interface decoration.
- Strong alignment between the logo, navigation, page container, headings, and
  product grids.
- A consistent visual rhythm across the full page.

### Avoid

- Excessive empty space between sections or around product cards.
- Making every section full-screen or excessively tall.
- Tiny product grids surrounded by large blank margins.
- Overly rounded cards, pill-shaped controls, heavy shadows, and nested containers.
- Decorative gradients, glow effects, glassmorphism, neon colours, or random accents.
- Repeated identical section compositions throughout the page.
- Generic stock imagery or generated imagery presented as actual SHEPHALEE products.
- UI decoration that competes with garment photography.
- Animations, parallax, or scroll effects that interfere with browsing.

---

## 3. Colour System

Use a restrained, warm-neutral palette. White and warm ivory should form the main
visual canvas. Dark brown/charcoal should carry text and occasional editorial
contrast. Bronze is a small accent, not a dominant decorative colour.

| Token | Hex | Primary use |
|---|---|---|
| `--color-white` | `#FFFFFF` | Main canvas, clean product surfaces |
| `--color-ivory` | `#F5F0E8` | Occasional warm editorial surface |
| `--color-paper` | `#FFFCF7` | Subtle content surfaces |
| `--color-espresso` | `#29231F` | Main text and dark sections |
| `--color-charcoal` | `#403831` | Secondary headings and dark UI |
| `--color-muted` | `#756B61` | Secondary metadata; verify contrast |
| `--color-line` | `#DED5C9` | Fine borders and separators |
| `--color-bronze` | `#786044` | Small brand accents only |
| `--color-burgundy` | `#733B3F` | Optional campaign accent only |

### Colour rules

- Keep approximately 75–85% of the interface in white or very light neutral
  surfaces. This is a visual guide, not a rigid measured requirement.
- Use dark backgrounds selectively for editorial or campaign panels, not for
  ordinary product listing pages.
- Use bronze sparingly for small accents or approved brand details.
- Do not use bronze/gold for every button, border, icon, or heading.
- Do not apply colour filters or overlays that alter the perceived garment colour.
- Maintain accessible text contrast.
- Do not introduce additional colours without checking the existing brand assets
  and obtaining approval.

---

## 4. Typography

Use no more than two primary type families.

### Display and editorial headings

**Cormorant Garamond**

- Use for prominent campaign headlines and selected editorial titles.
- Prefer regular or medium weights.
- Use sentence case or restrained uppercase depending on the composition.
- Keep line lengths controlled; avoid oversized multi-line blocks.
- Do not use for prices, filters, navigation, or dense product information.

### Body and interface

**Manrope**

- Use for navigation, body text, product names, prices, buttons, forms, labels,
  filters, and utility information.
- Prefer regular and medium weights.
- Use semibold only for clear hierarchy.
- Keep product names and metadata readable at normal browsing distance.
- Avoid excessive tracking on small text.

### Type scale

| Element | Desktop | Mobile |
|---|---:|---:|
| Campaign headline | `clamp(2.5rem, 4.2vw, 5rem)` | `clamp(2rem, 8vw, 3rem)` |
| Main section heading | `1.5–2rem` | `1.25–1.5rem` |
| Editorial subheading | `1.2–1.5rem` | `1.05–1.25rem` |
| Body text | `0.9375–1.0625rem` | `0.875–1rem` |
| Product name | `0.8125–0.9375rem` | `0.75–0.875rem` |
| Price / metadata | `0.8125–0.875rem` | `0.75–0.8125rem` |
| Navigation | `0.6875–0.75rem` | `0.75–0.875rem` |

Use `clamp()` for responsive type where appropriate. Keep line-height comfortable.
Do not use bold weight or letter spacing as a substitute for hierarchy.

---

## 5. Global Layout, Grid, and Spacing

Use a consistent spacing scale:

`4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px, 56px, 64px, 72px, 80px, 96px`.

### Page containers

- Large desktop content max-width: `1320px`.
- Standard desktop content max-width: `1200px`.
- Editorial text max-width: `620–720px`.
- Desktop page gutters: `40–64px`, or approximately `3–4vw` on wide screens.
- Tablet page gutters: `28–36px`.
- Mobile page gutters: `16–22px`.
- Align section headings and their related content to the same container unless
  the section is intentionally full-bleed.

### Vertical spacing

- Standard section top/bottom padding: `56–80px` desktop.
- Compact shopping section padding: `40–56px` desktop.
- Editorial transition between distinct visual stories: `64–88px` desktop.
- Tablet section padding: `44–60px`.
- Mobile section padding: `36–48px`.
- Gap between a section heading and its content: `20–28px`.
- Gap between a heading and a short subtitle: `8–12px`.
- Gap between related elements: `8–16px`.

Do not apply `96px` or larger gaps by default. Reserve them for a specific
composition that genuinely needs separation. Never insert blank spacer sections
to create a luxury feel.

### Alignment rules

- Use a shared page container and consistent left/right edges.
- Centre editorial section headings when the content is a centred gallery, category
  strip, or featured collection.
- Align product grids to the page container; do not centre a narrow product grid
  inside an unnecessarily wide empty section.
- Keep product metadata aligned consistently below each image.
- Use consistent column gaps within a grid.
- Align text to the image edge in split editorial layouts.
- Avoid arbitrary offsets that cannot be explained by the grid or image composition.

---

## 6. Header and Navigation Styling

The header should be clean, compact, and consistent across pages.

### Desktop header: two-tier layout

**Top utility row**

- Height: `76–84px`.
- Background: white.
- Logo: horizontally centred in the viewport, independent of the left and right
  utility groups.
- Search: left aligned; target width `190–220px`, height `34–38px`.
- Account, wishlist, currency, and bag controls: right aligned in one compact row.
- Keep the logo visually dominant without making the header tall.
- Use fine borders and restrained control styling.

**Primary navigation row**

- Height: `36–42px`.
- Background: white or a very light neutral.
- Place navigation items on one horizontal line, centred within the page.
- Use `20–28px` horizontal gaps between primary items.
- Use Manrope, approximately `10–12px`, medium weight, restrained letter spacing.
- Dropdown indicators should be small and visually quiet.
- Avoid oversized navigation labels, thick borders, heavy shadows, or large menu
  panels without a clear interaction need.

**Header total desktop height:** approximately `112–126px`, excluding an optional
announcement strip.

### Mobile header

- Use a compact single-row header, with menu/search controls and the logo arranged
  according to available width.
- Target height: `58–68px`.
- Keep bag access visible.
- Move secondary navigation into an accessible menu drawer.
- Avoid squeezing desktop navigation into multiple wrapped rows.
- Maintain touch targets of approximately `44 × 44px`.

### Sticky behaviour

- Sticky header is optional; use only if it improves navigation.
- If the header becomes compact on scroll, keep the transition subtle and avoid
  sudden layout shifts.
- Ensure sticky elements never cover page content or checkout controls.

---

## 7. Campaign and Hero Image Treatment

The hero should create a strong first impression without making the website
difficult to enter or navigate.

### Desktop hero

- Prefer a full-width campaign image or approved campaign slider.
- Typical target height: `min(72vh, 760px)` with a sensible minimum of `520px`.
- Use `object-fit: cover` only when the source image supports the crop.
- Set focal position deliberately; do not rely on the default centre crop.
- Keep campaign text in a visually calm area of the image or in a separate text
  panel.
- Use one primary headline and one clear action at most.
- Do not add a dark gradient overlay automatically. First adjust the image,
  focal point, text position, or use a separate solid text area.
- Carousel arrows should sit near the left/right edges with adequate inset
  (`20–32px`) and remain subtle.
- Provide a deliberate mobile image crop or alternate responsive image.

### Mobile hero

- Target height: `58–72svh`, subject to source image composition.
- Avoid cropping the model's face, garment details, or key styling elements.
- Keep headline and action away from important garment details.
- Use a separate mobile asset when the desktop composition cannot crop cleanly.

### Hero text alignment examples

- For a two-model campaign image with open space in the centre, centre the text
  block in that open space.
- For a single-model portrait, position the text in a clear side area or below
  the image; do not place text over the face or garment.
- Keep the text block max-width around `560px`.
- Maintain clear contrast without heavy overlays.

---

## 8. Image-led Section Patterns

Use a small set of consistent visual patterns. Select the pattern that fits the
asset and page context; do not force every section into the same layout.

### A. Three-panel editorial feature

Use for three distinct campaign, craft, or brand visuals.

- Desktop: 3 equal columns.
- Content width: `100%` of the parent container.
- Column gap: `12–16px`.
- Image ratio: approximately `4:5` or `3:4`.
- Keep all three images at the same visible height.
- Use a dark background only when supported by the images.
- Overlay text should sit in a consistent lower zone with a subtle readable
  treatment; do not cover key image details.
- Mobile: stack vertically or use a controlled horizontal carousel. Do not shrink
  three columns into unreadable cards.

### B. Four-item product or collection grid

- Desktop: 4 equal columns.
- Column gap: `12–18px`.
- Row gap: `28–36px`.
- Product image ratio: `3:4` preferred; use `4:5` if that better matches the
  existing source photography.
- Image width must fill the card.
- Product name and price should sit directly below the image, not inside a
  floating overlay.
- Product metadata top spacing: `8–12px`.
- Keep product name and price left aligned.
- Use consistent image heights within the same row.
- Tablet: 3 columns where width permits.
- Mobile: 2 columns with `10–14px` column gap.

### C. Circular category strip

Use only when the actual category imagery is suitable for circular crops.

- Desktop: 6–7 items in one centred row where space permits.
- Thumbnail diameter: `112–136px`.
- Gap between thumbnails: `20–28px`.
- Label spacing below image: `10–14px`.
- Labels: centred, uppercase or title case, approximately `10–12px`.
- Keep labels to 1–3 short lines.
- Mobile: horizontally scrollable row with consistent thumbnail size
  (`88–104px`); do not force tiny circles into a single screen width.

### D. Featured collection grid

- Desktop: 3 columns for large editorial images or 4 columns for compact product
  discovery.
- Use equal image heights within the same row.
- Keep image gutters consistent at `12–18px`.
- Place the section title above the grid with `20–28px` spacing.
- Keep any view-all action centred below the grid with `28–36px` top spacing.
- The action should be a simple outlined or text-based control, not a large filled
  pill.

### E. Split editorial section

- Desktop: two columns, approximately `50/50` or `55/45`.
- Gap: `24–40px`.
- Vertically centre the text only when it complements the image composition.
- Keep text max-width around `480–560px`.
- Mobile: stack image and text with `16–24px` separation.
- Do not use a split layout if it makes either the image or text too narrow.

---

## 9. Section Headings and Content Alignment

This section defines visual treatment only. The actual section names and copy must
come from `architecture.md` and approved project content.

- Use centred headings for product showcases, category strips, and featured
  collections when the content is arranged symmetrically.
- Use left-aligned headings when the section is editorial, text-led, or aligned to
  a split image/text composition.
- Heading-to-content gap: `20–28px`.
- Heading-to-subtitle gap: `8–12px`.
- Subtitle max-width: `520px`, centred when the heading is centred.
- Avoid large decorative rules, oversized numbering, or ornamental dividers.
- Use uppercase sparingly; if uppercase is used, maintain readable tracking and
  avoid tiny text.

---

## 10. Product Card Styling

Product cards should prioritise the garment and make shopping information easy
to scan.

### Image

- Use the actual product image source.
- Preferred ratio: `3:4`; maintain a consistent ratio across a listing.
- Use `object-fit: contain` for isolated product photography when the full garment
  must remain visible.
- Use `object-fit: cover` for campaign/lifestyle imagery only when cropping does not
  hide important garment details.
- Never stretch or distort images.
- Do not add large rounded corners or heavy shadows.

### Product information

- Product name: `13–15px` desktop; `12–14px` mobile.
- Price: `12–14px`.
- Metadata: `11–13px`.
- Space from image to product name: `8–12px`.
- Space between name and price: `3–6px`.
- Keep the text left aligned and readable.
- Product names may wrap naturally to two lines; do not force all names into one
  line if that causes clipping.
- Keep prices visible without hover.
- Badges should be rare, small, and only shown when supported by actual product
  data.
- Hover states may reveal an alternate image or subtle action where the existing
  commerce experience supports it. Do not hide essential information on hover.

### Product listing density

- Show 4 columns on wide desktop layouts.
- Use 3 columns on medium desktop/tablet widths where 4 would make cards too narrow.
- Use 2 columns on mobile.
- Avoid large empty margins around a small number of cards.
- Keep grid width aligned with the main content container.

---

## 11. Product Detail Visual Hierarchy

The product detail page should feel premium but remain practical.

- Desktop: use a two-column layout with a larger image gallery and a clearly
  defined purchase-information column.
- Suggested split: `58–62%` gallery and `38–42%` product information.
- Gap between columns: `32–56px`.
- Keep product name, price, variant selection, and primary purchase action together
  in a clear information hierarchy.
- Use a consistent gallery grid or main-image-plus-thumbnails pattern.
- Do not let oversized image margins push purchase information too far down.
- Use clear dividers or accordions for secondary product information.
- Mobile: place the image gallery first, followed by product information and
  purchase controls.
- Keep the purchase action accessible without obscuring product details.
- All product data and available details must come from the existing source;
  visual design must not create unsupported claims.

---

## 12. Buttons, Forms, Filters, and Controls

### Buttons

- Prefer square-corner or subtly rounded rectangular buttons.
- Standard button height: `42–48px`.
- Horizontal padding: `18–24px`.
- Use a restrained border or solid dark fill for primary actions, according to
  existing brand styling.
- Avoid oversized pill buttons.
- Button labels should be concise and readable.
- Hover and focus states must be visible but understated.

### Forms and filters

- Use simple rectangular fields with clear labels.
- Standard input height: `42–48px`.
- Use fine borders and minimal surface decoration.
- Keep filter controls compact and easy to scan.
- On mobile, filters may open in a drawer or bottom sheet, with clear apply/reset
  actions.
- Never rely on colour alone to show selected, invalid, or disabled states.

### Icons

- Do not add an icon library or decorative icon set without approval.
- Reuse existing approved brand assets where available.
- If no approved icon exists, use simple typographic or CSS-built controls.
- All controls must remain understandable and accessible.

---

## 13. Borders, Corners, and Surface Treatment

- Prefer square corners or a small radius (`0–4px`) for most interface elements.
- Use image corners consistently; do not round every image by default.
- Use `1px` borders in the approved line colour for subtle separation.
- Prefer borders and spacing over shadows.
- Avoid nested cards, floating panels, and excessive containers.
- Use shadows only when a real layer needs separation, such as a dropdown or
  drawer; keep them soft and restrained.
- Avoid decorative outlines around every section.

---

## 14. Motion and Interaction

- Keep motion subtle and secondary to the imagery.
- Use short opacity or transform transitions, generally `160–280ms`.
- Use restrained hover image changes only when they improve product discovery.
- Avoid scroll hijacking, excessive parallax, spinning elements, cursor-follow
  effects, and elaborate loading screens.
- Do not autoplay audio.
- Carousels must have usable controls and sensible movement speed.
- Respect `prefers-reduced-motion`.
- Do not make animation necessary to read or access content.
- Prefer CSS transitions for simple interactions; use an existing animation
  library only when justified.

---

## 15. Responsive and Accessible Design

### Breakpoint guidance

Use the project's existing breakpoint system where one exists. Otherwise, use
these as starting points:

- Mobile: below `640px`.
- Tablet: `640px–1023px`.
- Desktop: `1024px–1439px`.
- Wide desktop: `1440px` and above.

### Responsive rules

- Design mobile-first, then refine tablet and desktop.
- Do not simply scale desktop layouts down; recompose them for narrow screens.
- Prevent horizontal overflow at every breakpoint.
- Use responsive image sources and device-appropriate crops.
- Keep product cards readable and product grids useful at all widths.
- Maintain page gutters of approximately `16–22px` on mobile.
- Keep touch targets around `44 × 44px` where practical.
- Ensure menus, drawers, filters, and shopping controls are keyboard accessible.
- Maintain visible focus states, readable contrast, meaningful alt text, and
  accessible form labels.
- Test long product names, empty states, unavailable variants, errors, and slow
  image loading.
- Ensure sticky elements do not cover content or checkout controls.

---

## 16. Image and Asset Rules

- Inspect existing project assets before requesting or generating replacements.
- Prefer approved SHEPHALEE campaign and product photography.
- Do not use generated imagery as a substitute for actual product photography.
- If a temporary placeholder is unavoidable, clearly identify it and do not ship
  it as final brand content.
- Preserve source aspect ratios and garment proportions.
- Set image focal points deliberately for desktop and mobile.
- Optimise image formats and sizes without visibly losing textile or garment detail.
- Do not apply filters or overlays that misrepresent product colours.
- Use meaningful alt text for informative images and empty alt text for purely
  decorative images.
- Keep asset references consistent with existing project conventions.

---

## 17. AI Development and Implementation Rules

Before making visual changes:

1. Read `design.md` and `architecture.md`.
2. Inspect the existing repository's relevant documentation or handbook before
   inspecting implementation code.
3. Inspect the current framework, routes, reusable components, styles, asset
   folders, and commerce integrations relevant to the requested change.
4. Identify the smallest coherent set of components that needs modification.
5. Verify that required assets and existing UI patterns are available.

While implementing:

- Make focused, production-quality changes; do not alter unrelated files or
  functionality.
- Reuse existing architecture, components, tokens, and established patterns.
- Do not create duplicate design systems or unnecessary abstractions.
- Do not add styling, icon, animation, or utility dependencies without a clear
  need and approval.
- Do not introduce fake content, fake product data, or unsupported visual claims.
- Do not remove working commerce behaviour to simplify the interface.
- Keep components semantic, responsive, accessible, and maintainable.
- Do not silently change brand assets, product data, URLs, analytics, or checkout
  behaviour.
- Follow the actual content and page structure defined in `architecture.md`;
  do not invent new sections or navigation items while implementing styling.

Before declaring completion:

1. Run the project's existing lint, type-check, and build commands where available.
2. Test the changed page at mobile, tablet, desktop, and wide desktop widths.
3. Check alignment, spacing, grid density, image crops, text wrapping, and overflow.
4. Check navigation, forms, filters, product interactions, cart, and checkout
   entry points relevant to the changed components.
5. Check keyboard focus, contrast, reduced-motion behaviour, and image loading.
6. Report what changed, what was tested, and any known limitations.

---

## 18. Definition of Done

A visual implementation is ready for review only when:

- The result feels like a distinctive Indian designer fashion house, not a generic
  ecommerce template.
- The interface is editorial and image-led while remaining easy to shop.
- The header, navigation, page containers, grids, and section edges align
  consistently.
- Whitespace is purposeful; there are no oversized empty gaps or unnecessarily
  sparse product grids.
- Product images, names, prices, and buying controls are easy to scan.
- Campaign and editorial imagery is used with deliberate crops and focal points.
- Typography, colour, borders, and spacing follow this file.
- Mobile, tablet, desktop, and wide desktop layouts work without clipping or
  horizontal overflow.
- Accessibility, performance, and existing application behaviour are respected.

---

**Decision rule:** When unsure, simplify the composition, preserve the garment's
visual integrity, align to the shared grid, and prioritise shopping clarity over
decoration.
