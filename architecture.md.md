# SHEPHALEE — Website Architecture & AI Development Direction

> **Purpose:** Define the website's information architecture, page inventory,
> navigation, customer journeys, functional requirements, content-data structure,
> commerce rules, and implementation boundaries.
>
> This document defines **what the website contains and how it works**.
> `design.md` defines how the interface looks, feels, aligns, and responds.
> Read both documents before implementing any page or changing a customer journey.
>
> This is a functional product blueprint, not a technology-stack specification.
> Follow the existing repository, platform, integrations, and data model unless
> an explicit technical decision is approved.

---

## 1. Product Objective

Build SHEPHALEE as a premium Indian designer fashion and shopping destination.
The website must bring together:

- A strong brand and collection-discovery experience.
- Clear category-based shopping.
- Editorial presentation of collections, garments, and craftsmanship.
- Complete product information and dependable purchasing journeys.
- A straightforward experience for domestic and international customers.
- Direct access to brand assistance and bespoke enquiries.

The experience must balance brand discovery with commerce. Customers should be able
to explore the brand, understand a collection, compare products, and reach checkout
without unnecessary steps.

### Product principles

1. **Discover with context:** Help customers explore by category, collection,
   product, craft, and relevant editorial features.
2. **Shop without friction:** Keep search, filters, prices, availability, variants,
   bag, and checkout understandable.
3. **Respect the product:** Use accurate product information, images, pricing, and
   availability from the approved catalogue.
4. **Tell the real story:** Present only brand, collection, product, and craft
   information supplied or approved by SHEPHALEE.
5. **Keep journeys connected:** Every editorial or discovery page should provide
   a clear route to related products or the next relevant action.
6. **Do not invent business rules:** When information is missing, flag it for
   confirmation instead of implementing an assumption.

---

## 2. How to Use the Project Documents

| Document | Responsibility |
|---|---|
| `architecture.md` | Pages, navigation, information architecture, journeys, functional behaviour, business rules, content-data requirements |
| `design.md` | Visual direction, typography, colours, spacing, alignments, responsive layouts, component styling and visual implementation rules |
| Existing project documentation | Current platform, integrations, data sources, environment, technical conventions and implementation constraints |
| Approved SHEPHALEE catalogue and brand material | Actual products, prices, images, collection names, descriptions, policies and brand facts |

Do not duplicate visual specifications from `design.md` here.

Do not use this document to introduce a new technology stack, replace existing
integrations, or restructure the repository.

### Requirement status

Interpret requirements using these labels:

- **Confirmed:** A requirement or business rule already established for the project.
- **Existing — verify:** A page, category, feature, or content area identified in
  the current website/materials. Inspect its current implementation and preserve
  valid behaviour.
- **Proposed:** A recommended capability or page that should be included only
  after checking project scope and available data.
- **Pending confirmation:** A decision that must not be guessed or silently
  implemented.

---

## 3. Global Information Architecture

Organise the website around five connected areas:

1. **Home:** Brand introduction, current campaigns, discovery and selected products.
2. **Shop:** Category browsing, collection browsing, product listing and product
   detail.
3. **Discover:** Brand story, craftsmanship, fashion statement, journal and
   approved community/editorial material.
4. **Services:** Bespoke enquiries, contact and customer assistance.
5. **My Account and Shopping:** Wishlist, bag, checkout, orders and customer
   information.

The global header and footer must connect these areas without forcing customers
through the homepage to reach essential shopping or support pages.

### 3.1 Primary navigation

Use the following as the proposed navigation architecture. Confirm labels and
visibility against the current live website and approved brand direction before
changing established routes.

- **Shop**
  - Shop All
  - Sarees
  - Lehengas
  - Nizami Suits
  - Concept Sarees
  - Long Coats
  - Contemporary Fashion
- **Collections**
  - Actual active collections only
- **New Arrivals** — only if the catalogue supports a reliable new-arrival flag
    or date.
- **Bespoke**
- **Our Story / Fashion Statement**
- **Journal / Blog** — preserve the existing destination if active.

Utility actions:

- Search
- Account
- Wishlist
- Shopping Bag

Do not add every category, service, campaign, or editorial page as a top-level
navigation item. Use structured dropdowns or secondary navigation where needed.

### 3.2 Footer navigation

Keep essential destinations easy to find:

- Contact Us
- Bespoke
- Blog / Journal
- Shipping and Delivery
- Returns and Refunds
- Cancellation Policy, if applicable
- Privacy Policy
- Terms and Conditions
- Social channels
- Newsletter subscription, if currently supported

