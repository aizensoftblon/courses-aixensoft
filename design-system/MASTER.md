# Design System Master: Enterprise SaaS & B2B Software Marketplace

> **Global Source of Truth (Single Source of Truth)**  
> **Orientation:** Enterprise B2B SaaS Platform & High-Conversion Digital Software Marketplace  
> **Visual Direction:** Modern, Dark/Professional OLED-Slate, High-Density, Clean, Fast, High-Conversion  
> **Target Framework:** Modern Web (Next.js / React / Tailwind CSS / Radix UI / shadcn-compatible tokens)

---

## 1. Executive Vision & Brand Identity

### 1.1 Philosophy & Product Positioning
- **Target Audience:** Enterprise buyers, CTOs, IT managers, procurement teams, developers, and platform administrators.
- **Visual Personality:** Authoritative, high-performance, precision-engineered, minimal distraction, ultra-fast latency perception.
- **Conversion Core Principles:**
  - **Information Density without Clutter:** High-throughput data tables, modular bento grids, sticky actionable bars.
  - **Frictionless Purchasing & Onboarding:** Clear tier comparisons, immediate transparent pricing/licensing calculators, high-contrast primary CTA pathways.
  - **Trust & Assurance:** Prominent security badges (SOC2, ISO, HIPAA), SLA badges, verified vendor tiers, instant sandbox/demo toggles.
  - **Zero Bloat & Performance-First:** No heavy raster graphics or decorative 3D assets. Pure CSS geometry, subtle SVG stroke icons, instant state responsiveness (<100ms visual response).

---

## 2. Foundational Color Tokens

The color system is calibrated for deep professional dark mode by default (`color-scheme: dark`), using deep slate/neutral surfaces that eliminate eye strain while ensuring **WCAG 2.1 AA/AAA compliance (≥ 4.5:1 text, ≥ 3:1 controls)**.

### 2.1 Color Palette Table

| Token Variable | Role / Surface | Hex Value | Contrast & Usage Rules |
|---|---|---|---|
| `--color-bg-base` | Root Viewport / Background | `#090D16` | Ultra-deep dark blue/slate; baseline canvas |
| `--color-bg-subtle` | Alternate Sections / Wells | `#0D1322` | Distinguishes secondary content lanes |
| `--color-surface-card` | Surface Cards / Elev 1 | `#131B2E` | Container for software cards, bento modules |
| `--color-surface-hover` | Hover Surface / Elev 2 | `#1A243D` | Interactive card and row hover states |
| `--color-surface-popover`| Popovers, Modals, Menus | `#162035` | High-priority elevated overlay plane |
| `--color-border-subtle` | Dividers / Inactive Borders | `#1E293B` | Structural separation (1px clean lines) |
| `--color-border-active` | Highlight / Focused Border | `#334155` | Focused cards, hovered inputs |
| `--color-border-accent` | Accent Boundary / Ring | `#38BDF8` | Focus ring (`2px solid`) for accessibility |
| `--color-text-primary` | Headings, Primary Labels | `#F8FAFC` | 15.8:1 contrast on `--color-bg-base` |
| `--color-text-secondary`| Body Text, Subtitles | `#94A3B8` | 7.2:1 contrast; descriptive typography |
| `--color-text-muted` | Captions, Metadata, Notes | `#64748B` | 4.6:1 contrast minimum for normal text |
| `--color-primary` | Brand Action / Enterprise Blue| `#2563EB` | Core primary actions, active tabs |
| `--color-primary-hover` | Primary Action Hover | `#1D4ED8` | 150ms smooth transition |
| `--color-on-primary` | Primary Text / Icon On Blue | `#FFFFFF` | Clear contrast (5.2:1) |
| `--color-accent-cta` | High-Conversion CTA / Urgency | `#EA580C` | High-impact conversion button (Purchase/Checkout) |
| `--color-accent-hover` | CTA Button Hover | `#C2410C` | Direct contrast against dark canvas |
| `--color-on-accent` | Text on Conversion CTA | `#FFFFFF` | Bold text on accent button (4.8:1) |
| `--color-badge-verified`| Verified Software / Security | `#10B981` | Emerald badge for compliance & guarantees |
| `--color-status-warning`| License Expiry / Alert | `#F59E0B` | Warning statuses & pending actions |
| `--color-status-danger` | Destructive / Error State | `#EF4444` | Deletion, failed checkout, critical errors |

### 2.2 Semantic CSS Variables Setup

```css
:root {
  color-scheme: dark;

  /* Surfaces & Canvas */
  --bg-base: #090D16;
  --bg-subtle: #0D1322;
  --surface-card: #131B2E;
  --surface-hover: #1A243D;
  --surface-popover: #162035;

  /* Borders & Dividers */
  --border-subtle: #1E293B;
  --border-active: #334155;
  --border-accent: #38BDF8;

  /* Typography */
  --text-primary: #F8FAFC;
  --text-secondary: #94A3B8;
  --text-muted: #64748B;

  /* Interactive & Conversion */
  --primary: #2563EB;
  --primary-hover: #1D4ED8;
  --primary-foreground: #FFFFFF;

  --accent-cta: #EA580C;
  --accent-cta-hover: #C2410C;
  --accent-cta-foreground: #FFFFFF;

  /* Validation & Badges */
  --badge-emerald: #10B981;
  --badge-emerald-bg: rgba(16, 185, 129, 0.12);
  --warning: #F59E0B;
  --destructive: #EF4444;
  --ring: #38BDF8;
}
```

