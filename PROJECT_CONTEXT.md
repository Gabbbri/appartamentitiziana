# Project context

## Business

Appartamenti Tiziana is a holiday-apartment activity in Val di Sole, Trentino.
This repository contains its official public website and should be managed as
part of the accommodation business rather than as an isolated software project.

The business currently has documented context around Casa Tiziana in
Carciato/Dimaro Folgarida and another apartment associated with Arnago/Malè.
Only Casa Tiziana is currently represented by the website. The public role and
approved facts for the Arnago/Malè apartment must be confirmed before it is
added.

## Website mission

The website should:

- attract relevant tourists through technically strong, genuinely useful SEO;
- explain the accommodation, location and contact process clearly;
- build trust before a guest makes contact;
- increase direct enquiries and reduce unnecessary OTA dependence;
- support guests before and during their stay;
- provide accurate local information and personal recommendations;
- serve as a destination for seasonal and channel-specific marketing campaigns;
- support repeat visits and operational efficiency without exposing private data.

It is both a customer-acquisition product and a guest-service product.

## Positioning and voice

The central principle is clarity:

> Tutto chiaro, prima ancora di arrivare.

Visitors should not have to decode vague claims to understand the apartment,
location, facilities, practical constraints or enquiry process.

The visual and editorial character should feel young, fresh and distinctive.
Italian copy uses “tu” and sounds simple, direct and natural. Avoid corporate
language, exaggerated claims, generic hospitality copy and influencer-style
promotion.

Honesty is more valuable than inflated conversion language. Distances, services,
availability, pricing and seasonal information must be precise and verifiable.

## Audiences

Primary audiences include:

- couples, families and small groups considering a Val di Sole holiday;
- Italian, English-speaking and German-speaking visitors;
- summer guests interested in hiking, cycling, rafting and the outdoors;
- winter guests interested in skiing and other snow activities;
- travellers comparing direct contact with OTA listings;
- confirmed guests looking for practical help and local recommendations;
- previous guests who may return or recommend the apartments.

## Marketing role

The site is an active marketing asset. It should evolve through seasonal landing
pages, useful search-led content, local SEO, conversion improvements, campaign
destinations, photography and privacy-conscious measurement.

Content should answer real tourist questions and reflect what the apartments
genuinely provide. Publication volume is not a goal by itself.

Campaign planning may be informed by private occupancy and enquiry trends, but
only approved, non-sensitive summaries belong here.

## Guest-support role

The site can reduce repeated questions and improve stays by explaining arrival,
location, facilities, activities and practical choices clearly.

General recommendations may remain public. Information intended only for
confirmed guests—such as access instructions or personalized private details—
must not be published on unrestricted static pages. A future authenticated or
external guest service can be considered when there is a concrete need.

## Product evolution

The site is not limited to a static brochure, but additions should be judged by:

- strategic fit;
- usefulness to prospective or confirmed guests;
- SEO or conversion value;
- maintenance burden;
- operational reliability;
- privacy and security;
- ability to measure whether the addition helps.

Small improvements and larger additions are both valid when justified. The site
should not become a speculative property-management system or an imitation OTA.

The current Astro architecture should remain capable of linking to a future
companion application, API or external service for availability, pricing,
planning or guest utilities. No such infrastructure should be built before a
real use case and data boundary are defined.

## Seasonal evolution

The website should be reviewed and refreshed around winter and summer rather
than becoming stale after publication. Seasonal content must distinguish:

- evergreen destination information;
- annual opening dates, changes and offers;
- editorial updates;
- campaign-specific calls to action.

Time-sensitive statements should have an owner and review date.

## Relationship with private operations

The public website repository owns:

- deployable site code;
- public accommodation and destination content;
- public photography and brand presentation;
- navigation, SEO and conversion flows;
- public guest resources;
- marketing landing pages and campaign destinations.

The private operational workspace is:

`/home/gav1n/Data/ContabilityGabriele/APPARTAMENTI`

It owns reservation, occupancy, pricing, guest, financial and operational truth.
Its principal documented operational sources include the rental-management
workbook and pricing configurator.

The workspaces may cooperate through privacy-safe summaries such as occupancy by
period, enquiry volumes, direct-enquiry conversion, seasonal demand or campaign
performance. They must not be joined by copying row-level private data into the
public repository.

Access to the private workspace must follow its own instructions. Public claims
derived from it require verification and approval.