Use actual policy pages and contact details. Never invent policy terms, delivery
promises, addresses, phone numbers, or social accounts.

---

## 4. Page Inventory and Responsibilities

Build reusable page templates. Do not create a separate implementation for every
individual product or collection when the same template can render them from data.

### 4.1 Core pages

| Page | Route pattern (proposed) | Responsibility |
|---|---|---|
| Homepage | `/` | Brand entry point and primary discovery |
| Shop All | `/shop` | Browse the complete purchasable catalogue |
| Category listing | `/category/[slug]` | Browse products within a product category |
| Collection index | `/collections` | Discover active collections |
| Collection detail | `/collections/[slug]` | Present a collection and its associated products |
| Product detail | `/products/[slug]` | Product information, variants and purchase |
| Search results | `/search` | Search products and relevant collections |
| Wishlist | `/wishlist` | Review and manage saved products |
| Shopping bag | `/bag` | Review products before checkout |
| Checkout | Existing checkout route | Complete delivery, payment and order placement |
| Order confirmation | Existing success route | Confirm the placed order and show next steps |
| Account | Existing account route | Customer profile and account access |
| Orders | Existing account sub-route | View order history and order details |
| Bespoke | Existing bespoke route | Explain and receive bespoke enquiries |
| Our Story / Fashion Statement | Existing route | Present the approved brand story |
| Journal / Blog | Existing blog routes | Browse editorial articles |
| Contact | Existing contact route | Customer enquiries and assistance |

Route patterns above are suggestions, not permission to break current URLs.
Inspect the current routes and preserve established URLs or provide approved redirects
if route changes are explicitly required.

### 4.2 Supporting and policy pages

Preserve and organise existing pages for:

- Shipping and delivery information.
- Returns and refunds.
- Cancellation policy, where applicable.
- Privacy policy.
- Terms and conditions.
- FAQs or customer assistance, if available.
- Order tracking, if supported by the current commerce integration.
- Newsletter subscription confirmation or state, if applicable.

Do not create empty policy pages or publish placeholder legal text.

### 4.3 Existing or optional discovery pages

The following may be useful, but must be verified before being introduced as
separate routes:

- New Arrivals.
- Bestsellers.
- Premium selection.
- Celebrity appearances.
- Community / `#shephaleetribe`.
- Appointment booking or stylist assistance.
- Ready-to-ship selection.

If the existing website already has one of these pages, inspect and preserve its
valid function. If it does not, do not create it merely because it is common on
fashion ecommerce websites.

---

## 5. Homepage Architecture

The homepage must introduce the brand and quickly provide routes into shopping.
It should alternate editorial discovery with useful commerce sections rather than
becoming a long brand-only presentation.

Use the following as the recommended section sequence. Include a section only
when approved content, real assets, and a meaningful customer purpose exist.

### 01 — Announcement / service message

- Show only a currently valid promotion, delivery message, or important service
  update.
- Allow the section to be absent when there is nothing relevant to communicate.
- Never create fake urgency, countdowns, scarcity, or expired offers.

### 02 — Global header

- Brand logo / wordmark.
- Primary navigation.
- Search, account, wishlist, and bag access.
- Navigation must work consistently across all pages.

### 03 — Main campaign / hero

- Feature an approved current campaign or collection.
- Link to the exact related collection or product destination.
- Support desktop and mobile campaign assets.
- Do not use a generic image or a fabricated campaign.

### 04 — Category discovery

Use the actual supported categories:

- Saree
- Lehenga
- Nizami Suit
- Concept Saree
- Long Coat
- Contemporary Fashion

Each category must link to its correct listing destination. If two labels resolve
to the same product set, do not create confusing duplicate destinations without
a clear merchandising reason.

### 05 — Collection discovery

- Feature active, approved collections.
- Each collection tile must link to its own collection detail page.
- Use the actual collection name, campaign image, and approved description.
- Do not convert a fashion show, event, or campaign label into a collection unless
  SHEPHALEE confirms that it is a product collection.

### 06 — Curated product discovery

Possible merchandising groups:

- Newly Added.
- Selected Pieces.
- Bestselling Products.

Use only groups backed by real product data or an approved manual selection.
Do not invent bestseller status, sales ranking, popularity, or newness.

### 07 — Craftsmanship / brand story

- Introduce the approved craft or brand narrative.
- Link to the relevant detailed brand or craftsmanship page.
- Use authentic textile, garment, design, or artisan assets.
- Do not fabricate artisan identities, locations, techniques, or production claims.

### 08 — Editorial / community feature

- Use the active Journal, celebrity, or `#shephaleetribe` material only when
  authentic and approved.
