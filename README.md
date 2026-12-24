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
npm run preview
```

The build generates static files in `dist/`. Edit `src/pages/index.astro` for homepage content and `src/layouts/Layout.astro` for metadata and global styles.

## Prototype scope

Includes a responsive hero, animated photo print collage, and contact section. The contact component is in `src/components/Contact.astro`. At the owner's request, it uses example WhatsApp and Instagram links on the reserved `example.com` domain and `hola@example.com` for email. Replace all three example destinations with confirmed business contacts before launch. No checkout, uploads, or contact submission service is configured.

Landscape photos are sample images loaded from Unsplash, not business product photography. They require an internet connection. Replace them with approved local photos before launch. Product details, prices, and contact channels are pending.
