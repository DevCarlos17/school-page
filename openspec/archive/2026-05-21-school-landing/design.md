# Design: Instituto Dr Raul Leoni — Landing Page

## Technical Approach

Scaffold a Vite + React 18 SPA with React Router v6. Two routes (`/` and `/login`). CSS Modules per component for encapsulation; a single `global.css` holds design tokens and base reset. No UI libraries. All layout via CSS Grid / Flexbox. Hamburger state managed via `useState` inside `Navbar`.

---

## Architecture Decisions

| Decision | Choice | Alternatives | Rationale |
|----------|--------|--------------|-----------|
| CSS strategy | CSS Modules + custom properties | Tailwind, styled-components, single global | Encapsulation without runtime overhead; tokens shared via `:root` vars |
| State management | Local `useState` only | Context, Zustand | No shared state needed — hamburger and form state are purely local |
| Routing | React Router v6 `<BrowserRouter>` | Hash router | Cleaner URLs; no server config needed for static hosting |
| Hamburger | `useState` in `Navbar` | CSS-only checkbox hack | More accessible; easy to extend with `useEffect` close-on-outside-click later |
| Contact submit | `preventDefault` + local state flag | No-op handler | Prevents confusing browser reload; matches spec's "success message" requirement |

---

## Folder / File Structure

```
school-landing/
├── index.html                          ← Font preconnect, meta viewport
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx                        ← ReactDOM.createRoot
    ├── App.jsx                         ← BrowserRouter + Routes
    ├── styles/
    │   └── global.css                  ← :root tokens + reset + body base
    ├── components/
    │   ├── Navbar/
    │   │   ├── Navbar.jsx              ← logo, links, hamburger toggle
    │   │   └── Navbar.module.css
    │   └── Footer/
    │       ├── Footer.jsx              ← copyright + quick links
    │       └── Footer.module.css
    ├── sections/
    │   ├── Hero/
    │   │   ├── Hero.jsx
    │   │   └── Hero.module.css
    │   ├── Features/
    │   │   ├── Features.jsx            ← maps over 3 feature items
    │   │   └── Features.module.css
    │   ├── About/
    │   │   ├── About.jsx
    │   │   └── About.module.css
    │   └── Contact/
    │       ├── Contact.jsx             ← controlled form + submit state
    │       └── Contact.module.css
    └── pages/
        ├── HomePage.jsx                ← Navbar + Hero + Features + About + Contact + Footer
        └── LoginPage.jsx               ← Navbar + LoginCard + Footer
```

---

## Component Design

| Component | Props | State | Notes |
|-----------|-------|-------|-------|
| `Navbar` | — | `menuOpen: boolean` | Toggles `.navOpen` CSS class on drawer |
| `Hero` | — | — | Background via CSS `background-image`; overlay via `::before` pseudo |
| `Features` | — | — | Static array of 3 items rendered with `.map()` |
| `About` | — | — | Two-column grid; image uses `object-fit: cover` |
| `Contact` | — | `submitted: boolean` | On submit: `setSubmitted(true)`, renders success banner |
| `Footer` | — | — | `<nav>` + `<p>` copyright |
| `LoginPage` | — | `submitted: boolean` | Fake submit only; no auth side-effects |

---

## CSS Patterns

### global.css tokens

```css
:root {
  --color-accent: #c0392b;
  --color-dark:   #1a1a2e;
  --color-bg:     #ffffff;
  --color-text:   #333333;
  --color-light:  #f5f5f5;
  --font-heading: 'Playfair Display', Georgia, serif;
  --font-body:    'Inter', system-ui, sans-serif;
  --max-width:    1200px;
  --section-pad:  5rem 1.5rem;
}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: var(--font-body); color: var(--color-text); background: var(--color-bg); }
```

### Navbar + hamburger

```css
/* Navbar.module.css */
.nav { background: var(--color-dark); display: flex; justify-content: space-between; align-items: center; padding: 1rem 1.5rem; }
.hamburger { display: none; }
.links { display: flex; gap: 1.5rem; }

@media (max-width: 768px) {
  .hamburger { display: block; }
  .links { display: none; flex-direction: column; position: absolute; top: 64px; left: 0; right: 0; background: var(--color-dark); padding: 1rem; }
  .links.open { display: flex; }
}
```

### Hero overlay

```css
.hero { position: relative; height: 100vh; background: linear-gradient(135deg, var(--color-dark), #2c3e50) center/cover no-repeat; }
.hero::before { content: ''; position: absolute; inset: 0; background: rgba(0,0,0,0.55); }
.content { position: relative; z-index: 1; /* centered via flex */ }
```

### Features dark strip

```css
.strip { background: var(--color-dark); padding: var(--section-pad); }
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; max-width: var(--max-width); margin: auto; }
@media (max-width: 768px) { .grid { grid-template-columns: 1fr; } }
```

### About two-column

```css
.wrapper { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: center; }
@media (max-width: 768px) { .wrapper { grid-template-columns: 1fr; } }
```

### Contact layout

```css
.layout { display: grid; grid-template-columns: 2fr 1fr; gap: 3rem; }
@media (max-width: 768px) { .layout { grid-template-columns: 1fr; } }
```

### Login card

```css
.page { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: var(--color-light); }
.card { background: white; padding: 2.5rem; border-radius: 8px; box-shadow: 0 4px 24px rgba(0,0,0,0.1); width: 100%; max-width: 420px; }
```

---

## Routing Setup

```jsx
// App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage  from './pages/HomePage';
import LoginPage from './pages/LoginPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"      element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </BrowserRouter>
  );
}
```

---

## Mobile Breakpoints Strategy

| Breakpoint | Applies to |
|-----------|------------|
| `≤ 768px` | Navbar collapses, grid columns → 1fr, font sizes reduced |
| `≤ 480px` | Hero headline font-size shrinks; card padding reduces |

Single breakpoint for grid/nav switches keeps the CSS surface small and readable.

---

## Testing Strategy

| Layer | What | Approach |
|-------|------|----------|
| Manual | All sections render, nav links work, form submit shows message | Browser at 375px + 1280px |
| Manual | `/login` renders card, submit does nothing | Browser |
| (future) | Component rendering | Vitest + React Testing Library |

No automated tests in this phase (strict_tdd: false).

---

## Open Questions

- None blocking. Hero image URL to be sourced from Unsplash at apply time; gradient fallback is already specified.