- Link each item to its actual destination.
- Do not fabricate customer images, celebrity associations, quotes, or testimonials.

### 09 — Brand close and footer

- Provide useful links to Bespoke, Contact, Journal, policies, newsletter, and
  social channels where those features are active.
- Keep customer support and purchase policies accessible.

### Homepage behaviour

- Every clickable campaign, category, collection, or product item must have a
  correct destination.
- Do not use decorative tiles that look interactive but do nothing.
- Avoid repeating the same products in multiple sections unless merchandising
  explicitly requires it.
- Do not show unavailable or unpublished products as purchasable.
- Homepage sections must be manageable from the existing content or commerce
  system where supported; do not hardcode temporary campaign data into components.

---

## 6. Shop and Category Listing Pages

The Shop All and category listing pages are the primary product-discovery surfaces.

### 6.1 Listing page responsibilities

Each listing page should provide:

- Page title and relevant category or collection context.
- Product count where reliable.
- Product grid.
- Sorting controls.
- Relevant filters.
- Clear product name and price.
- Product availability state.
- Pagination or load-more behaviour based on the existing platform and catalogue
  size.

### 6.2 Product categories

Preserve these current categories:

| Category | Notes |
|---|---|
| Saree | Main saree catalogue |
| Lehenga | Lehenga products |
| Nizami Suit | Suit products |
| Concept Saree | Concept-led saree products; confirm whether this is a distinct category or a merchandising collection |
| Long Coat | Long coat products |
| Contemporary Fashion | Contemporary fashion products; confirm its actual product mapping |

Do not create new category names or move products between categories without
checking the approved catalogue and current product assignments.

### 6.3 Filters

Use only filters supported by actual catalogue attributes.

Potential filter dimensions:

- Category.
- Collection.
- Price range.
- Colour.
- Fabric / fabric composition.
- Craft, technique, or embellishment.
- Pattern.
- Availability.
- Occasion, if product data supports it.

Rules:

- Hide filter groups that have no valid values for the current result set.
- Do not invent fabric, craft, occasion, or colour tags.
- Allow multiple selections only where the current commerce platform supports
  them reliably.
- Provide clear selected-filter states and a reset option.
- Keep sorting separate from filtering.
- Keep the result count and visible products consistent with selected filters.

### 6.4 Sorting

Offer only sorting methods supported by the platform, such as:

- Featured / recommended.
- Newest, when product dates are reliable.
- Price: low to high.
- Price: high to low.

Do not label a manually curated order as a sales ranking or bestseller list.

### 6.5 Listing interactions

- Selecting a product opens its product detail page.
- Wishlist actions must update the actual wishlist state.
- Variant selection on a card is optional; do not add it if it creates confusion.
- Quick View is optional and must not replace the full product page.
- Preserve filter and sort state when navigating back from a product where the
  platform supports it.

---

## 7. Collection Architecture

A collection is a curated group of products with a distinct identity. It is not
automatically the same thing as a product category, fashion show, event, or blog
article.

### 7.1 Collection index

The collection index should:

- Display active and approved collections.
- Use the official collection name and approved imagery.
- Link to each collection detail page.
- Avoid listing expired or unpublished campaigns as active collections.

### 7.2 Collection detail page

Each collection detail page should support:

1. Collection campaign / hero image.
2. Official collection name.
3. Approved collection introduction or concept.
4. Relevant craft, textile, or inspiration information when supplied.
5. Products assigned to that collection.
6. Related collections, only where the relationship is approved.

The collection story should be concise enough to support browsing. The complete
editorial narrative may be presented on the page when supplied.

### 7.3 Collection-to-product relationship

- Products must be assigned to collections using the approved catalogue or
  commerce data.
- One product may belong to more than one collection only when that relationship
  is intentional and supported.
- A collection must not display unrelated products to fill a grid.
- Collection names and slugs must be stable and unique.
- Preserve existing collection URLs where possible.

### 7.4 Names requiring verification

Previously referenced collection or campaign labels include:

- AURORA
- TIME'S FASHION WEEK
- ENORE
- BAHAAR
- AVYANNA
- Dubai Fashion Show

Treat these as existing names requiring live-site and client verification.
Do not assume every item is an active product collection. In particular, verify
whether event and fashion-show labels should be represented as collections,
editorial features, or archived campaigns.

Do not rename collections or invent new Sanskrit, Hindi, or English names without
client approval.

---

## 8. Product Detail Page (PDP)

The product detail page is the main decision and purchase page for an individual
product.

### 8.1 Required product information

Display available, approved data such as:

