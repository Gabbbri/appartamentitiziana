# Appartamenti Tiziana workspace instructions

## Purpose

This repository is the public product, marketing and guest-support layer of the
Appartamenti Tiziana holiday-apartment business. Treat SEO, content, conversion,
guest preparation and seasonal communication as product work, not as secondary
concerns around an Astro codebase.

The positioning principle is clarity: “Tutto chiaro, prima ancora di arrivare.”
Write naturally and directly, using “tu” in Italian. Avoid vague promises,
corporate language, exaggeration and generic SEO filler.

## Product boundaries

- Keep the site fast, accessible, mobile-first, multilingual and easy to update.
- Prefer useful, maintainable additions with measurable business or guest value.
- Do not turn the site into a speculative PMS or homemade OTA.
- Preserve the option to link a future companion application, API or service,
  without building speculative infrastructure.
- Verify apartment facts, distances, services, availability, prices, seasonal
  dates and offer terms before publishing them.
- Keep Italian, English and German routes meaningfully aligned. Do not publish a
  localized page with materially incomplete or unreviewed content.

## Public and private data

This repository owns public website code, public content, SEO, photography and
marketing experience.

Private apartment operations live in:
`/home/gav1n/Data/ContabilityGabriele/APPARTAMENTI`

That private workspace is authoritative for reservations, occupancy, pricing,
financial and operational facts. Follow its own `AGENTS.md` before accessing it.

- Never copy guest data, reservation details, financial records, credentials,
  access information or internal pricing calculations into this repository.
- Never hardcode private filesystem paths in deployable code.
- For marketing analysis, use only approved aggregated or derived metrics.
- Do not expose prices, availability or operational conclusions without checking
  the applicable private source and obtaining approval where required.

## Implementation

- Inspect Git status and relevant owners before editing.
- Preserve unrelated and uncommitted work.
- Use the existing npm lockfile; do not add dependencies without first
  establishing that the existing stack cannot meet the need.
- Preserve static generation, canonical URL conventions and trailing slashes
  unless an approved architectural change requires otherwise.
- Update all affected language routes, navigation, metadata, structured data,
  sitemap entries and calls to action together.
- Keep reusable business facts centralized. Flag duplicated facts that can drift.
- Optimize public images and provide accurate dimensions and useful alt text.
- Treat external tourist links and seasonal claims as time-sensitive.

## Verification

For relevant changes, run the production build and check internal links, emitted
routes, language alternates, canonical URLs, sitemap/robots output, structured
data, accessibility, responsive layouts and key-page screenshots.

Do not claim a change is complete when the corresponding languages or SEO
surfaces have not been checked. Publishing, pushing and deployment require
explicit authorization.
