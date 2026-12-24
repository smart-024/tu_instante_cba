# Tu Instante Córdoba

## Project purpose

Build an attractive website for Tu Instante Córdoba, a business selling photo prints in Ciudad de Córdoba, Argentina. Help visitors discover the products, understand their options, and contact the business to place an order.

## Audience and language

- Serve customers in Ciudad de Córdoba, Argentina.
- All website copy must be in natural Argentine Spanish, using voseo where appropriate. This includes navigation, headings, product descriptions, buttons, form labels and placeholders, validation and error messages, loading and empty states, confirmations, footer text, and legal content.
- Write accessibility text, image alternatives, page titles, metadata descriptions, and social sharing text in Spanish as well. Set the document language to `es-AR`.
- Translate customer-facing default text supplied by components or third-party integrations wherever configurable. Do not leave English placeholder or fallback copy in the website.
- Display prices in Argentine pesos (ARS) when confirmed prices are available.
- Use the brand name “Tu Instante Córdoba” in customer-facing content.

## Design direction

- Never use decorative arrow symbols or arrow icons on links, buttons, contact rows, or elsewhere in the website. Use clear text labels without arrow adornments.
- Use the plain text wordmark “Tu instante” with a capital T. Do not create or add a logo, monogram, or brand symbol.
- Create a warm, welcoming visual identity centered on photographs and personal memories.
- Use the established palette: vivid red `#d9212e` as the main background, warm cream `#fff6e5` for text and photo borders, pale yellow `#ffe394` for large accents and stamps, and deep burgundy `#461b23` for text on light surfaces. Reuse the CSS custom properties in `src/layouts/Layout.astro`. Use cream for small text on red; reserve yellow on red for large type and decoration.
- Never use eyebrow headings, kicker labels, or decorative section indexes anywhere on the website. This includes small uppercase, widely spaced labels above headings, dot-prefixed labels, repeated brand labels above sections, and numbered prefixes such as “01 /”. Let the main headings introduce each section directly.
- Do not add an inspiration section, filler paragraphs, decorative slogan strips, placeholder footers, or coming-soon sections. Keep missing business information in development documentation; add navigation and calls to action only when their destinations exist.
- Use high-quality product imagery, readable typography, generous spacing, and clear calls to action.
- Keep the hero headline and photo collage in separate layout areas with clear spacing. The collage should contain only photographs in Polaroid-style frames with blank lower borders; do not add visible captions, handwritten notes, stamps, or surrounding decorations. Retain descriptive image alternatives for accessibility.
- Make the layout responsive, with particular care for browsing and contacting the business from a phone.
- Keep navigation simple and make product information and contact options easy to find.
- Use accessible color contrast, semantic headings, descriptive image alternatives, and keyboard-accessible controls.
- Optimize images so the website remains fast on mobile connections.

## Core pages and sections

### Home

- Introduce the brand and its photo printing service in Córdoba.
- Include an appealing hero section with a clear action such as “Ver productos” or “Consultar”.
- Highlight featured products and link to their details.
- Explain the ordering process once the business confirms it.
- Provide a prominent path to the contact page.

### Products and product details

- Provide a browsable overview of the available photo print products.
- Give each product a dedicated page or clearly identifiable detail section.
- Include product photographs, a description, available sizes, paper or finish options, quantities, and prices where confirmed.
- Explain photo submission requirements, production times, and delivery or pickup options when provided by the business.
- Include an obvious contact or order inquiry action for each product.
- Keep product content easy to update as the catalog changes.

### Contact

- Create a dedicated contact page with the business's confirmed contact channels.
- Include WhatsApp, Instagram, email, business hours, and location or service area only when those details have been supplied.
- Make contact links work well on mobile devices.
- If a contact form is implemented, use clear labels, validation, and honest success and failure feedback. Never show a successful submission unless the message was actually accepted by the configured service.

## Content and implementation guidelines

- Do not invent prices, contact details, addresses, testimonials, product specifications, or business policies. Clearly mark missing information in development content.
- Do not imply that checkout, payments, photo uploads, or delivery integrations exist until they are implemented and configured.
- Use owned or appropriately licensed imagery; distinguish sample images from actual product photos when needed.
- Use Astro with TypeScript and custom CSS. Prefer static pages and add client-side JavaScript only where needed.
- Keep the implementation maintainable and avoid unnecessary dependencies.
- Before completing a change, check the affected layout at mobile and desktop sizes, verify navigation and contact links, and run applicable project checks when available.
- Update the README with setup and run instructions when the implementation introduces them.

## Development

- Communicate with the project owner in English; Spanish is required for website copy.
- The Astro application lives in this directory.
- Start the dev server in background mode with `npm run dev -- --background`.
- Manage it with `npm run astro -- dev stop`, `npm run astro -- dev status`, and `npm run astro -- dev logs`.
- Consult the official Astro guides before related work: [components](https://docs.astro.build/en/basics/astro-components/), [routing](https://docs.astro.build/en/guides/routing/), [styling](https://docs.astro.build/en/guides/styling/), [framework components](https://docs.astro.build/en/guides/framework-components/), [content](https://docs.astro.build/en/guides/content-collections/), and [internationalization](https://docs.astro.build/en/guides/internationalization/).