- Product name.
- Product images and available media.
- Current price.
- Product category.
- Collection association, where applicable.
- Colour.
- Fabric and composition.
- Craft, print, pattern, embellishment, or handwork details.
- Size or other selectable variants, if applicable.
- Availability / stock state.
- Product description.
- Delivery and return information or links to the relevant policies.
- Care instructions, where supplied.

Do not display empty fields, invented specifications, or unsupported claims.

### 8.2 Product storytelling levels

The catalogue has different content requirements:

**Main catalogue products**

- Use the approved product name and detailed product description.
- Include the supplied story or concept behind the product and its craftsmanship.
- Include material and technique details where supplied.
- Do not generate a fictional artisan story, origin, or process.

**Lower-range products**

- Use a clear, concise, search-friendly product description.
- Do not force a long editorial story onto products for which no story is required.
- SEO copy may be drafted from verified product attributes, but must not add
  unverified claims.

The final product-to-content grouping must follow the approved catalogue.
Do not infer content tier from price alone.

### 8.3 Product images

- Use the correct images associated with the selected product.
- Preserve image order and any primary-image designation from the source.
- Support close-up/detail images when available.
- Do not mix images from different products.
- Do not use campaign images as product images unless they are approved for that
  product.
- Never fabricate a garment image or use a generated image as a real product image.

### 8.4 Variant and purchase behaviour

- Show only variants that exist for the product.
- Clearly identify the selected variant.
- Update image, price, availability, or SKU only when the source data supports
  that relationship.
- Prevent adding an unavailable or invalid variant to the bag.
- Make size, colour, and other required selections explicit before adding to bag.
- Do not assume all products have sizes or colour variants.

### 8.5 Product detail actions

- Add to Bag.
- Add to Wishlist.
- Contact / assistance action where supported.
- Bespoke enquiry only when the product is explicitly marked as eligible for
  bespoke handling.

Do not replace a normal purchase action with an enquiry action for a product that
is available for direct purchase.

---

## 9. Product Price Classification

**Confirmed business rule:**

- **Regular product:** price is less than or equal to ₹20,000.
- **Premium product:** price is strictly greater than ₹20,000.

A product priced exactly at ₹20,000 is Regular, not Premium.

### Behaviour

- Classification is based on the actual current product price.
- Do not classify a product using its original price, a fabricated discount, or
  a manually assigned visual label.
- Premium and Regular products use the same standard product detail, bag, and
  checkout journey.
- Premium classification must not create a separate checkout, payment method,
  account requirement, or ordering process.
- A Premium label or premium-specific discovery route is optional and must follow
  approved merchandising and design decisions.
- If the product price changes, classification must update from the current
  authoritative price.

### Bespoke distinction

Bespoke is a separate enquiry-led service. Do not treat Premium products as
Bespoke products.

---

## 10. Bespoke Enquiry Journey

**Confirmed:** Bespoke remains enquiry-based. Made-to-order has been removed from
the planned commerce flow.

The Bespoke area should explain the service using approved information and allow
a customer to submit an enquiry.

### Suggested journey

1. Customer opens the Bespoke page or a product-specific bespoke entry point.
2. Customer reviews the service information.
3. Customer submits the available enquiry form.
4. The website validates required fields.
5. The enquiry is recorded or sent through the existing approved integration.
6. Customer receives a clear submission acknowledgement.
7. SHEPHALEE follows up through its actual business process.

### Form fields

Use only fields approved by SHEPHALEE and supported by the existing system.
Potential fields requiring confirmation include:

- Name.
- Email.
- Phone / country code.
- Enquiry type.
- Product or reference link.
- Desired details.
- Preferred contact method.

Do not promise a response time, price, production timeline, or order acceptance
unless SHEPHALEE supplies that policy.

Do not add made-to-order labels, made-to-order checkout, or an automated bespoke
payment flow.

---

## 11. Search Journey

Search should help customers reach relevant products and collections quickly.

### Search entry points

- Global header search.
- Mobile search access.
- Search results page.

### Searchable information

Use available structured fields, such as:

- Product name.
- SKU, if appropriate for customer-facing search.
- Category.
- Collection.
- Colour.
- Fabric or craft attributes, where indexed.

### Search behaviour

- Show useful suggestions only when the search system supports them.
- Search results must link to the correct product or collection.
- Provide a clear empty state when no results are found.
- Allow customers to clear or edit the query.
- Do not fabricate products or collections in suggestions.
- Do not expose internal product fields or unpublished data.

Search relevance and typo tolerance depend on the existing commerce/search platform.
Do not introduce a new search provider without approval.

---

## 12. Wishlist Journey

### Expected behaviour