---

## 3. Typography & Rhythm

### 3.1 Typeface Selection
- **Primary Typeface:** `Plus Jakarta Sans`, system-ui, -apple-system, sans-serif.
  - *Rationale:* Engineered for modern enterprise SaaS, exceptional glyph legibility at small sizes (11-13px), robust numbers and currency rendering, clean letter spacing.
- **Monospace Typeface:** `JetBrains Mono`, `Fira Code`, monospace.
  - *Rationale:* API keys, SDK snippets, version hashes, telemetry metrics, and license tokens.

```css
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');

:root {
  --font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}
```

### 3.2 Type Scale & Hierarchy

| Token | Size (rem / px) | Line Height | Weight | Tracking | Primary Usage |
|---|---|---|---|---|---|
| `--text-display` | `2.5rem` / `40px` | `1.15` | 800 (ExtraBold) | `-0.03em` | Hero Value Proposition |
| `--text-h1` | `2.0rem` / `32px` | `1.2` | 700 (Bold) | `-0.025em`| Category Headers, Marketplace Heroes |
| `--text-h2` | `1.5rem` / `24px` | `1.25` | 700 (Bold) | `-0.02em` | Feature Headers, Pricing Tier Title |
| `--text-h3` | `1.25rem` / `20px` | `1.3` | 600 (SemiBold) | `-0.015em`| Software Product Title, Module Names |
| `--text-body` | `0.9375rem` / `15px`| `1.5` | 400 (Regular) | `0` | Standard Descriptions, Technical Specs |
| `--text-body-sm` | `0.8125rem` / `13px`| `1.4` | 500 (Medium) | `+0.005em`| Data Tables, Metadata, Specs Lists |
| `--text-caption` | `0.6875rem` / `11px`| `1.3` | 600 (SemiBold) | `+0.04em` | Category Tags, SLA Badges, Status Pills |

---

## 4. Spacing, Elevation & Layout Grid

### 4.1 4/8-Point Density Matrix
Tailored for an **enterprise high-density dashboard and software catalog**, minimizing scroll-exhaustion while preserving optical breathing room.

| Variable | Value (px / rem) | Use Case |
|---|---|---|
| `--space-1` | `4px` / `0.25rem` | Micro-gaps (badge icons, chip padding) |
| `--space-2` | `8px` / `0.5rem` | Component inner spacing, icon-label gaps |
| `--space-3` | `12px` / `0.75rem` | Compact list item padding, dense table cells |
| `--space-4` | `16px` / `1.0rem` | Default input padding, card standard gap |
| `--space-6` | `24px` / `1.5rem` | Card internal padding, bento grid gutters |
| `--space-8` | `32px` / `2.0rem` | Section block separation |
| `--space-12`| `48px` / `3.0rem` | Page headers, module boundaries |
| `--space-16`| `64px` / `4.0rem` | Major landing page container vertical gaps |

### 4.2 Elevation, Depth & Borders
- **Border Radius:**
  - Micro (`--radius-sm`): `4px` (pills, badges, code tags)
  - Interactive (`--radius-md`): `6px` (buttons, inputs, select triggers)
  - Card/Container (`--radius-lg`): `10px` (software listing cards, modal dialogs)
  - Panel (`--radius-xl`): `14px` (bento container boxes)
- **Layering & Shadows:**
  - `card-shadow`: `0 1px 3px 0 rgba(0, 0, 0, 0.4), 0 1px 2px -1px rgba(0, 0, 0, 0.4)`
  - `popover-shadow`: `0 10px 25px -5px rgba(0, 0, 0, 0.7), 0 8px 10px -6px rgba(0, 0, 0, 0.7)`
  - `glass-surface`: `background: rgba(19, 27, 46, 0.85); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.08);`

---

## 5. High-Conversion Component Specifications

### 5.1 Call-to-Action (CTA) Architecture
High-conversion SaaS platforms require distinct visual weights between **Evaluation (Primary)** and **Direct Transaction (Conversion CTA)**.

1. **High-Conversion CTA (`.btn-convert`):**
   - Background: `--color-accent-cta` (`#EA580C`)
   - Text: `#FFFFFF` (Weight: 600, 14px)
   - Accent Ring: `0 0 0 2px #090D16, 0 0 0 4px #EA580C` on focus
   - Hover: `#C2410C` with 150ms smooth transition
   - Usage: `Comprar Ahora`, `Adquirir Licencia`, `Finalizar Compra`, `Activar Subscripción`.

