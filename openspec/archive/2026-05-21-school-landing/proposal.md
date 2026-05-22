# Proposal: Instituto Dr Raul Leoni — Landing Page

## Intent

Build a production-quality static landing page for an educational center. The institute needs a web presence with identity (hero + about), discoverability (contact), and a stub login flow for future portal access. Currently there is no website.

## Scope

### In Scope
- Vite + React project scaffold (functional components, hooks)
- `Navbar` — dark background, logo text, nav links, Login CTA
- `Hero` — full-width background image with dark overlay, serif headline, CTA button
- `Features` — 3-column dark strip with icon + label cards below hero
- `About` — two-column layout: text + highlights (icons) on left, image on right
- `Contact` — contact form (name, email, message) + contact info block (phone, address, email)
- `Footer` — minimal links + copyright
- `LoginPage` — route `/login`, centered card with email/password fields, no real auth
- React Router v6 (`/` and `/login` routes)
- CSS custom properties (design tokens) + CSS Modules per component
- Mobile-first responsive layout (hamburger nav deferred — see Out of Scope)

### Out of Scope
- Real authentication or backend
- Hamburger/mobile nav menu (static nav for now; can be added later)
- CMS or dynamic content
- Course catalog or events pages
- Animations or scroll effects beyond CSS transitions
- Deployment / CI pipeline

## Capabilities

### New Capabilities
- `landing-hero`: Full-width hero section with overlay, headline, and CTA
- `landing-about`: Two-column about section with highlight icons
- `landing-contact`: Contact form + info block
- `landing-nav`: Dark responsive navbar with route links
- `landing-login`: Fake login route with centered card

### Modified Capabilities
None — greenfield project.

## Approach

1. Scaffold with `npm create vite@latest` (React template)
2. Install React Router v6
3. Establish design tokens in `src/styles/global.css` (colors, fonts, spacing)
4. Build shared components (`Navbar`, `Footer`) then sections top-down
5. Wire routing in `App.jsx`
6. Source a free classroom photo (Unsplash) for hero; fallback to CSS gradient

**Design tokens:**
```
--color-accent:     #c0392b   (institutional red)
--color-dark:       #1a1a2e   (dark navy for navbar/strips)
--color-bg:         #ffffff
--color-text:       #333333
--font-heading:     'Playfair Display', Georgia, serif
--font-body:        'Inter', system-ui, sans-serif
```

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `src/App.jsx` | New | Router root, route definitions |
| `src/pages/HomePage.jsx` | New | Assembles all landing sections |
| `src/pages/LoginPage.jsx` | New | Standalone login card route |
| `src/components/Navbar/` | New | Shared dark navbar |
| `src/components/Footer/` | New | Shared footer |
| `src/sections/Hero/` | New | Hero with overlay |
| `src/sections/Features/` | New | 3-column feature strip |
| `src/sections/About/` | New | Two-column about |
| `src/sections/Contact/` | New | Form + info block |
| `src/styles/global.css` | New | Design tokens + reset |
| `index.html` | New | Font preconnect, meta |

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| Hero image missing / slow | Med | CSS gradient fallback; preload hint |
| Google Fonts blocked in some environments | Low | System font stack as fallback |
| Contact form misleads users (no real send) | Med | Disabled state + "We'll be in touch" message after submit |
| Mobile nav usability gap | Med | Document as known gap; plan hamburger as next task |

## Rollback Plan

Project is not yet scaffolded — rollback means deleting the scaffolded directory. No production system affected.

## Dependencies

- Node.js >= 18
- `vite` (latest)
- `react` + `react-dom` (v18)
- `react-router-dom` v6
- Google Fonts: Playfair Display + Inter (CDN via `index.html`)

## Success Criteria

- [ ] `npm run dev` starts without errors
- [ ] `/` renders all landing sections (Navbar → Hero → Features → About → Contact → Footer)
- [ ] `/login` renders a centered login card with email + password fields
- [ ] Navbar "Login" link navigates to `/login`; logo navigates back to `/`
- [ ] Contact form prevents default submit and shows a success message
- [ ] Layout is readable on 375px (mobile) and 1280px (desktop) viewports
- [ ] No UI library imported (pure CSS)