1. Customer selects Add to Wishlist on a product.
2. The website confirms the action through a clear state change.
3. Customer can open Wishlist from the global header.
4. Wishlist displays saved products with current product information.
5. Customer can remove a product or navigate to its detail page.
6. Customer can move from a saved product to Add to Bag when it is available.

### Account behaviour

Inspect the existing platform to determine whether wishlist data is available to
guest users, authenticated users, or both.

- Preserve the existing behaviour.
- Do not silently require account registration to save a product.
- If guest wishlist persistence is supported, preserve it.
- If login is required by the current system, explain that clearly and retain the
  saved state where the platform supports it.

A wishlist item is not a stock reservation.

---

## 13. Shopping Bag and Checkout Journey

The shopping journey must be direct, reliable, and consistent for Regular and
Premium products.

### 13.1 Shopping bag

The bag should show:

- Product image.
- Product name.
- Selected variant or size, if applicable.
- Unit price.
- Quantity.
- Line total.
- Availability or validation messages.
- Subtotal.
- Applicable delivery, tax, discount, or other charges when calculated by the
  authoritative commerce system.

Actions:

- Change quantity within allowed limits.
- Remove an item.
- Return to the product.
- Continue shopping.
- Proceed to checkout.

### Bag rules

- Revalidate product price and availability before checkout.
- Do not permit invalid quantities or unavailable variants.
- Clearly show when a product becomes unavailable or changes price.
- Do not reserve stock merely because a product is in the bag unless the current
  platform explicitly does so.
- Do not invent shipping charges, discounts, taxes, or delivery dates.

### 13.2 Checkout

Preserve the existing checkout integration and its supported flow.

The checkout must collect or confirm the information required by the commerce
platform, such as:

- Customer contact details.
- Shipping address.
- Billing address, if required.
- Delivery method, if supported.
- Payment method.
- Order summary.
- Applicable taxes, delivery charges, and discounts.

Do not assume a payment gateway, carrier, tax calculation, guest checkout policy,
or international shipping rule. Read the existing integration and approved
business settings.

### 13.3 Order placement

- Prevent accidental duplicate submissions.
- Show a clear processing state.
- Confirm success only after the commerce system confirms order creation/payment
  according to its actual flow.
- Handle payment failure, cancellation, pending, and retry states accurately.
- Never display a success page for an unconfirmed order.
- Preserve order identifiers and transaction references from the source system.

### 13.4 Order confirmation

After confirmed order placement, show:

- Order confirmation status.
- Order reference.
- Purchased items.
- Amount summary.
- Delivery information, where available.
- Next steps and relevant support links.

Do not invent delivery timelines or tracking details.

---

## 14. Account, Orders, and Customer Journey

Preserve the current account and authentication implementation.

### Account capabilities

Expose only capabilities supported by the current platform:

- Sign in / registration, if enabled.
- Profile details.
- Saved addresses.
- Order history.
- Order details.
- Order tracking, if integrated.
- Wishlist access, where account-linked.

### Customer journeys

**New customer**

- Customer browses without unnecessary interruption.
- Authentication is requested only when required by the existing checkout or account
  functionality.
- Do not force account creation earlier unless this is an established business
  requirement.

**Returning customer**

- Customer can access the account using the existing authentication flow.
- Customer can view relevant order information and saved account details.
- Customer can proceed to shopping without unnecessary repeated steps.

**Order tracking**

- Display tracking information only when supplied by the order or shipping
  integration.
- If tracking is not available, show the actual order status and support route.
- Do not invent carrier links or shipment states.

---

## 15. Editorial, Brand, and Community Pages

These pages establish brand identity and should remain connected to shopping.

### 15.1 Our Story / Fashion Statement

- Preserve the current brand story and approved founder attribution to
  Dr. Itirani Samanta.
- Present the approved brand history, philosophy, and identity.
- Link to relevant collections, products, or craftsmanship material where
  appropriate.
- Do not invent dates, awards, credentials, origins, or founder statements.

### 15.2 Craftsmanship / textile information

- Present only verified craft, material, and process information.
- Existing references include SHEPHALEE Silk, Tissue Silk, Tussar, and Cotton
  where supported by actual product or brand material.
- Link a craft or textile story to relevant products only when the relationship
  is confirmed.
- Do not imply that every product uses a particular technique or material.

### 15.3 Journal / Blog

- Preserve the existing blog system and routes.
- Provide an index page and individual article pages.
- Each article should use its actual title, image, publication information, and
  body content.
- Support related product or collection links only when editorially approved.
- Do not create fake articles, author names, dates, or press coverage.

### 15.4 Celebrity / community content