2. **Primary System Button (`.btn-primary`):**
   - Background: `--color-primary` (`#2563EB`)
   - Text: `#FFFFFF` (Weight: 600, 14px)
   - Usage: `Iniciar Prueba Gratuita`, `Solicitar Demo`, `Ver Documentación`.

3. **Secondary / Outline Action (`.btn-outline`):**
   - Background: `transparent`
   - Border: `1px solid var(--border-subtle)` (`#1E293B`)
   - Text: `var(--text-primary)` (`#F8FAFC`)
   - Hover: Background `var(--surface-hover)` (`#1A243D`), Border `var(--border-active)`

### 5.2 Software Product Card (Marketplace Catalog Unit)
Designed for dense scanability, technical trust, and immediate checkout or demo initiation.

- **Structure:**
  1. **Header Row:** Vendor SVG logo (32x32px clean vector box), Category chip, Verified badge (`SOC2 / Enterprise Ready`).
  2. **Product Name & Version:** 16px SemiBold + mono version tag (`v2.4.1`).
  3. **Value Metric / Hook:** 13px truncated 2-line summary.
  4. **Spec Matrix (Key-Value):** Deployment (Cloud / On-Prem), SLA (99.99%), Compliance tags.
  5. **Pricing / License Block:** Clear price (e.g., `$49/seat/mo` or `$1,200 lifetime/org`) with immediate transparent licensing terms.
  6. **Dual Action Footer:** Quick Preview / Docs link + Direct Cart/Deploy CTA button.

### 5.3 Pricing & Plan Comparison Tiers
- **Structure:** 3 to 4 distinct columns (Starter, Professional, Enterprise, Custom).
- **Visual Highlight:** Center "Recommended / Most Popular" tier with a subtle 1px gradient border (`#2563EB` to `#38BDF8`) and elevated z-index.
- **Billing Frequency Switcher:** Seamless monthly/annual toggle with an explicit `-20% Ahorro Anual` badge in emerald.
- **Conversion Safety Triggers:** Immediate display of "Garantía de reembolso de 14 días", "Cancela cuando quieras", "Facturación con IVA / Tax Invoice inmediata".

### 5.4 Fast-Checkout & Micro-Conversion Patterns
- **Single-Page Mini Drawer Checkout:** Slide-over cart/checkout without leaving the catalog view.
- **Transparent Cost Breakdown:** Price + Tax + Support Tier clearly separated; zero hidden fees.
- **Instant Enterprise Payment Badges:** Wire Transfer, Stripe Enterprise, Credit Card, Purchase Order (PO).

---

## 6. Motion, Latency & Micro-Interactions

Strictly tuned for high responsiveness and zero UI lag:

- **Duration Tokens:**
  - Micro (`--duration-fast`): `100ms` (hover, button press, toggles)
  - Medium (`--duration-normal`): `180ms` (dropdowns, popovers, drawer entries)
  - Exit (`--duration-exit`): `120ms` (closing states must be faster than enters)
- **Easing Function:**
  - Standard curve: `cubic-bezier(0.16, 1, 0.3, 1)` (snappy spring feel without bounce)
- **Layout Shift Prevention:**
  - No hover animations that alter `width`, `height`, or `margin`.
  - Use `opacity`, `transform: translateY(-1px)`, and `box-shadow` changes only.
- **Accessibility Motion Rule:**
  - Wrap animations in `@media (prefers-reduced-motion: reduce)`. Immediate 0ms rendering for accessibility compliance.

---

## 7. Strict Implementation Guidelines & Anti-Patterns

### 7.1 What to NEVER Do (Anti-Patterns)
- ❌ **No Heavy Images or Unoptimized Assets:** Do not load large unoptimized PNGs or decorative 3D render files. Use lightweight SVG icons and code-based gradients.
- ❌ **No Emojis as UI Icons:** Never use emojis (e.g. 🚀, 💻, ⚡) for functional UI, system controls, navigation, or features. Always utilize uniform vector SVG icons (Phosphor / Lucide / Heroicons).
- ❌ **No Low-Contrast Gray Text:** Never drop body text below 4.5:1 against the dark background.
- ❌ **No Vague Pricing:** Never hide standard pricing behind a mandatory contact form unless it's strictly a custom enterprise tier.
- ❌ **No Forced Layout Shifts:** Cards must maintain stable bounding boxes during state transitions.

### 7.2 Pre-Delivery Checklist
- [ ] Base background is deep slate/dark (`#090D16`), cards elevated (`#131B2E`).
- [ ] Text contrast verified: Primary text ≥ 15:1, Body text ≥ 7:1, Secondary/Muted text ≥ 4.5:1.
- [ ] All interactive elements display visible focus outlines (`--border-accent`).
- [ ] Interactive touch/click targets are at least 40px in desktop web and 44px on mobile viewports.
- [ ] Phosphor / Lucide SVG icons are strictly stroke-consistent (1.5px to 2px stroke).
- [ ] `cursor: pointer` is set on all clickable cards, buttons, and switches.
- [ ] `prefers-reduced-motion` is fully respected across all animation triggers.
