# ALAZAB Design — Production Handoff

Target: https://design.alazab.com  
Development branch: `design-production`

## Scope

- ALAZAB brand and real team photography replace the template's demo content.
- Arabic (RTL) and English (LTR) interfaces.
- Searchable, paginated design, project archive, retail, materials and 3D
  collections, with individual reference pages.
- Email-draft enquiry workflow, with service selection, reference context and
  copy fallback; no false transmission confirmation.
- Source inventories and the existing Supabase integration are left intact.
- Canonical metadata, sitemap, robots directives and SPA redirects.

## Deploy

1. Review the `design-production` branch before merging or deploying.
2. Build on Node 24 using the committed `package-lock.json`:
   ```bash
   npm ci
   npm test
   npm run typecheck
   npm run build
   ```
3. Publish only `dist/` to the verified document root for
   `design.alazab.com`. Configure DNS and TLS for the intended host if required.
4. SPA hosting must serve `index.html` for application routes, while missing
   fingerprinted assets should return 404. For Nginx, inside the verified
   virtual host:
   ```nginx
   location /assets/ {
       try_files $uri =404;
       expires 1y;
       add_header Cache-Control "public, immutable";
   }

   location / {
       try_files $uri $uri/ /index.html;
   }
   ```
5. Verify the production URL, direct navigation to a gallery/detail route,
   team images, language switch, contact email, TLS and asset delivery.

## Verification and limitations

The five supplied Cloudinary inventories contain 1,591 eligible assets after
validation and removal of zero-byte/listed-only records. Images use their
inventory URLs, optionally resized through Cloudinary.

The website does not expose administrative database credentials or add a
public database write policy. The Supabase project referenced by the source
was not verified as the available connected project, so the enquiry flow uses
email drafts rather than unverified database writes.

No production server, DNS, database, or existing account connection is modified.

## Local QA — 2026-12-19

- Clean dependency installation with the synchronized lockfile.
- Catalogue tests: 4/4 passed; 1,591 eligible assets across five collections.
- TypeScript and Vite production build passed.
- Browser smoke tests at 1440px desktop and 390px mobile:
  language direction and switching, navigation, image gallery, search,
  pagination, reference details, mail draft, 3D library, real team and 404.
- No uncaught browser JavaScript errors during these tested journeys.
- Actual CDN delivery for every remote asset and actual email transmission
  are not asserted by this local test.

Concurrent main-branch asset-library work was reconciled into this branch.
The /library legacy route redirects to the corresponding gallery collection;
material subcollections support filtering and image detail pages support zoom.