- Preserve existing celebrity or community destinations only when active and
  supported by approved content.
- Do not imply endorsement, partnership, or product association without
  confirmation.
- Customer images and testimonials require appropriate approval and consent.
- Do not fabricate social content or engagement metrics.

---

## 16. International and Location-Aware Commerce

The website should be structured so international customers can understand
product availability and purchase conditions. Actual international commerce rules
must come from SHEPHALEE and the existing commerce platform.

### Potential capabilities — pending verification

- Country or region selection.
- Currency display.
- Region-specific product availability.
- International shipping eligibility.
- Region-specific delivery estimates.
- Localised taxes, duties, and checkout information.
- Region-specific contact or stylist assistance.

### Rules

- Do not assume the customer's location is their shipping destination.
- Allow customers to review or change the selected country/region where supported.
- Currency display must match the actual checkout currency and conversion rules.
- Do not show an approximate converted price as a payable price unless clearly
  labelled and supported by the platform.
- Do not promise international shipping to unsupported destinations.
- Do not invent customs, duties, taxes, delivery estimates, or return conditions.
- If location detection is used, treat it as a suggestion and allow correction.
- Do not block product browsing because location detection fails.

Do not implement geo-personalisation until supported regions, currencies, shipping
rules, and data sources are confirmed.

---

## 17. Customer Assistance and Contact

Keep assistance accessible from product, bag, checkout, and footer contexts.

Preserve currently supported channels such as:

- Contact form.
- Email.
- Phone.
- WhatsApp.
- Social channels.

Use only verified contact details and working links.

Potential assistance contexts:

- Product questions.
- Sizing or fit questions, if relevant.
- Delivery and order questions.
- Returns and refunds.
- Bespoke enquiries.

Do not create fake chat agents, automated response promises, or unsupported
service availability.

---

## 18. Content and Catalogue Data Requirements

The catalogue and approved client material are the source of truth.

### 18.1 Product data

Where supported by the current catalogue, each product should have:

- Stable product ID.
- Product name.
- Unique URL slug.
- SKU.
- Product category.
- Collection association.
- Price.
- Availability / stock status.
- Product images and image order.
- Short description.
- Detailed description, where required.
- Product story / concept, for main catalogue products.
- Colour.
- Fabric composition.
- Craft / embellishment / hand-paint / embroidery details.
- Print / pattern.
- Fit or size information, where relevant.
- Blouse information, where relevant.
- Care information, where supplied.
- SEO title and description, where managed.

Do not create empty or fictional values to satisfy a component.

### 18.2 Collection data

Where available, each collection should have:

- Stable collection ID.
- Official name.
- Unique slug.
- Active / inactive status.
- Campaign image and supporting assets.
- Approved introduction or story.
- Associated product IDs.
- SEO metadata, where managed.

### 18.3 Content responsibilities

- SHEPHALEE supplies and approves brand facts, collection concepts, product
  stories, product data, images, policies, and business claims.
- Website copy may be edited for clarity without changing the underlying facts.
- SEO descriptions may be drafted from verified product attributes.
- Main catalogue products require their approved story / concept information.
- Lower-range products require concise descriptions rather than forced long-form
  storytelling.
- Collection renaming is not automatic. Suggest names separately and obtain
  approval before publishing.

### 18.4 Missing data handling

- Do not publish fabricated values.
- Hide optional sections when the source data is absent.
- Flag missing required data for catalogue completion.
- Do not substitute another product's data or images.
- Keep product purchase controls disabled when required purchase information is
  invalid or unavailable.

---

## 19. SEO, URLs, and Discoverability

Use the existing SEO and routing conventions wherever possible.

### Requirements

- Stable, readable URLs for products, categories, collections, and articles.
- Unique page titles and meta descriptions based on actual page content.
- Canonical URLs where the platform supports them.
- Correct heading hierarchy.
- Descriptive image alt text.
- Product structured data only when all required fields are accurate.
- Collection/category metadata based on real catalogue relationships.
- Sitemap and robots directives consistent with the existing platform.
- Noindex rules for private account, checkout, internal search states, and other
  pages where appropriate to the current implementation.

### URL preservation

- Inspect existing public URLs before changing route structures.
- Avoid unnecessary slug changes.
- If an approved URL change is required, create appropriate permanent redirects.
- Do not break product links shared in campaigns, social media, or customer messages.

Do not create duplicate indexable pages for filter combinations unless an SEO
strategy explicitly requires them.

---

## 20. Functional States and Error Handling

Every interactive page must account for normal, loading, empty, success, and error
states.

Examples:

