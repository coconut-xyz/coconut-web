# Coconut Design System

**Source of truth for the public site rebuild (coc0nut.com).**

The live corporate site follows the Shella fashion-store aesthetic used on [shop.coc0nut.com](https://shop.coc0nut.com): white canvas, charcoal `#141414` ink, muted `#858585` secondary text, hairline `#e5e5e5` dividers, uppercase tracked labels, and sharp 0px corners. Where this document’s earlier American Apparel / glass notes conflict with that Shella system, Shella wins.

---

## 1. Typography

**Primary typeface:** Helvetica / Helvetica Neue (or closest high-quality web stack).

```css
font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
```

| Role | Weight | Tracking | Case | Notes |
|------|--------|----------|------|-------|
| Display / Hero | Black or Bold (800–900 / 700) | Tight (−0.02 to −0.04em) | Often all-caps or strong mixed | American Apparel energy. Large, confident, minimal decoration. |
| Section titles | Bold | Slightly tight | Mixed or all-caps | Hierarchy through weight, not color. |
| Body | Regular / Light | Normal | Sentence case | Clean, readable, restrained. |
| Labels / UI | Medium or Bold | Slightly tight | All-caps preferred for short labels | Nav, buttons, metadata. |
| Data / small | Regular | Normal | Mixed | Secondary info only. |

### Rules
- Helvetica only. No secondary display faces.
- Hierarchy comes from **weight + pure black/white contrast**.
- Avoid ultra-light weights at small sizes (accessibility).
- All-caps is a deliberate tool, not the default everywhere.
- Letter-spacing tightens as size increases (classic AA treatment).

### Suggested scale (desktop)
- Display: clamp(3.5rem, 12vw, 9rem) — Black/Bold, tight tracking
- H1: 2.5–3.5rem Bold
- H2: 1.75–2.25rem Bold
- H3: 1.25–1.5rem Bold
- Body: 1rem / 1.125rem Regular, line-height ~1.5–1.6
- Small / label: 0.75–0.875rem Medium/Bold, often uppercase + tracking

---

## 2. Color & material

| Token | Value | Use |
|-------|-------|-----|
| `--black` | `#000000` | Primary text, dark surfaces |
| `--white` | `#FFFFFF` | Primary backgrounds, reverse text |
| `--gray-100` … `--gray-900` | Soft grays | Hierarchy, borders, glass tints only |
| Accent | **None** | No brand color |

### Glass morphism (controlled)
- Frosted panels for: nav overlays, membership cards, floating status, modals, select product cards.
- Subtle border + `backdrop-filter: blur(...)`.
- Never applied to everything. Prefer solid black/white first; glass is elevation, not default surface.

---

## 3. Layout principles (Crate & Barrel DNA)

- Generous breathing room and vertical rhythm.
- Full-bleed or wide **lifestyle photography** as primary storytelling.
- Editorial product presentation over dense grids.
- Slim, collapsing navigation.
- Clear sectioning with strong typographic headlines.
- Product and service pages feel shoppable but uncluttered — museum-like spotlighting of key items.
- `/pay`-style focused layouts as a **pattern** for high-consideration pages (Pay, Wireless, membership, key services), **not** the default for the whole site.

---

## 4. Shop (explicit exception)

Reject the previous Lovable Shopify interpretation entirely.

Rebuild as a **Crate & Barrel–style editorial experience**:
- Lifestyle photography first
- Mixed-scale product presentation (not uniform grids)
- Breathing room around products
- Strong typographic hierarchy + short, confident copy
- Clean filters and detail pages that feel premium

Shopify remains the backend (inventory, checkout, orders). Front-end storefront is custom and follows this system.

---

## 5. Content approach

- Keep and refine existing copy and scaffolding where strong (company story, product/service descriptions, membership language, department structure).
- Rewrite or cut anything that feels generic AI / Lovable.
- Tone: confident, direct, slightly elevated — American Apparel clarity + Crate & Barrel lifestyle warmth.

---

## 6. What we are not doing

- Bloomberg Terminal multi-panel density or amber text
- Generic AI SaaS card grids
- Color accents
- Decorative typefaces
- Crowded product grids for the shop

---

## Implementation notes

- Tokens live in `app/globals.css` and (optionally) Tailwind config.
- Components: `GlassPanel`, typography primitives, slim nav.
- Prefer system Helvetica stack for performance; load a licensed web font only if needed for exact Black weight.
