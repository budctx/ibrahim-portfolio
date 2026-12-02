# Portfolio Studio V2 — independent design experiment (2026-12-02)
This branch deliberately keeps published routes, CMS and case studies untouched. Open /studio (English) or /studio/ar (Arabic) on the branch preview. The new page reads only published, validated CMS entries; graphic collections only appear when populated and fixture IDs are excluded.

Design direction: editorial systems thinking, real screenshots, work-first hierarchy, restrained green accent and an abstract monogram. Non-sticky navigation, natural scrolling on small screens, viewport-scale hero on larger screens, accessible focus, reduced-motion feedback, both themes, no additional runtime dependencies.

References applied as design guidance (not installed or executed as packages):
- https://github.com/pbakaus/impeccable — critique, typography, restraint, accessibility and theme parity.
- https://github.com/jakubkrehel/skills — visual hierarchy, copy, consistency.
- https://github.com/jakubkrehel/make-interfaces-feel-better — hit areas, subtle feedback, image alignment and motion restraint.
No shader or animation library added: a static CSS visual and native transitions are sufficient for this experiment.

Before promoting: review visual hierarchy in a browser at 320, 390, 768, 1440 and 1920 widths; test both languages, themes, focus and reduced motion, CMS cover images, case study links and return paths; run build/typecheck and automated accessibility checks. Existing case studies return to the approved original homepage until a full migration is explicitly approved. No change to production.
