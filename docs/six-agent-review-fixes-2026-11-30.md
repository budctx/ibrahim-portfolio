# Six-agent review fixes — concept only

Baseline b13d45393968c60739b5c48cf87ae2b64f33b309.

- UX-01: render approved CMS gallery assets beside their mapped process/decision sections. BU'D3 and IAU1, both languages, original paths/alt/captions. Figure images contain full aspect ratio; no invented evidence.
- AX-01: main landmark now wraps the complete scene scroller, while Hero is a section. Gallery main includes intro, metadata and grid. Main landmark survives scene inert changes; no duplicate/nested main. No need to change heading hierarchy or scene layout.
- PERF investigation: previous Lighthouse mobile raw network trace shows document4.58s, imported Google stylesheet4.76–11.78s, fonts11.84–15.59s; observed first content11.86s. These are proxy/shared-host observations, distinct from simulated LCP3.1s. Removed main CSS @import font discovery chain and moved same font stylesheet to HTML with Google preconnects. Does not prove the external delay fixed; repeated controlled measurements remain required. Approved motion untouched.

Validation: new AR/EN tests assert one accessible top-level main for all five scenes and gallery, axe landmark/region rules, exact CMS image alt/path/count, real decoding and390px bounds. Existing viewport and interaction regression rerun. Browser emulation only; no physical Safari or listening screen reader claim. No production route mutation, deploy or merge.