| Feature | Required states |
|---|---|
| Product listing | Loading, results, no results, error |
| Search | Suggestions where supported, results, no results, error |
| Product detail | Loading, available, unavailable, invalid variant, error |
| Wishlist | Empty, populated, add/remove success, error |
| Bag | Empty, populated, price/stock validation, update error |
| Checkout | Validation, processing, success, payment pending, failure, cancellation |
| Account | Signed out, loading, signed in, invalid credentials, error |
| Bespoke form | Idle, validation error, submitting, submitted, submission failure |
| Newsletter/contact | Idle, validation error, submitting, success, failure |

Rules:

- Messages must explain what happened and what the customer can do next.
- Never show a success state before the relevant operation succeeds.
- Do not expose internal error traces, credentials, or system details.
- Preserve customer input when safe and practical after recoverable errors.
- Prevent duplicate form or payment submissions.
- Do not leave interactive controls in a permanently loading state.

---

## 21. Accessibility, Privacy, and Customer Data

- Follow accessible semantic HTML and keyboard interaction patterns.
- Make navigation, dialogs, drawers, filters, forms, and checkout controls usable
  without a mouse.
- Use clear labels and validation messages.
- Provide visible focus states.
- Do not communicate status through colour alone.
- Respect reduced-motion preferences.
- Collect only information required for the actual customer journey.
- Do not expose customer addresses, contact information, order details, or account
  data to other customers.
- Do not place personal or payment information in public URLs or client-visible
  logs.
- Follow the existing consent, privacy, and analytics implementation.
- Do not introduce tracking or marketing consent behaviour without checking the
  current policy and approved requirements.

---

## 22. Reusable Functional Components

Implement reusable components around shared behaviour, not just visual similarity.

Potential shared components include:

- Global header and navigation.
- Search interface and search results.
- Category navigation.
- Collection card.
- Product card.
- Product grid.
- Product filters and sorting.
- Product gallery.
- Variant selector.
- Wishlist action.
- Add-to-bag action.
- Bag item and order summary.
- Checkout status and confirmation.
- Breadcrumbs.
- Newsletter form.
- Contact / bespoke form.
- Policy and FAQ content layout.

Use the repository's existing component conventions. Do not create duplicate
components for the same behaviour or build a new component framework unnecessarily.

---

## 23. Customer Journey Maps

### Journey A — Discover and purchase from homepage

1. Customer lands on the homepage.
2. Customer enters through a campaign, category, collection, or curated product.
3. Customer opens a category or collection listing.
4. Customer filters or sorts products where useful.
5. Customer opens a product detail page.
6. Customer reviews images, details, price, availability, and variants.
7. Customer selects required options.
8. Customer adds the product to the bag.
9. Customer reviews the bag.
10. Customer completes the existing checkout flow.
11. Customer sees order confirmation only after confirmed order placement.

### Journey B — Discover through a collection

1. Customer opens Collections.
2. Customer selects an active collection.
3. Customer views the collection concept and associated products.
4. Customer selects a product.
5. Customer follows the standard product-to-bag-to-checkout journey.

### Journey C — Search for a product

1. Customer opens search.
2. Customer enters a product name or supported attribute.
3. Customer reviews relevant results.
4. Customer opens a product.
5. Customer follows the standard purchase journey.

### Journey D — Save for later

1. Customer opens a product.
2. Customer selects Add to Wishlist.
3. Customer opens Wishlist.
4. Customer reviews or removes saved products.
5. Customer opens a saved product and proceeds to purchase when ready.

### Journey E — Bespoke enquiry

1. Customer opens Bespoke.
2. Customer reviews the approved service information.
3. Customer submits the enquiry form.
4. Website validates and submits the enquiry.
5. Website confirms receipt only after successful submission.
6. SHEPHALEE follows up through its established process.

### Journey F — Returning customer

1. Customer opens Account.
2. Customer uses the existing sign-in process.
3. Customer reviews account information or previous orders.
4. Customer opens an order or tracking information when available.
5. Customer returns to shopping.

---

## 24. Business Rules — Do Not Override

The following are established project constraints:

1. **Regular / Premium threshold:** Products priced at or below ₹20,000 are
   Regular. Products priced strictly above ₹20,000 are Premium.
2. **Exactly ₹20,000:** This is a Regular product.
3. **Same purchase journey:** Premium products use the same normal bag and checkout
   process as Regular products.
4. **Bespoke:** Bespoke is enquiry-based.
5. **Made-to-order:** Do not introduce a made-to-order commerce flow.
6. **Catalogue accuracy:** Product names, prices, images, variants, availability,
   and specifications must come from the approved source.
7. **Collection accuracy:** Do not invent collection names or assign products to
   collections without verified mapping.
