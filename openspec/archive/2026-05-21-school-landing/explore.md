# Exploration: Instituto Dr Raul Leoni — Landing Page

## Current State

Project directory is empty (not yet scaffolded). Two reference PNGs exist in `schoole design/`:
- `web1.png` — Eduma theme: dark navbar, gold accent (`#f0a500`), serif hero headline, 3-column feature strip (dark background), classroom photo hero with overlay.
- `web2.png` — Eshkool theme: red accent (`#e84545`), top info bar, hero with overlay, 4-column feature strip, two-column about section with icon highlights, course cards grid.

No existing code, no routing, no build config.

## Affected Areas

Since this is a greenfield project, all areas are NEW:

| Path | Role |
|------|------|
| `src/main.jsx` | App entry point |
| `src/App.jsx` | Router root |
| `src/components/` | Shared/reusable UI atoms |
| `src/sections/` | Page-level section components |
| `src/pages/` | Route-level page components |
| `src/styles/` | Global CSS + CSS modules |
| `src/assets/` | Images, fonts |
| `vite.config.js` | Build config |
| `index.html` | HTML entry |

## Component Structure Analysis

### Approach A: Flat component tree (single page, sections as components)
- `App.jsx` renders `<Navbar>`, `<Hero>`, `<Features>`, `<About>`, `<Contact>` in sequence
- Login is a `<Modal>` overlaid on the same page, toggled by state
- Router has only two routes: `/` (home) and `/login` (redirects to home + opens modal)
- **Pros**: Simple, no route complexity, easy scroll-spy
- **Cons**: Login URL is not bookmarkable as a real page; modal state needs lifting to App
- **Effort**: Low

### Approach B: Multi-page routing with login as separate route
- `/` → `<HomePage>` (all sections)
- `/login` → `<LoginPage>` (standalone centered login form)
- Navbar has a "Login" link that pushes `/login`
- **Pros**: Clean URL separation, no lifted state; LoginPage is self-contained
- **Cons**: Login page needs its own layout (centered card); slightly more routing boilerplate
- **Effort**: Low-Medium

### Approach C: Modal-only login, no route
- Login button opens a `<LoginModal>` portal, no URL change
- **Pros**: Zero routing needed
- **Cons**: No shareable login URL; doesn't match the "fake login route/modal" requirement
- **Effort**: Low (but doesn't meet spec)

## CSS Strategy Analysis

### Option 1: Plain CSS + CSS Modules per component
- Global `src/styles/global.css` for reset, custom properties (colors, fonts), utilities
- Each component gets `ComponentName.module.css`
- **Pros**: Zero dependencies, co-located styles, no class name collisions, easy to read
- **Cons**: Verbose for layout patterns; no utility classes
- **Effort**: Medium

### Option 2: Single global stylesheet
- One `styles.css` with BEM naming
- **Pros**: Simple, fast to write
- **Cons**: No encapsulation, global collisions possible, hard to scale
- **Effort**: Low (but poor practice)

### Option 3: CSS custom properties + CSS Modules (hybrid)
- `global.css` defines design tokens (`--color-accent`, `--font-heading`, etc.)
- CSS Modules per component consume those tokens
- **Pros**: Design consistency via tokens + encapsulation; matches what the reference designs use structurally
- **Cons**: Slightly more setup
- **Effort**: Medium

## Recommendation

**Approach B** (multi-page routing) + **Option 3** (CSS custom properties + CSS Modules).

Rationale:
- The spec explicitly says "fake login route/modal" — a real route `/login` is cleaner and satisfies both interpretations
- CSS Modules with design tokens is the correct pattern for a component-based React app without a UI library
- Accent color: **`#c0392b`** (strong red) — educational institutions often use institutional red; the reference images both lean into warm accent colors and red reads authority + tradition

## Component Tree

```
App (Router)
├── Route "/" → HomePage
│   ├── Navbar
│   ├── Hero
│   ├── Features (3-column dark strip)
│   ├── About
│   ├── Contact
│   └── Footer
└── Route "/login" → LoginPage
    ├── Navbar (shared)
    ├── LoginCard
    └── Footer (shared)
```

## Routing Plan

```
/          → HomePage (all landing sections)
/login     → LoginPage (centered card, email + password, no auth)
```

- React Router v6 with `<BrowserRouter>` + `<Routes>`
- Navbar "Login" link uses `<Link to="/login">`
- `<LoginPage>` has a "Back to home" link

## Risks

- **No real images**: Hero needs a background photo. Placeholder from Unsplash URL or a color gradient fallback needed.
- **Font loading**: Serif heading font (e.g. Playfair Display from Google Fonts) adds a network request — needs `<link rel="preconnect">`.
- **No backend**: Contact form submit is fire-and-forget (preventDefault only). Must be clear in UI.
- **Mobile nav**: Dark navbar with multiple links requires a hamburger menu for mobile. Medium effort, easy to defer but should be planned.

## Ready for Proposal

Yes — component tree, routing, CSS strategy, and design tokens are clear. Proceed to proposal.
