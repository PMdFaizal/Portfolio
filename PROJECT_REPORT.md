# Portfolio Project Detailed Engineering Report

Generated on: 2026-02-17
Project path: `/Users/pmdfaizal/Library/Mobile Documents/com~apple~CloudDocs/Me/Projects/portfolio-F`

## 1) Project Purpose
This is a single-page portfolio built with Next.js App Router. It focuses on:
- Personal branding and credibility
- Case-study style project storytelling
- Smooth scrolling and scroll-aware navigation
- Premium visual presentation with a 3D interactive star background

Core outcomes:
- Present skills, experience, projects, certifications, and contact channels.
- Maintain performance while using visual effects (Three.js + GSAP + Framer Motion + Lenis).
- Export static HTML (`out/`) for easy hosting.

## 2) Tech Stack and Why It Is Used
- `Next.js 14` (`src/app`): Routing/layout/SSR framework, used here mostly as a static site generator.
- `React 18`: UI component architecture.
- `Tailwind CSS`: Utility classes for fast layout + responsive styling.
- `globals.css`: Main design system layer (tokens, component classes, effects).
- `three`: Renders live starfield background (`Background3D`).
- `lenis`: Smooth scrolling engine and anchor navigation behavior.
- `gsap` + `ScrollTrigger`: Scroll-based reveal sequences for section content.
- `framer-motion`: Micro-interactions and transitions (copy-email button, 404 animation).

## 3) Build/Runtime Configuration
### `next.config.js`
```js
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
};
```
What this means:
- `output: 'export'`: `npm run build` creates static files in `out/`.
- `images.unoptimized: true`: avoids Next image optimization server dependency.
- `trailingSlash: true`: URLs become folder-based (`/about/` style) for static hosts.

### `jsconfig.json`
Alias:
- `@/*` -> `src/*`
- Example import: `import ScrollEffects from '@/components/ScrollEffects';`

### `package.json` scripts
- `npm run dev`: local development server.
- `npm run build`: production build + static export.
- `npm run start`: start Next server mode (not needed for static host).
- `npm run lint`: linting.

## 4) Current Source Structure (Important Files)
```text
src/
  app/
    layout.js
    page.js
    globals.css
    not-found.js
  components/
    Background3D.js
    SmoothScroll.js
    ScrollEffects.js
    ScrollAnimations.js
    CopyEmailButton.js
    TechIcons.js
    Scene3D.js   (legacy/unused currently)
public/
  assets/
    faizal-headshot.png
```

Also present in repo root:
- `index.html`, `styles.css`, `script.js`: legacy static version (not used by Next app runtime).

## 5) Runtime Architecture (How It Boots)
Entry flow:
1. Next renders `src/app/layout.js`.
2. `layout.js` mounts visual/system components globally:
   - `<Background3D />`
   - overlays (`bg-aurora-overlay`, `grain-overlay`, `bg-vignette-overlay`)
   - `<SmoothScroll />`
   - `<ScrollAnimations />`
   - `<ScrollEffects />`
3. Main page content is rendered by `src/app/page.js`.

`layout.js` also sets metadata, viewport theme color, and Google fonts (`Inter`, `Space Grotesk`).

## 6) Page Data Model (`src/app/page.js`)
The page uses constants for predictable rendering:
- `TECH_LIST`: tech cards in Technologies section.
- `TRUST_STRIP_ITEMS`: hero credibility chips.
- `EXPERIENCE_ITEMS`: timeline cards.
- `PROJECT_CASE_STUDIES`: structured case-study objects.

### Case Study Object Shape
```js
{
  date,
  title,
  problem,
  build,
  impact,
  impactMetric: { value, label },
  tags,
  thumbnailVariant,
  actions: {
    live: { href, available },
    code: { href, available }
  }
}
```

This model enables:
- clear storytelling (`Problem`, `What I built`, `Impact`)
- visual variation via `thumbnailVariant`
- controlled CTA states (`available: false` renders disabled placeholders)

