# Project status

Last reviewed: 2026-09-04

## Current state

- Active branch: `master`, tracking `origin/master`
- Working tree at review: clean
- Latest commit: `e617bec` (2026-08-17), “Add QR landing route”
- Stack: Astro 7.2.0, npm, Node >=22.12.0
- Output: static, directory-format routes with trailing slashes
- Deployment: GitHub Pages through GitHub Actions on pushes to `master`
- Production origin: https://www.appartamentitiziana.it
- Deployment sets `PUBLIC_INDEXABLE=true`; other builds default to noindex
- Languages: Italian `/`, English `/en/`, German `/de/`
- Public accommodation: Casa Tiziana in Carciato/Dimaro Folgarida
- Direct enquiry channels: WhatsApp, phone and email
- Analytics/Search Console integration: none found
- Automated tests and audit scripts: none found

A live-production crawl was not completed during this repository-only review.
Production behavior should therefore be verified separately before relying on
the deployed state.

## Implemented routes

The sitemap groups six equivalent route families across three languages:

1. home;
2. Casa Tiziana;
3. Val di Sole/activities;
4. availability enquiry;
5. contacts;
6. guest guide.

Additional routes:

- `/scopri/`: noindex QR/short-link redirect to the homepage;
- `/404/`: noindex error page.

## Current product behavior

The site presents Casa Tiziana with multilingual copy, responsive WebP
photography, accommodation features, reviews, local activities and direct
contact calls to action.

The guest guide is a multilingual static route generated from a shared activity
dataset. Visitors can filter recommendations by season and interest. Results are
randomized in the browser.

The availability pages are not availability checkers. The Italian page inserts
selected dates into a WhatsApp message; English and German pages currently do
not transfer selected dates. No page displays live availability or pricing.

## SEO implementation

Implemented:

- titles and descriptions;
- canonical URLs;
- Italian, English and German hreflang links plus x-default;
- Open Graph and Twitter cards;
- manual XML/image sitemap;
- robots endpoint;
- global WebSite and Organization JSON-LD;
- VacationRental JSON-LD on Casa Tiziana pages.

Risks and gaps:

- sitemap route groups are maintained manually and can drift from actual routes;
- shared Open Graph image alt text remains Italian on every language;
- structured data and core facts assume only Casa Tiziana;
- no automated canonical, hreflang or structured-data validation;
- no Search Console or analytics evidence is available in the repository;
- local recommendations and external tourist links are time-sensitive;
- reviews are hardcoded and have no public source link or recorded review date.

## Content and maintenance

Core business facts and contact details are partly centralized in
`src/data/site.js`. Most page copy, translations, metadata and calls to action
are duplicated across separate language pages.

The activity guide uses shared multilingual records in
`src/data/guestGuideActivities.js`, but almost every `driveMinutes` value is
empty despite the interface supporting it.

Photography is served directly from `public/`. Casa Tiziana images generally
have manually prepared 760px and 1520px WebP variants. Activity images use one
variant. There is no source-image workflow or automated image optimization.

Ignored `.bak` files remain in the working directory and indicate development
residue, but they are not part of the tracked repository.

## Repository routing

| Concern | Current owner | Notes |
|---|---|---|
| Shared public facts and contact details | `src/data/site.js` | Casa Tiziana-only model; also owns WhatsApp URLs and VacationRental schema |
| Italian translations/content | `src/pages/*.astro`, `src/pages/appartamenti/casa-tiziana.astro` | Page-local copy |
| English translations/content | `src/pages/en/*.astro` | Duplicated page structure |
| German translations/content | `src/pages/de/*.astro` | Duplicated page structure |
| Guest-guide translations | `src/pages/[...guestGuide].astro` | Copy, filters, metadata and generated language routes |
| Guest-guide facts/recommendations | `src/data/guestGuideActivities.js` | Shared multilingual data and external links |
| Apartment photographs | `public/photos/Carciato/webp/` | 760px/1520px WebP variants |
| Activity photographs | `public/photos/attivita-*.webp` | Single-size public assets |
| Guide icons | `public/icons/guide/` | Includes its own license file |
| Shared SEO/head output | `src/layouts/BaseLayout.astro` | Canonicals, alternates, robots, social metadata and global schema |
| Page SEO metadata | Individual route frontmatter | Repeated independently in each language |
| Sitemap | `src/pages/sitemap.xml.ts` | Manual multilingual route groups |
| Robots | `src/pages/robots.txt.ts` | Controlled by `PUBLIC_INDEXABLE` |
| Navigation/language switcher | `src/components/Header.astro` | Language switch outside mobile menu; availability and contact actions visible |
| Footer contact CTA | `src/components/Footer.astro` | Shared contact facts, language-specific labels |
| Page-level CTAs | Individual page files | WhatsApp copy is duplicated |
| Styling | `src/styles/global.css` plus page-local `<style>` blocks | Guest guide and activity pages contain substantial local CSS |
| Astro/build settings | `astro.config.mjs`, `package.json`, `package-lock.json`, `tsconfig.json` | No integrations configured |
| Deployment | `.github/workflows/deploy.yml` | GitHub Pages; production indexing enabled |
| Private operational truth | `/home/gav1n/Data/ContabilityGabriele/APPARTAMENTI` | Never import private row-level data into the public repository |

