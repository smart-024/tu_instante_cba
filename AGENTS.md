# Tu Instante Córdoba

## Project purpose

Build an attractive website for Tu Instante Córdoba, a business selling photo prints in Ciudad de Córdoba, Argentina. Help visitors discover the products and understand their options.

## Audience and language

- Serve customers in Ciudad de Córdoba, Argentina.
- All website copy must be in natural Argentine Spanish, using voseo where appropriate. This includes navigation, headings, product descriptions, buttons, form labels and placeholders, validation and error messages, loading and empty states, confirmations, footer text, and legal content.
- Write accessibility text, image alternatives, page titles, metadata descriptions, and social sharing text in Spanish as well. Set the document language to `es-AR`.
- Translate customer-facing default text supplied by components or third-party integrations wherever configurable. Do not leave English placeholder or fallback copy in the website.
- Display prices in Argentine pesos (ARS) when confirmed prices are available.
- Use the brand name “Tu Instante Córdoba” in customer-facing content.

## Design direction

- Never use decorative arrow symbols or arrow adornments on links, buttons, contact rows, or elsewhere in the website. The ordering-guide carousel uses functional chevrons on its side controls, with Spanish accessible names and no visible button labels.
- Use the plain text wordmark “Tu instante” with a capital T. Do not create or add a logo, monogram, or brand symbol.
- Create a warm, welcoming visual identity centered on photographs and personal memories.
- Use the established palette: vivid red `#d9212e` as the main background, warm cream `#fff6e5` for text and photo borders, pale yellow `#ffe394` for large accents and stamps, and deep burgundy `#461b23` for text on light surfaces. Reuse the CSS custom properties in `src/layouts/Layout.astro`. Use cream for small text on red; reserve yellow on red for large type and decoration.
- Never use eyebrow headings, kicker labels, or decorative section indexes anywhere on the website. This includes small uppercase, widely spaced labels above headings, dot-prefixed labels, repeated brand labels above sections, and numbered prefixes such as “01 /”. Let the main headings introduce each section directly.
- Do not add an inspiration section, filler paragraphs, decorative slogan strips, placeholder footers, or coming-soon sections. Keep missing business information in development documentation; add navigation and calls to action only when their destinations exist.
- Use high-quality product imagery, readable typography, generous spacing, and clear calls to action.
- Use Lora for body text, form options, and buttons through `--font-body` in `Layout.astro`. Serve its normal and italic variable WOFF2 files locally from `public/fonts/lora/`, retain the included SIL Open Font License, preload only the normal face, and use `font-display: swap`. Keep the established Georgia headline styles. Render the preview discount tag in italic.
- Keep the hero headline and photo collage in separate layout areas with clear spacing. Use photographs in Polaroid-style frames with blank lower borders; do not add visible captions, handwritten notes, or stamps. Do not add lightbulbs, fairy lights, or photo clips. Do not add decorative dotted or dashed lines. Start the bold side entrance after the title's one-second fade, proceeding from the back of the stack to the front: back photo (original lake stock image), middle/left photo (family hands), then front photo (landscape). Use 800 ms entrances with 320 ms between starts. Keep idle swaying gentle, and clip horizontal overflow at the page edge so the entrance does not create sideways scrolling or obscure the title. Retain descriptive image alternatives for accessibility.
- Use a clearly visible red/burgundy gradient with fine, static grain across the full homepage, including behind the header and out to every viewport edge. Place it outside the padded content shell and do not mask or fade its edges. Keep the background fixed to the viewport so adding sections does not enlarge its composited layers; observe the hero to pause its ambient animation off screen. Crossfade fixed gradient layers through opacity on a noticeable, moderate cycle; never stretch or transform the background. Fade the title in letter by letter, from the first letter to the last, over one second total using opacity only. Preserve its line arrangement and provide the complete heading as its accessible name.
- Reuse the same animated gradient and grain on `/tu-pedido`, `/confirmacion`, and the 404 page, outside their content shells, using `HeroBackground` with `observeSelector="#contenido"` and the shared motion controller. Style the 404 message in a rounded cream panel with dark brown text, a large red error code, and the shared return-button interaction. Keep the Polaroid preview free of the visible “Así se verían” and “Foto de ejemplo” labels; retain its accessible Spanish name and descriptive image alternative.
- Place the five-step ordering explanation below the hero in a rounded cream box with dark brown text. Explain choosing a size, choosing the frame background, choosing the quantity, adding personalized text, and sending photos, in that order. Present one step at a time in a manual carousel with icon-only side controls, phone swipes, keyboard navigation, and an accessible current-step announcement. Keep a readable ordered-list fallback without JavaScript and avoid autoplay. Use descriptive headings and illustrations, without decorative step numbers. The guide may illustrate patterned frames and personalized text; keep the hero photo borders blank. Keep a “Hacé tu pedido” button visible below the carousel, inside the cream box, linking to the separate `/tu-pedido` page. Keep the configurator off the homepage scroll.
- Render the order configurator on `src/pages/tu-pedido.astro`, with the shared header and its own page title and main heading. It offers sizes “Mini” and “Clásica”, borders “Blanco”, “Margaritas”, and “Corazones”, and quantities 12, 24, and 36. Personalized text is optional and limited to 50 visible characters. Keep options centralized in `src/data/polaroid-options.ts` and use accessible native radio groups. Show only the Polaroid preview, without a darker surrounding panel or a summary of selected options. Update its border and caption on changes; keep its displayed size the same for Mini and Clásica. Do not invent size measurements or prices. The configurator prepares a selection; photo submission, payment, and order processing require an actual configured destination before adding send/checkout actions.
- The configurator's “Continuar” button opens `/confirmacion` with the actual selection. Preserve the draft within the browser tab and restore it when editing; validate restored options and the 50-character caption limit. The confirmation page shows the size, border, quantity, and optional caption, example transfer details clearly marked as non-payable, and an “Enviar comprobante por Instagram” link to `https://www.instagram.com/tuinstantecba/`. Do not imply that an order was submitted or payment verified. Show an empty state instead of a fabricated order when no valid selection exists. The receipt link is explicitly authorized as part of the ordering flow.
- Owner-supplied example pricing lives in `src/data/pricing.ts`: Mini ARS 1,000 per photo; Clásica ARS 1,500; a non-white border adds ARS 300 per photo; nonblank personalized text adds ARS 300 per photo. Charge 100% for 12 photos, 90% for 24, and 80% for 36, applying the quantity discount after all extras. Show the live total directly under the Polaroid preview, without adding a surrounding panel or selected-options summary. Use the same calculation for the confirmation breakdown and payment amount. Format prices with `$`, Argentine thousands/decimal separators, and two decimal places, such as `$18.000,00`; keep ARS as the underlying currency without displaying the code. Keep these prices labeled as examples until confirmed for real orders. Recalculate prices from validated options rather than storing totals in the draft.
- Animate changes to the preview total with the lightweight digit odometer in `src/scripts/price-odometer.ts`. Keep the first render static and separators fixed; animate only digit-track transforms, with tabular numerals and bounded reels. Replace interrupted transitions with the latest value. Honor reduced-motion and slow-update displays, settle offscreen or hidden-tab animations, and keep a static fallback when Web Animations is unavailable. Expose only the final formatted amount to assistive technology; do not use per-frame JavaScript text updates.
- Do not add pause/resume buttons or photo hover-lift effects. Honor reduced-motion preferences, use a static fallback on slow-update displays, and automatically pause ambient motion off screen and in hidden tabs.
- Apply the shared 0.97-to-1 scale interaction to every button, button-styled link, and order-option card. Use a 160 ms transform transition on hover, keyboard focus, and press, with no layout shift. Keep disabled controls static and honor reduced-motion and slow-update preferences. Native buttons are covered by `Layout.astro`; mark button-styled links and option labels with `data-button-motion`.
- Animation performance requirement: target sustained 60 fps on supported phones and desktop, and treat drops below that target as an issue to investigate. Prefer compositor animations of transform and opacity. Use a small pre-rendered grain tile; do not generate noise per frame or animate gradients, filters, shadows, dash offsets, or layout properties. Profile on target devices before claiming the frame-rate target is met; simplify or disable optional effects if profiling shows dropped frames.
- Mobile is the primary audience and design target. Design and review phone layouts first, then adapt them for tablets and desktop.
- Write mobile styles as the default CSS and add larger-screen layouts with `min-width` media queries. Let content determine mobile section heights; avoid forcing a desktop-sized hero onto phones.
- Preserve the approved headline line arrangement, equal line font sizes, and upright yellow final line. Scale the type and Polaroids to the available width without clipping or overlapping the text.
- Prioritize readable text, comfortably spaced touch targets, responsive image delivery, and restrained animation on mobile. Review narrow and wide phone screens, short viewports, and enlarged text before desktop polish.
- Keep navigation simple and make product information easy to find.
- Use accessible color contrast, semantic headings, descriptive image alternatives, and keyboard-accessible controls.
- Optimize images so the website remains fast on mobile connections.

