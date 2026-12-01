# Portfolio review implementation — 1 December 2026

Scope: refine the current published identity-card homepage, without changing its scene order or core interaction.

## Changes

1. Gallery navigation is derived from published, populated categories. Draft or hidden work cannot make a category appear. A single collection receives a balanced layout; direct category routes retain their truthful empty states.
2. Published study images have their actual intrinsic dimensions. Rendered media explicitly preserves that ratio before loading. Study chapters use their existing sticky-header scroll margin without also applying the legacy root scroll padding.
3. ATHAR includes two unretouched detail crops of its existing, cleared card image, with bilingual captions explaining hierarchy and contact actions.
4. SKY uses captures of the current interface rendered locally with mocked status/leaderboard responses and fictional IDs. The review dialog was dismissed without confirming a save. Screenshots demonstrate UI behavior, not production activity or measured impact. The previous prototype remains in the repository but is no longer the study cover.
5. The current desktop scene has a visible navigation label; hover and keyboard focus reveal other names. Mobile avoids a permanently expanded label over page content. The cube has opaque, theme-specific face colors and readable labels. The main heading identifies the designer and role without altering the card composition. The repeated ATHAR artwork uses empty alt because its containing project control already provides the project name.

## Evidence provenance

- ATHAR original: `public/project-media/athar/public-card.jpg`; crops preserve original pixels and are explicitly described as details of the existing card.
- SKY: static assets retrieved from the published product on 1 December 2026 and run locally. Only mocked API status and empty leaderboard responses were allowed. No real authentication session, member data, write endpoint or production database was used.
- SKY entry: three fictional placement IDs and two fictional participant IDs; 8 + 6 + 5 + 3 + 3 = 25 points in the confirmation dialog.

## Verification

Regression tests cover populated-category navigation and chapter alignment with delayed images in Arabic and English at mobile and desktop widths. Additional mobile checks cover 320, 390 and 430 pixel portrait widths and 844 × 390 landscape in both themes, scene safe areas and contact-dialog dismissal/focus return. See `tests/review-fixes.spec.cjs` and the existing audit suite.

External email/WhatsApp actions are not sent by this work. A CV and LinkedIn action require the owner's actual approved destinations.

The build exposed existing Next.js advisories. The patch upgrades Next.js from 16.4.4 to 16.4.6; React and the application architecture stay unchanged.

Verification completed locally: production build and TypeScript compilation passed on Next.js 16.4.6; the five gallery-content tests, portfolio CSS checks and shared browser-script lint passed. `npm audit --audit-level=high` passes. Two moderate findings remain in the pre-existing Keystatic/minimatch dependency chain; this patch does not claim a clean all-severity audit.

Final browser audit: **43 / 43 passed**, including both-theme Arabic/English journeys from 320 to 1920 pixels, mobile safe-area and landscape checks, delayed-image chapter navigation, keyboard focus return and automated accessibility scans in the existing audit suite. SKY source `app.js` matches Git blob `223fa72336bd980cef656380a10791fd664a4c37`.