## Known issues

1. Availability copy overstates the implemented capability.
2. Only Italian availability enquiries include selected dates.
3. Arrival/departure order and past dates are not validated.
4. Arnago/Malè is absent from the public product model.
5. Important apartment facts are duplicated across pages and schema.
6. Language parity depends on manual editing.
7. Sitemap maintenance is manual.
8. No automated link, accessibility, responsive or regression checks exist.
9. No privacy-safe measurement is implemented for direct-enquiry performance.
10. Some Italian apostrophes are written as straight ASCII forms such as
    `piu'`, `flessibilita'` and `gia'`.
11. Guest-guide result randomization makes screenshots and recommendation order
    nondeterministic.
12. Current local `dist/` was not regenerated or treated as authoritative during
    onboarding.

## Winter 2026 opportunity

Prepare an evergreen multilingual winter landing page supplemented by a small,
dated “winter 2026/27 updates” module or editorial item.

The evergreen page should target stable search intent and explain:

- why Casa Tiziana and Dimaro work for a winter stay;
- ski areas and non-ski winter activities;
- verified travel times or distances;
- equipment storage, parking and relevant apartment facilities;
- practical transport and weather-planning information;
- direct availability/contact calls to action.

The dated layer should contain only annual information:

- reservation-opening date;
- confirmed changes, improvements or services;
- season-specific benefits or approved offers;
- last-updated date.

This combination is preferable to a single temporary announcement: the
evergreen URL can accumulate SEO value, while dated facts can be replaced
without discarding the page. A short editorial announcement can support the
launch and link to the evergreen landing page.

Do not publish until opening dates, property facts, distances, improvements,
services, photography and calls to action have been verified. Decide whether the
page markets Casa Tiziana only or the wider apartment portfolio.

## Open decisions

- Is the Arnago/Malè apartment currently marketable, and under what public name?
- Should “Tutto chiaro, prima ancora di arrivare.” replace or complement the
  current Casa Tiziana headline?
- What is the confirmed winter 2026/27 reservation-opening date?
- Which winter improvements, services and guest benefits are approved claims?
- Should the guest guide remain wholly public, or should any future content be
  reserved for confirmed guests?
- Should “availability” be renamed to “request availability” until a real data
  source exists?
- Which privacy-conscious analytics and direct-enquiry events, if any, should be
  measured?
- Who approves Italian, English and German copy before publication?
- Are the displayed Google reviews and their attribution still approved?

## Near-term actions

1. Resolve the open property and winter facts with the owner.
2. Correct the availability promise and multilingual behavior.
3. Define the evergreen winter page brief and search intent.
4. Establish a multilingual/SEO verification script or checklist.
5. Record authoritative public apartment facts in one maintained source.
6. Validate the deployed site, sitemap, robots directives and Search Console
   ownership.
7. Define privacy-safe success measures for direct enquiries.
8. Review local recommendations and external links before winter publication.

## Candidate reusable skills

These are workflow candidates only and are not implemented:

- `audit-multilingual-tourism-site`: compare emitted IT/EN/DE routes,
  navigation, metadata, hreflang, calls to action and substantive content.
- `verify-public-apartment-facts`: reconcile proposed public facts against
  approved operational sources without exporting private data.
- `plan-seasonal-landing-page`: prepare an evidence checklist, search-intent
  brief, page outline, CTA plan and expiry/review rules.
- `review-local-recommendations`: detect stale links, seasonal mismatches,
  unsafe claims and incomplete practical details.
- `prepare-rental-seo-content`: turn real traveller questions into useful
  multilingual briefs without filler.
