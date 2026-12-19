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

## Portfolio correction — 2026-12-19

Branch: `portfolio-production`, based on the merged design site. The separate
`/work` portfolio and 11 collection pages are now linked from the primary
navigation and the homepage. The five Abu Auf collections contain 50 source
images. The six reference collections contain 992 additional assets.
The original PNG/JPEG/WebP delivery URLs were fetched successfully for all
1,042 eligible assets in az, img and modern. Visual inspection of the Abu Auf
and project archive contact sheets identified interior, kiosk, storefront,
brand, architecture and reference imagery. The Cairo Gate name comes from
the actual source mood board; related images are grouped visually, not
claimed as completed construction. No unidentified client names, dates or
delivery status are invented. Materials and 3D assets remain in the library.
The production homepage uses a local copy of the original Abu Auf image
`abuauf-005_pxztha.jpg`; each of the other ten collection covers is a resized CDN derivative stored locally for dependable initial rendering. Detail images retain their original CDN links.
No database, account configuration or production deployment was modified.

Portfolio QA: Node 24 typecheck and production build passed; 5/5 catalogue
tests passed, including an exact 1,042-asset membership check. Desktop
(1440px) and mobile (390px) browser smoke tests passed for all 11 routes,
filters, keyboard/lightbox navigation, incremental loading and locale
direction without uncaught JavaScript errors. In the isolated browser,
remote image requests were fulfilled using the previously downloaded real
CDN files because direct outbound browser access was unavailable. The
original CDN downloads and ten resized cover downloads were verified
separately. All eleven portfolio cover images are local site assets.

## Studio production release — 2026-12-19

Branch: `studio-production`, repository: `AlazabDev/studio`. This is the
public Studio website, independent of the Forma engineering application
in `AlazabDev/design`. No private engineering or Nextcloud service is
proxied, reconfigured or exposed.

### Release gate and configuration

Use Node 24 and npm with the committed package-lock.json. The repository
contains historical Bun lockfiles; npm is the release package manager.

```bash
npm ci
npm run check:production
```

The GitHub Actions workflow performs the same checks and uploads the
verified static artifact. Build-time configuration:
`VITE_FORMA_HUB_URL` accepts a verified HTTPS portal URL without credentials,
query or hash; if unset, the link is not displayed. The test URL is not an
assertion of a working Autodesk login or a production portal.

After confirming the target host and reverse proxy, deploy via the included
Dockerfile and Compose definition. Ensure the selected port is free before
starting anything, choose `STUDIO_PORT` if 8088 is occupied, and do not
replace an existing virtual host.

```bash
docker compose config
docker compose build studio
docker compose run --rm --no-deps studio nginx -t
docker compose up -d studio
curl --fail --silent --show-error http://127.0.0.1:8088/healthz
```

Configure the verified external TLS reverse proxy to forward only the public
Studio hostname to this loopback service. Confirm the health endpoint, a
direct `/work` URL, a direct portfolio detail, `/sitemap.xml`, and a missing
route returns HTTP 404. The original production host is unchanged.

### Technical verification

- Reproducible clean npm installation on Node 24.
- React Router 7, Vite 8, current compatible build dependencies.
- All five catalogue tests passed; TypeScript and production build passed.
- ESLint completed without errors; three pre-existing Fast Refresh warnings.
- npm audit returned zero known vulnerabilities for the installed lockfile
  at the time of the check, including development dependencies.
- 19 indexable routes and 3,180 asset URL variants have generated metadata;
  asset detail routes are noindex. This is static route metadata, not
  server-rendered page content.
- The catalogue retains 1,591 eligible assets and the portfolio retains
  all 1,042 eligible visual references. 161 GLB models can be previewed
  on demand; the remaining 3DS model retains an original download link.
- Static Nginx configuration includes CSP, content-type protection, frame
  restrictions, immutable fingerprinted asset caching, and a real 404.
- Docker/Nginx binaries were not available in the development runner;
  container execution and origin validation remain deployment gates.

The public domain returned HTTP 503 when probed from the development
environment. No server, DNS, account credentials, database or main branch
has been changed. The Alazab documentation index at /az/ was readable;
no authorized write interface was available, so this handoff serves as
the durable release record.

Browser QA passed with the production content security policy on desktop
(1440px) and mobile (390px): portfolio navigation, canonical metadata,
configured portal link, mobile home and gallery without horizontal overflow,
and an opt-in GLB preview. The GLB was the actual downloaded Cloudinary
model (18,012 bytes, Draco-compressed); Playwright fulfilled its original
CDN URL with those bytes because direct browser egress is restricted. The
locally hosted Draco WASM decoder loaded successfully, and no uncaught page
JavaScript errors were recorded in the final tested journeys. The individual
remaining models and live engineering portal were not exhaustively tested.