## 7) Section-by-Section UI Behavior
### Hero
- H1 + role + value proposition + supporting line.
- CTAs: `View Projects` and `Contact`.
- Trust strip chips.
- Headshot block with framed treatment.

### About/Experience/Projects/Technologies/Contact
- Alternating section surfaces: `.section-surface-a` / `.section-surface-b`.
- Reusable spacing via `.section-space`.
- Reveal behavior powered by GSAP selectors.
- Contact section includes email, copy button, LinkedIn, GitHub.

### Footer
- Identity line + availability/location info.
- Quick anchor actions (`Projects`, `Contact`, `Email`).

## 8) Smooth Scrolling and Scroll Sync
### `src/components/SmoothScroll.js`
Creates Lenis instance and exposes it globally:
```js
const lenis = new Lenis({ lerp: 0.08, smoothWheel: true, smoothTouch: false, wheelMultiplier: 0.9 });
window.__lenis = lenis;
```

Important: no synthetic `window.dispatchEvent('scroll')` recursion exists.

### `src/components/ScrollEffects.js`
Manages:
- scroll progress bar width
- active nav link state
- back-to-top visibility
- reveal fallback class toggling
- mobile drawer open/close state

Event subscriptions:
- native `window.addEventListener('scroll', onNativeScroll, { passive: true })`
- Lenis `window.__lenis?.on('scroll', onLenisScroll)`

Anchor clicks:
- attempts `lenis.scrollTo(href, { offset: -110, duration: 1.05 })`
- falls back to native anchor behavior if Lenis unavailable.

## 9) Animation System
### 9.1 Scroll reveal (`src/components/ScrollAnimations.js`)
- Dynamically imports GSAP/ScrollTrigger client-side.
- Creates timeline per `.section-reveal`.
- Reveals heading first, then content with stagger.
- Synchronizes ScrollTrigger with Lenis.

### 9.2 Micro-interactions (`CopyEmailButton.js`)
- Framer Motion hover/tap scaling.
- Text transition via `AnimatePresence` between `Copy email` and `Copied!`.
- Clipboard API with input-based fallback.

### 9.3 3D Background (`Background3D.js`) - Current Motion System
The background renders a starfield with two layers and controlled interaction.

Key mechanics:
- Large star counts for density:
  - Layer 1: `760` mobile / `1400` desktop
  - Layer 2: `340` mobile / `620` desktop
- Per-star sinusoidal drift on X/Y.
- Added Z drift for depth (`depthAmp`) to create 3D breathing.
- Layer-level twinkle by modulating material opacity.
- Mouse parallax offsets per layer (`parallaxAmp`).
- Scene rotation interpolates toward cursor target.
- Pointer down triggers pulse burst that decays smoothly.

Important safety/perf details:
- respects `prefers-reduced-motion`.
- disposes geometries/materials/renderer on unmount.
- dynamic draw usage on position buffer.
- pixel ratio capped (`<= 1.35`) for GPU stability.

## 10) Styling System (`src/app/globals.css`)
### 10.1 Token layer
Main semantic tokens include:
- surfaces: `--surface-1`, `--surface-2`, `--surface-3`
- text: `--text-strong`, `--text-muted`, `--text-soft`
- brand: `--brand-primary`, `--brand-secondary`
- state: `--state-success`

### 10.2 Reusable class contracts
- section surfaces: `.section-surface-a`, `.section-surface-b`
- text measure: `.copy-measure`
- section rhythm: `.section-space`
- button system: `.btn-primary`, `.btn-secondary`, `.btn-ghost`, `.btn-disabled`
- case study elements: `.case-card`, `.case-thumbnail`, `.case-metric`, `.case-action`
- nav state markers: `.nav-link-active-indicator`, `.nav-drawer-active`

### 10.3 Background composition
Three fixed overlays above base starfield:
- `.bg-aurora-overlay` (soft color atmosphere)
- `.grain-overlay` (subtle texture)
- `.bg-vignette-overlay` (focus framing)

## 11) Accessibility and UX Safeguards
Implemented:
- reduced-motion checks in animated components.
- visible focus styles for buttons/nav/actions.
- disabled action buttons use `disabled` + `aria-disabled="true"`.
- semantic sections and headings.
- external links use `target="_blank"` + `rel="noopener noreferrer"`.

