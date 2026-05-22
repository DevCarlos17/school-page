# Specification: Instituto Dr Raul Leoni — Landing Page

## Purpose

Define the behavioral requirements for every section of the landing page and the fake login route, covering functional behavior, responsive expectations, and acceptance scenarios.

---

## Requirements

### Requirement: Navbar — Navigation Links and Branding

The Navbar MUST render a dark-background bar at the top of every page. It MUST display the institute name as a text logo that links to `/`. It MUST include links to page sections (`#hero`, `#about`, `#contact`) and a Login CTA that navigates to `/login`. On mobile (≤ 768 px), it MUST collapse behind a hamburger toggle that opens/closes a vertical nav drawer.

#### Scenario: Desktop nav renders correctly

- GIVEN the user visits `/` on a ≥ 769 px viewport
- WHEN the page loads
- THEN the navbar shows all links inline and the hamburger icon is hidden

#### Scenario: Mobile hamburger opens nav drawer

- GIVEN the user visits `/` on a ≤ 768 px viewport
- WHEN the user taps the hamburger icon
- THEN a vertical drawer opens showing all nav links

#### Scenario: Mobile nav closes after link tap

- GIVEN the nav drawer is open on mobile
- WHEN the user taps any nav link
- THEN the drawer closes

#### Scenario: Logo navigates home

- GIVEN the user is on `/login`
- WHEN the user clicks the logo
- THEN the browser navigates to `/`

---

### Requirement: Hero — Full-Width Banner

The Hero section MUST render a full-width, viewport-height panel with a dark overlay over a background image. It MUST display a serif headline and a CTA button that scrolls to `#contact`. If the image fails to load, it MUST fall back to a CSS gradient.

#### Scenario: Hero visible on load

- GIVEN the user navigates to `/`
- WHEN the page renders
- THEN a full-width hero with headline and CTA button is visible above the fold

#### Scenario: CTA scrolls to contact

- GIVEN the user is on the hero
- WHEN the user clicks the CTA button
- THEN the page smooth-scrolls to `#contact`

---

### Requirement: Features — Three-Column Strip

The Features section MUST render directly below the hero as a dark strip with exactly three cards. Each card MUST include an icon and a short label. On mobile, cards MUST stack vertically.

#### Scenario: Three feature cards visible

- GIVEN the user scrolls past the hero
- WHEN the Features strip is in view
- THEN exactly three icon-label cards are visible

#### Scenario: Cards stack on mobile

- GIVEN a ≤ 768 px viewport
- WHEN the Features section is visible
- THEN the three cards stack vertically (single column)

---

### Requirement: About — Two-Column Section

The About section MUST display a text + highlights column on the left and an image on the right. The highlights MUST include at least two icon-text pairs (e.g., "20+ years experience"). On mobile, columns MUST stack vertically (text above image).

#### Scenario: Two-column layout on desktop

- GIVEN the user views About on ≥ 769 px
- WHEN the section is rendered
- THEN text/highlights appear on the left, image on the right

#### Scenario: Single column on mobile

- GIVEN the user views About on ≤ 768 px
- WHEN the section is rendered
- THEN text/highlights appear above the image in a single column

---

### Requirement: Contact — Form and Info Block

The Contact section MUST contain a form with `name`, `email`, and `message` fields. All fields are REQUIRED. On submit, the form MUST prevent the default browser action, disable the submit button, and display a success message ("We'll be in touch!"). A contact info block MUST be visible alongside the form showing phone, address, and email.

#### Scenario: Successful fake submit

- GIVEN the user fills all fields and clicks Submit
- WHEN the form is submitted
- THEN the page does not reload, the button is disabled, and a success message appears

#### Scenario: Required field validation

- GIVEN the user leaves a required field empty and clicks Submit
- WHEN the browser validates
- THEN the browser's native validation prevents submission and highlights the empty field

---

### Requirement: Footer — Minimal Links and Copyright

The Footer MUST render a dark bar with a copyright notice and quick links (Home, About, Contact, Login). Links MUST be functional (scroll or route).

#### Scenario: Footer visible at page bottom

- GIVEN the user scrolls to the bottom of `/`
- WHEN the footer is in view
- THEN copyright text and at least three links are visible

---

### Requirement: Login Page — Fake Auth Card

The `/login` route MUST render a centered card with `email` and `password` fields and a Submit button. The form MUST prevent default submission. Credentials are NOT verified — no real auth occurs. A link MUST navigate back to `/`.

#### Scenario: Login form renders on route

- GIVEN the user navigates to `/login`
- WHEN the page loads
- THEN a centered card with email, password, and submit button is visible

#### Scenario: Submit does not authenticate

- GIVEN the user fills in any credentials and clicks Submit
- WHEN the form is submitted
- THEN the page does not navigate away and no auth token is set

#### Scenario: Back-to-home link works

- GIVEN the user is on `/login`
- WHEN the user clicks the "Back to home" link
- THEN the browser navigates to `/`

---

## Non-Functional Requirements

- All layouts MUST be readable at 375 px (mobile) and 1280 px (desktop) minimum.
- Page MUST NOT import any third-party UI library (pure CSS Modules + custom properties).
- Contact form MUST NOT make any network requests.
- Login form MUST NOT set cookies, localStorage tokens, or session state.
- Hero image MUST have a CSS gradient fallback.
- Google Fonts SHOULD be loaded via `<link>` in `index.html`; a system font stack MUST be present as fallback.