- `audit-direct-enquiry-funnel`: inspect CTA wording, date handoff, channel
  transitions, friction and privacy-safe measurement.
- `prepare-property-photo-set`: inventory, select, resize and validate public
  images, dimensions and multilingual alt-text requirements.
- `coordinate-website-campaigns`: connect approved seasonal campaigns to
  website destinations and privacy-safe outcome summaries.
- `maintain-marketing-calendar`: maintain planned, approved, published and
  reviewed campaign states.
- `guest-guide-seasonal-review`: verify activities, links, seasons, travel times
  and suitability before each season.

## Verification routine

1. Repository preflight:
   - inspect branch and working tree;
   - confirm Node and lockfile versions;
   - ensure no private paths, credentials or guest data entered tracked files.
2. Static validation:
   - run Astro/type checks if configured;
   - run the production build with production-like indexing variables;
   - fail on build warnings that affect emitted routes or metadata.
3. Route and link audit:
   - inventory generated HTML routes;
   - compare them with navigation and sitemap entries;
   - crawl internal links, assets and fragments;
   - report broken or redirected external recommendation links separately.
4. Multilingual parity:
   - verify every intended page has IT/EN/DE equivalents;
   - compare major sections, property facts and calls to action;
   - verify language switches point to equivalent content;
   - verify localized contact messages and date handoff.
5. SEO:
   - inspect titles, descriptions, canonicals, robots and `hreflang`;
   - validate sitemap URLs and image references;
   - parse JSON-LD and verify property facts;
   - confirm production indexing is enabled only in deployment;
   - check social images and localized alternative text.
6. Accessibility:
   - run an automated WCAG audit on key routes;
   - test keyboard navigation, skip link, menu and guide filters;
   - inspect focus visibility, landmark structure and heading order;
   - verify form labels, validation and live-region behavior;
   - check contrast and reduced-motion behavior.
7. Responsive and visual checks:
   - capture representative mobile, tablet and desktop screenshots;
   - check header actions, menus, galleries, CTAs and long translations;
   - compare stable baseline screenshots;
   - disable or seed guest-guide randomization during regression checks.
8. Product-flow checks:
   - test WhatsApp, telephone, email and Maps URLs;
   - verify selected dates and validation in every language;
   - ensure wording matches the actual capability;
   - check the noindex QR route and 404 page.
9. Post-deployment:
   - crawl the production origin;
   - verify live robots, sitemap, canonicals and HTTP status codes;
   - inspect the GitHub Pages deployment result;
   - review Search Console and approved analytics where available.

## Briefing-versus-repository assessment

### Confirmed conflict

- The availability pages imply an actual availability/price check, but provide
  only a WhatsApp enquiry.
- Italian passes selected dates into WhatsApp; English and German do not.
- The established phrase is not used exactly. The current apartment headline is
  “Sai cosa trovi, ancora prima di arrivare.”
- The product name is plural, but the site's data model, routes, schema, images
  and calls to action represent only Casa Tiziana.
- The intended accommodation portfolio includes an Arnago/Malè context, but no
  such property exists in the public implementation.
- Useful distances are an intention, but the current site contains mostly
  general proximity language; the guide's supported `driveMinutes` field is
  almost entirely empty.
- No analytics or search-performance integration currently supports the stated
  active marketing role.

### Likely stale documentation

- The README calls Appartamenti Tiziana “a vacation rental property,” singular.
  This is too narrow for the stated wider business context.
- The README's “Active and maintained” status does not record current seasonal
  priorities, known limitations or open product decisions.
- Existing documentation describes implemented SEO features but not their
  manual maintenance risks or the deployment-only indexing switch.
- The repository's `.bak` artifacts appear to reflect completed August
  guest-guide work and should not be treated as current source ownership.

### Decision requiring owner input

- Whether and when Arnago/Malè should be publicly marketed.
- Its approved public name, facts, capacity, services, photography and contact
  path.
- Whether the established phrase becomes the main brand line or supports the
  existing apartment-specific headline.
- The exact winter reservation-opening date.
- Approved winter 2026/27 improvements, services, benefits and offers.
- Whether to rename the current availability flow or later connect it to a real
  availability service.
- The desired boundary between public recommendations and confirmed-guest
  information.
- Analytics and Search Console ownership, consent requirements and measurement
  goals.
- Whether hardcoded Google reviews should receive source links, review dates or
  another verification process.
