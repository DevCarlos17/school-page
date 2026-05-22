# Tasks: Instituto Dr Raul Leoni — Landing Page

## Review Workload Forecast

| Field | Value |
|-------|-------|
| Estimated changed lines | 650–800 (new project, all files new) |
| 400-line budget risk | High |
| Chained PRs recommended | Yes |
| Suggested split | PR 1: Setup + Shared (Navbar, Footer, global.css, routing shell) → PR 2: Sections (Hero, Features, About, Contact) + Pages |
| Delivery strategy | ask-always |
| Chain strategy | pending |

Decision needed before apply: Yes
Chained PRs recommended: Yes
Chain strategy: pending
400-line budget risk: High

### Suggested Work Units

| Unit | Goal | Likely PR | Notes |
|------|------|-----------|-------|
| 1 | Scaffold + tokens + Navbar + Footer + routing shell | PR 1 | Standalone: dev server runs, `/` and `/login` render bare pages |
| 2 | Hero + Features + About + Contact + LoginCard + page assembly | PR 2 | Depends on PR 1; targets PR 1 branch |

---

## Phase 1: Setup

- [ ] 1.1 Run `npm create vite@latest school-landing -- --template react`; verify `npm run dev` starts
- [ ] 1.2 Install `react-router-dom@6` (`npm install react-router-dom`)
- [ ] 1.3 Delete Vite boilerplate: `src/App.css`, `src/assets/react.svg`, `public/vite.svg`, clear `App.jsx` and `index.css`
- [ ] 1.4 Create `src/styles/global.css` — `:root` tokens, `*` reset, `body` base styles
- [ ] 1.5 Import `global.css` in `src/main.jsx`
- [ ] 1.6 Add Google Fonts `<link>` preconnect + stylesheet for Playfair Display + Inter in `index.html`; add `<meta name="viewport">` if missing

## Phase 2: Shared Components

- [ ] 2.1 Create `src/components/Navbar/Navbar.jsx` — logo text link to `/`, nav links to `#about` / `#contact`, Login CTA to `/login`, hamburger button with `useState`
- [ ] 2.2 Create `src/components/Navbar/Navbar.module.css` — dark bar, flex layout, `.open` drawer class, `@media ≤ 768px` hamburger logic
- [ ] 2.3 Create `src/components/Footer/Footer.jsx` — copyright `<p>` + quick links (Home, About, Contact, Login)
- [ ] 2.4 Create `src/components/Footer/Footer.module.css` — dark background, centered or space-between layout

## Phase 3: Sections

- [ ] 3.1 Create `src/sections/Hero/Hero.jsx` — `<section id="hero">`, headline `<h1>`, CTA `<a href="#contact">` button
- [ ] 3.2 Create `src/sections/Hero/Hero.module.css` — `100vh`, `background-image` with gradient fallback, `::before` overlay, centered flex content
- [ ] 3.3 Create `src/sections/Features/Features.jsx` — static array of 3 items, `.map()` to render icon + label cards
- [ ] 3.4 Create `src/sections/Features/Features.module.css` — dark strip, 3-column grid, `@media ≤ 768px` → 1 column
- [ ] 3.5 Create `src/sections/About/About.jsx` — text block + 2 highlight icon-text pairs on left, `<img>` on right
- [ ] 3.6 Create `src/sections/About/About.module.css` — 2-column grid, `@media ≤ 768px` → 1 column
- [ ] 3.7 Create `src/sections/Contact/Contact.jsx` — controlled form (name, email, message), `submitted` state, `preventDefault`, success banner; contact info block beside form
- [ ] 3.8 Create `src/sections/Contact/Contact.module.css` — 2-column grid (form + info), `@media ≤ 768px` → 1 column

## Phase 4: Pages and Routing

- [ ] 4.1 Create `src/pages/HomePage.jsx` — compose `<Navbar>` + `<Hero>` + `<Features>` + `<About id="about">` + `<Contact id="contact">` + `<Footer>`
- [ ] 4.2 Create `src/pages/LoginPage.jsx` — centered card with email + password inputs, fake submit (`submitted` state), "Back to home" link to `/`
- [ ] 4.3 Rewrite `src/App.jsx` — `<BrowserRouter>` wrapping `<Routes>` with `/` → `<HomePage>` and `/login` → `<LoginPage>`

## Phase 5: Polish and Verification

- [ ] 5.1 Test at 375 px viewport: hamburger nav, stacked columns, readable font sizes
- [ ] 5.2 Test at 1280 px viewport: all sections visible, 3-column Features, 2-column About and Contact
- [ ] 5.3 Verify hero gradient fallback by removing `background-image` temporarily
- [ ] 5.4 Verify contact form: fill all fields → submit → success message appears, button disabled
- [ ] 5.5 Verify login form: fill credentials → submit → page stays, no token in localStorage
- [ ] 5.6 Verify Navbar Login CTA → `/login`; logo → `/`; "Back to home" → `/`
- [ ] 5.7 Run `npm run build` — confirm zero errors and zero warnings
