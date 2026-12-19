# ALAZAB Design

Architecture and interior design website for `design.alazab.com`.

## Development

Use Node.js 24 and the committed npm lockfile.

```bash
npm ci
npm run dev
npm test
npm run typecheck
npm run lint
npm run build
npm run preview
```

The production output is `dist/`. The catalogue is generated from the original
Cloudinary inventory before development, type checking and production builds.
Do not edit the ignored generated catalogue directly.

## Content and assets

- `src/assets/designs/`: supplied design reference thumbnails.
- `src/assets/cloudinary/`: original Cloudinary inventory JSON files.
- `src/assets/team/`: documented team names, roles and actual photographs.
- `src/design/site.ts`: site identity, contact and service definitions.
- `src/design/locale.tsx`: Arabic/English language preference and direction.
- `scripts/generate-catalog.mjs`: validated, deduplicated compact catalogue.

The public site presents reference collections, not invented client case
studies. Records marked inactive or listed-only, zero-byte assets, unsupported
formats and unexpected delivery hosts are excluded. A signed-in or database
connection is not needed to browse the public site.

## Enquiries

The enquiry form opens a populated email draft addressed to the company's
contact mailbox. It does not claim a message was sent or store personal data.
Visitors can copy the draft if their email client does not open.

The existing Supabase integration is preserved without schema, permission,
credential or project changes. Connecting an automated enquiry service requires
verification of the intended Supabase project and a separate submission design.

## Production

See [production handoff](docs/production-handoff.md) for the deployment
checklist. Serve the `dist/` directory with SPA route fallback and TLS on
`design.alazab.com`. The app's metadata, sitemap and robots file use that domain.

## Selected work

`/work` is the project-oriented portfolio, separate from `/gallery` (asset
library). Each collection has a permanent detail route, original photography
or design-study images, accessible full-screen viewing, and a linked enquiry.
`src/design/portfolio.generated.json` is the curated manifest: it groups all
1,042 eligible visual assets from the modern, az and img inventories. The
Abu Auf portfolio includes 50 assets across five collections. The other six
collections are identified as reference material, not proven completed work.
The catalogue test checks exact membership against the original inventories.