8. **Product storytelling:** Main catalogue products require their supplied story
   or concept; lower-range products use concise descriptions.
9. **No fabricated claims:** Do not invent artisan stories, materials, origin,
   awards, endorsements, customer reviews, scarcity, discounts, or policies.
10. **Existing commerce:** Do not remove or replace working commerce behaviour
    without explicit approval.

---

## 25. Pending Client Inputs and Decisions

These items must be confirmed before the related functionality or content is
finalised.

### Catalogue and collections

- Complete product catalogue, including all product categories.
- Final mapping of products to collections.
- Official active collection names and whether event labels are collections or
  editorial campaigns.
- Product images and image order.
- Product prices, SKU, availability, variants, and specifications.
- Main catalogue product stories and concepts.
- Concise descriptions and verified attributes for lower-range products.
- Final product grouping for the Regular / Premium presentation, while retaining
  the confirmed ₹20,000 price rule.

### Brand and editorial material

- Approved brand story and founder information.
- Collection stories and concepts.
- Craftsmanship and textile information.
- Approved campaign photography.
- Approved celebrity, community, and customer content.
- Journal/blog content and publishing responsibility.

### Commerce and operations

- Current payment methods and payment provider.
- Shipping regions and delivery rules.
- Taxes, duties, and international shipping rules.
- Return, refund, and cancellation policies.
- Guest checkout and account requirements.
- Order tracking integration and available order statuses.
- Currency and country-selection rules.
- Bespoke enquiry handling process and required form fields.
- Verified customer support details.

Do not block unrelated page development because one of these inputs is pending.
Build the confirmed structure and clearly mark unavailable content or integrations
for follow-up. Do not ship fake placeholders as real functionality.

---

## 26. AI Development Instructions

Before implementing any page or feature:

1. Read `architecture.md` and `design.md` completely.
2. Read the project's relevant documentation or handbook before scanning the
   implementation code.
3. Inspect the current routes, page templates, components, data sources, product
   catalogue, commerce integrations, and existing customer journeys relevant to
   the requested task.
4. Identify whether the requirement is Confirmed, Existing — verify, Proposed,
   or Pending confirmation.
5. Trace the current behaviour before changing it.
6. Identify the smallest set of pages and components required.

During implementation:

- Follow this document for page responsibilities and functional behaviour.
- Follow `design.md` for all visual decisions.
- Reuse existing routes, data models, integrations, and working components.
- Do not invent products, collections, policies, prices, content, or customer data.
- Do not replace a working commerce integration with a mock implementation.
- Do not add a new payment, shipping, search, analytics, or authentication provider
  without explicit approval.
- Do not silently change business rules or existing public URLs.
- Do not build unapproved Proposed or Pending confirmation features as if they
  were confirmed requirements.
- Keep changes focused; do not alter unrelated files or functionality.
- Keep all customer journeys responsive, accessible, secure, and production-ready.

Before marking work complete:

1. Verify the page against its responsibilities in this document.
2. Verify the visual result against `design.md`.
3. Test the complete journey, including success, empty, loading, and error states.
4. Test real product data, variants, prices, availability, and links.
5. Test mobile, tablet, desktop, and wide desktop layouts.
6. Verify navigation, search, wishlist, bag, checkout entry points, account access,
   forms, and relevant policy links.
7. Run the project's existing lint, type-check, test, and build commands where
   available.
8. Report completed behaviour, tests performed, and unresolved dependencies.

---

## 27. Definition of Done

The website architecture is correctly implemented when:

- Every approved page has a clear purpose and correct route.
- Navigation connects the Shop, Collections, Discover, Services, and Account areas.
- Category and collection relationships reflect the real catalogue.
- Product listing and detail pages use accurate source data.
- Product search, filters, wishlist, bag, and checkout work through the existing
  commerce system.
- Regular and Premium products follow the confirmed price threshold and identical
  standard checkout journey.
- Bespoke enquiries remain separate from direct product checkout.
- Main catalogue storytelling and lower-range descriptions follow their distinct
  content requirements.
- Customer account, order, support, and policy destinations remain accessible.
- International capabilities are implemented only where business rules and
  integrations are confirmed.
- No fabricated content, prices, policies, products, or claims are present.
- All journeys work across supported screen sizes and accessible interaction modes.
- Existing working functionality and public URLs are preserved unless changes
  have been explicitly approved.

---

**Decision rule:** If a page, feature, data relationship, or business rule is not
supported by the current project or approved client information, do not guess.
Preserve the existing behaviour, flag the missing decision, and continue with the
confirmed parts of the implementation.