## Core pages and sections

### Home

- Introduce the brand and its photo printing service in Córdoba.
- Include an appealing hero section with a clear action such as “Ver productos” or “Consultar”.
- Highlight featured products and link to their details.
- Explain the five-step Polaroid ordering process below the hero; keep size names and illustrations easy to revise as product details are confirmed.

### Products and product details

- Provide a browsable overview of the available photo print products.
- Give each product a dedicated page or clearly identifiable detail section.
- Include product photographs, a description, available sizes, paper or finish options, quantities, and prices where confirmed.
- Explain photo submission requirements, production times, and delivery or pickup options when provided by the business.
- Add ordering actions only when an actual ordering destination has been provided.
- Keep product content easy to update as the catalog changes.

### Contact

- The owner removed the contact section and does not plan to use it. Do not add a contact section, contact page, contact form, or example contact links unless explicitly requested again.

## Content and implementation guidelines

- Do not invent prices, contact details, addresses, testimonials, product specifications, or business policies. Clearly mark missing information in development content.
- Do not imply that checkout, payments, photo uploads, or delivery integrations exist until they are implemented and configured.
- Use owned or appropriately licensed imagery; distinguish sample images from actual product photos when needed.
- Use Astro with TypeScript and custom CSS. Prefer static pages and add client-side JavaScript only where needed.
- Keep the implementation maintainable and avoid unnecessary dependencies.
- Before completing a change, check the affected layout at mobile and desktop sizes, verify navigation links, and run applicable project checks when available.
- Update the README with setup and run instructions when the implementation introduces them.

## Development

- Communicate with the project owner in English; Spanish is required for website copy.
- The Astro application lives in this directory.
- Do not start the development server unless explicitly requested by the owner. Builds can be run without starting it.
- Start the dev server in background mode with `npm run dev -- --background`.
- Manage it with `npm run astro -- dev stop`, `npm run astro -- dev status`, and `npm run astro -- dev logs`.
- Consult the official Astro guides before related work: [components](https://docs.astro.build/en/basics/astro-components/), [routing](https://docs.astro.build/en/guides/routing/), [styling](https://docs.astro.build/en/guides/styling/), [framework components](https://docs.astro.build/en/guides/framework-components/), [content](https://docs.astro.build/en/guides/content-collections/), and [internationalization](https://docs.astro.build/en/guides/internationalization/).