Potential improvements:
- Add `aria-current="page"` style equivalent for active in-page nav link.
- Add skip link for keyboard users.
- Add structured JSON-LD metadata (Person schema).

## 12) Performance Notes
- Starfield uses direct buffer updates each frame; this is the heaviest runtime path.
- Current star count is visually rich but still controlled by:
  - capped pixel ratio
  - only 2 layers
  - no post-processing passes
- Lenis + GSAP + Framer are active only on client components.

If FPS drops on low-end devices, tune:
- star counts
- `driftAmp`/parallax complexity
- disable twinkle on mobile

## 13) Legacy Files and What To Do
Files in root (`index.html`, `styles.css`, `script.js`) represent earlier non-Next implementation.
- They are not part of current Next runtime.
- You can archive/remove them once confirmed unnecessary.

`src/components/Scene3D.js`:
- currently unused.
- references `@react-three/fiber` which is not in current dependencies.
- safe to keep as archive, or remove for clarity.

## 14) How To Rebuild This Project From Scratch (Step-by-Step)
1. Initialize Next app with App Router.
2. Install dependencies:
   ```bash
   npm i lenis gsap framer-motion three
   npm i -D tailwindcss postcss autoprefixer eslint eslint-config-next
   ```
3. Configure `next.config.js` for static export.
4. Set up global fonts in `layout.js` (`Inter`, `Space Grotesk`).
5. Create base sections in `page.js` with constant-driven data arrays.
6. Build design tokens + primitives in `globals.css`.
7. Add `SmoothScroll.js` and expose `window.__lenis`.
8. Add `ScrollEffects.js` for progress/active section/nav drawer/back-to-top.
9. Add `ScrollAnimations.js` for GSAP reveal timelines.
10. Add `Background3D.js` starfield and cleanup logic.
11. Add `CopyEmailButton.js` for clipboard UX.
12. Verify:
    ```bash
    npm run dev
    npm run build
    ```
13. Deploy `out/` to Vercel/Netlify/static host.

## 15) Important Components With Responsibilities
- `src/app/layout.js`: global wrappers, overlays, metadata.
- `src/app/page.js`: all section content and data models.
- `src/components/SmoothScroll.js`: Lenis init/teardown.
- `src/components/ScrollEffects.js`: nav state/progress/back-to-top/anchor smooth.
- `src/components/ScrollAnimations.js`: GSAP scroll reveal orchestration.
- `src/components/Background3D.js`: interactive animated starfield.
- `src/components/CopyEmailButton.js`: clipboard UX and micro-motion.
- `src/components/TechIcons.js`: technology logo rendering + fallback SVG.

## 16) Current Risks / Attention Points
- GitHub icon/tech icon external CDN dependency (`cdn.simpleicons.org`).
- If `window.__lenis` contract changes, scrolling integrations break.
- Starfield complexity can stress old GPUs.
- Legacy files may confuse contributors if left undocumented.

## 17) Recommended Next Engineering Tasks
1. Add automated checks (`npm run lint` in CI).
2. Add lightweight visual regression snapshots for key sections.
3. Add content source module (JSON/MD) to separate content from UI.
4. Add OG image and richer metadata for social sharing.
5. Clean/remove legacy static files after confirmation.

## 18) Exact Local Commands You Should Know
```bash
# install
npm install

# run locally
npm run dev

# production build + static export
npm run build

# lint
npm run lint
```

## 19) Quick Maintenance Guide
When editing content:
- update constants in `src/app/page.js`.

When editing visual style:
- update tokens/classes in `src/app/globals.css`.

When editing scroll behavior:
- use `src/components/SmoothScroll.js` and `src/components/ScrollEffects.js`.

When editing reveal animations:
- use `src/components/ScrollAnimations.js` timelines/selectors.

When editing background motion:
- tune layer params in `src/components/Background3D.js`.

---
This report is intended to be sufficient to rebuild, maintain, and extend the project without re-learning the full codebase from scratch.
