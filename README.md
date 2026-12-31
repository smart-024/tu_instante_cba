# Tu Instante Córdoba

An Astro website for a photo printing business in Córdoba, Argentina. Website copy is in Argentine Spanish; documentation is in English.

## Local development

Requires Node.js compatible with the `engines` field in `package.json` and npm. Run from this directory:

```sh
npm install
npm run dev -- --background
```

Open the local URL printed by Astro (usually http://localhost:4321). Manage the server with `npm run astro -- dev status`, `npm run astro -- dev logs`, and `npm run astro -- dev stop`.

```sh
npm run build
npm test
npm run preview
```

The build generates static files in `dist/`. Edit `src/pages/index.astro` for homepage content and `src/layouts/Layout.astro` for metadata and global styles.

## Typography

Body copy, form options, and buttons use [Lora](https://fonts.google.com/specimen/Lora), with Georgia for the established headings. `src/layouts/Layout.astro` defines `--font-body` and two variable WOFF2 faces covering weights 400–700. The normal Latin face is preloaded; the italic face loads when used, including the preview discount tag and input hints. Both use `font-display: swap` and are served locally from `public/fonts/lora/`, so the site does not request fonts from an external provider. The files were obtained from Google Fonts; their SIL Open Font License is included alongside them.

## Mobile-first layout

Phone layouts are the default CSS. The hero follows its content height, with the title above a proportionally sized Polaroid collage. Desktop columns are added at `48rem`; the same breakpoint is used by the shared `src/components/SiteHeader.astro` header.

Hero photos provide responsive image candidates from 240 to 800 pixels. The first photo loads eagerly; the remaining photos use native lazy loading. `src/components/PolaroidScene.astro` contains the current Unsplash photos without decorative lines. After the title's one-second fade, photos slide in from beyond the right edge with a small rotational overshoot, from back to front: original lake photo, family hands photo, then the landscape photo. Each entrance takes 800 ms with 320 ms between starts; the photo sequence lasts 1.44 seconds. Its initial delay comes from the title duration passed into the component. Horizontal overflow is clipped at the page edge. Photos then sway through small angles over 13–16 second cycles. There are no bulbs or photo clips. Decorative effects stay in the photo column or below the title on mobile.

`src/components/HeroBackground.astro` crossfades two contrasting red/burgundy gradient layers over a 14-second cycle, using opacity rather than moving or stretching the background. It sits directly inside the full-width homepage wrapper, outside the padded content shell, so the gradient and grain reach every edge and continue behind the header. Its layers stay fixed to the viewport instead of growing with the page; visibility of the hero controls when the background animation pauses. Fine grain comes from the static, repeating 128-pixel `public/grain.png` tile (about 15 KB), with no per-frame noise or filter calculation. The title fades in letter by letter over one second total: each letter fades for 220 ms, with delays distributed so the last letter finishes at 1000 ms. Its three lines keep their positions, and assistive technology receives the complete heading.

There are no animation controls. `src/scripts/hero-motion.ts` pauses each effect off screen and in background tabs; reduced-motion preferences and slow-update displays use a static fallback. Without JavaScript, the background and Polaroids remain visible and static. The animation target is sustained 60 fps, using transform/opacity and no per-frame JavaScript. Actual frame rate needs profiling on target phones; build checks alone do not establish it.

Review phone widths of 320, 360, 390, and 430 pixels first, including a short viewport, landscape orientation, and enlarged text. Check for clipped text, horizontal scrolling, photo overlap, link touch targets, and keyboard focus. Then review tablet and desktop layouts.

## Ordering guide

`src/components/OrderingGuide.astro` adds the rounded cream section beneath the hero, with dark brown type and five illustrated steps: choose a size, choose a frame background, choose a quantity, add personalized text, and send photos. The semantic ordered list uses descriptive headings without decorative numbering. Phone layouts use compact illustration/text rows, stacking at narrow widths; larger screens use two or five columns.

The lightweight static SVG illustrations in `public/how-to-order/` are original diagrams and load lazily. The “Hacé tu pedido” button sits after the tutorial inside the cream box and opens the separate `/tu-pedido` page. The configurator is not part of the homepage scroll. Edit the component's `steps` array to revise the explanation.

## Order configurator

`src/pages/tu-pedido.astro` renders the order configurator with the shared header, page metadata, and a main heading. It reuses `HeroBackground` outside the padded shell for the same animated red/burgundy gradient and fine grain as the homepage. Its `observeSelector="#contenido"` prop connects the shared motion controller to the order page's main content, preserving hidden-tab pauses and reduced-motion fallbacks. The header wordmark links back to the homepage. `src/components/OrderBuilder.astro` provides native radio groups for sizes Mini/Clásica, borders Blanco/Margaritas/Corazones, and quantities 12/24/36. All choices are defined in `src/data/polaroid-options.ts`. Physical size measurements are pending; owner-supplied example prices live in `src/data/pricing.ts`.

`src/scripts/order-builder.ts` updates the preview's frame pattern and caption on user input. The displayed Polaroid stays the same size when Mini or Clásica is selected; the native radio controls retain the selected size and quantity. The preview reuses the hero's lake photograph; the original repeating SVG border patterns live in `public/borders/`. It appears directly on the cream surface, without a darker panel, selection summary, visible heading, or sample caption. Its accessible name and descriptive image alternative are retained. No additional framework or runtime dependency is needed. Phone controls use the full width, with a preview above them; wider screens place the preview alongside the form and keep it visible on sufficiently tall viewports.

The live example total appears directly below the preview photo and updates for size, border, quantity, and text changes. Quantity discounts are shown when applied. Prices use the `$18.000,00` format across the preview, breakdown, and transfer amount. Price changes are announced politely to assistive technology without repeating the same amount on every keystroke.

`src/scripts/price-odometer.ts` rolls changed digits with transform-only Web Animations, keeping the currency symbol and separators fixed. The first render is static; subsequent changes use 560 ms reels with a small stagger, with interrupted transitions settled before showing the latest value. There are no per-frame JavaScript updates. `src/styles/price-odometer.css` clips the reels and uses tabular numerals. Reduced-motion preferences, slow-update displays, unsupported animation APIs, offscreen totals, and hidden tabs use the final static value. Decorative digits are hidden from assistive technology. `tests/price-odometer.test.mjs` covers rolling, wrapping, interruptions, accessibility markup, and static fallbacks; actual device frame rates still need profiling.

Personalized text is optional, with a live counter and a 50-character limit. With JavaScript, `Intl.Segmenter` counts visible characters so accents and joined emoji remain intact; older browsers fall back to Unicode code points. Native `maxlength` provides a conservative no-JavaScript fallback. Captions are inserted as plain text. `npm test` checks the boundary, pasted text, Spanish accents, and emoji.

The “Continuar” button validates the selection and opens `/confirmacion`. `src/scripts/order-draft.ts` stores the draft in session storage for the current browser tab; if storage is unavailable, a URL fragment carries it between the order pages. Personalized text is kept out of query strings and referrer headers. Editing the order restores its options and caption. Draft parsing rejects unknown choices, malformed data, and captions longer than 50 visible characters.

## Confirmation page

`src/pages/confirmacion.astro` keeps the shared header, animated background, cream panel, and brown text. `src/scripts/order-confirmation.ts` fills the overview from the validated draft using plain text. Without a valid selection, the page offers a link to start an order and keeps the transfer/receipt content hidden. The page is marked `noindex`.

The payment section contains illustrative bank, holder, and alias values, explicitly marked as examples that must not be used for transfers. Replace these with confirmed business details before using the payment flow. The overview includes a breakdown of base price, per-photo extras, subtotal, quantity discount, and total. Its payment amount uses that same total. The receipt button opens the owner's supplied profile, `https://www.instagram.com/tuinstantecba/`, in a new tab; it does not send a message or upload a receipt automatically.

There is no upload, payment-processing, or order-submission endpoint. The confirmation page is a review and payment-instructions screen, without a claim that an order or payment has been received. `tests/order-draft.test.mjs` covers saved selections, malformed drafts, unsupported choices, and caption limits.

## Example pricing

`src/data/pricing.ts` centralizes the owner's provisional prices, calculates integer ARS totals, and formats them with the Argentine locale using `$` and two decimal places. The preview and confirmation page share this calculation; stored drafts contain choices and text rather than prices.

- Mini: ARS 1,000 per photo; Clásica: ARS 1,500 per photo.
- Margaritas or Corazones border: ARS 300 extra per photo; Blanco has no surcharge.
- Nonblank personalized text: ARS 300 extra per photo. Empty or whitespace-only text has no surcharge.
- 12 photos pay the full subtotal; 24 receive 10% off; 36 receive 20% off. Discounts apply to the entire subtotal, including extras.

For example, 24 Mini photos with a patterned border and text total ARS 34,560. A set of 36 Clásica photos with both extras totals ARS 60,480. `tests/pricing.test.mjs` checks base prices, surcharges, blank text, discount calculations, and ARS formatting. These are example prices, pending confirmation for actual orders.

## Prototype scope

Includes a responsive hero, animated photo print collage, illustrated ordering guide, interactive order configurator, confirmation page, and custom 404 page. The contact section remains removed at the owner's request; the authorized Instagram receipt link appears only in the order flow. No checkout or upload service is configured.

The hero uses the original stock lake image plus two owner-selected Unsplash images, loaded remotely and requiring an internet connection. These are illustrative photographs, not business product photography. Physical product details and final production prices are pending.

Photo sources, in back-to-front order:

- [Original stock lake photo](https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1).
- [Family hands by Ricardo Moura](https://unsplash.com/photos/grayscale-photo-of-familys-hands-Y5JVToef_sk).
- [Valley in Córdoba by Cyn T](https://unsplash.com/photos/Yu0NnL1XykI).
