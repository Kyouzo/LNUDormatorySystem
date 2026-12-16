# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS and vanilla JavaScript front end (no build step), backed by PHP endpoints and MySQL/MariaDB. GSAP 3.12.5 + ScrollTrigger and Lenis 1.1.20 are loaded from CDN.

## Users

- **Dormers (students)** living in LNU dormitories. They check room assignment, attendance, payment proof status, violations, and announcements, show a QR gate pass at the entrance, and update basic contact details. Most arrive on a phone at the gate, in a hallway, or in their room at night; staff review records on desktop monitors in an office.
- **Dorm administrators (staff)** managing the dormitory office: approving student and personnel registrations, enrolling students into rooms, reviewing attendance and curfew records, verifying payment proofs, recording violations, and publishing announcements.
- **Security personnel** at the dormitory entrance: scanning student QR passes for time-in/time-out and curfew checks on a phone or tablet, and reviewing scan history.

## Product Purpose

A single web portal for LNU dormitory operations: students present a verifiable QR pass and track their own record; administrators and security staff keep enrolment, room cleanliness, payments, violations, announcements, and attendance in one place. Success means a student can be checked in or out at the gate in seconds, a staff member can find and act on any resident's record in a few clicks, and both sides trust the numbers they see.

## Positioning

The portal replaces paper logbooks and chat-group announcements with a role-scoped record system tied to each dormer: one QR identity per student, one live attendance ledger, room-level checks, and payment proofs reviewed in place.

## Operating Context

- Three roles with separate sidebars and landing pages: student (`dormer/`), dorm administrator (`staff/`), security personnel (`staff/security/`).
- Login and registration pages are the unauthenticated entry points; a pending-approval flow exists for personnel and student registrations.
- The app is a demo deployment with seeded sample data; data resets on container restart. No real resident or payment information is stored.
- German-Filipino academic setting: LNU (Laguna Northwestern University? — name used as "LNU" throughout). Dormitory floors 1–3, rooms 1–10 per floor.
- Routes are plain static HTML pages: `login/`, `registration/`, `dormer/` (dashboard, attendance, payment, violations, announcements, profile, settings), `staff/` (admin home, students, rooms, payments, attendance, announcements, settings, violations, security home/attendance/settings).
- Appearance supports light and dark themes persisted in `localStorage['lnu-theme']`.

## Capabilities and Constraints

- Every page preserves existing behaviour, PHP/API contracts, form IDs, JS hooks, and dynamically generated markup. No build step; CSS and JS are served as static files.
- Attendance relies on a QR generated client-side (QRCode library) whose dark colour is read from the CSS variable `--navy-900`, so that token must stay a dark readable colour.
- Shared animation stack: GSAP + ScrollTrigger with Lenis as the single smooth-scroll driver on the GSAP ticker.
- Pages load `assets/css/portal.css` plus one or more page stylesheets; relative asset paths vary by folder depth.
- Motion must respect `prefers-reduced-motion`.
- No backend source is present in this repository; only static front end, docs, database schema, and Docker configuration.

## Brand Commitments

- Name: LNU Dormitory Portal.
- Existing logo asset: `assets/images/lnu-logo.png` (university seal). Existing photo asset: `assets/images/loginbg_light-Dow2JmjG.png`.
- Official colours historically anchored on navy and gold; the redesign brief replaces the incumbent navy/gold/Outfit visual world while keeping the logo assets and the `--navy-900` token contract.
- Copy is plain, operational English; no marketing claims.

## Evidence on Hand

- `README.md` describes roles and features.
- `docs/canva-spec.md` records the feature set and page list.
- `database/schema.sql`, `database/seed.sql`, `database/API.md` define data and endpoints.
- `assets/images/lnu-logo.png` and `assets/images/loginbg_light-Dow2JmjG.png` are the only image assets available.
- No real photography of the campus or dormitories is present; new decorative work must not fabricate documentary claims.

## Product Principles

- **Task first:** a student at the gate or a staff member mid-shift should reach the task without hunting.
- **One vocabulary, every role:** buttons, panels, tables, badges, and states look and behave the same across student, admin, and security views.
- **Trust through clarity:** statuses (present, absent, pending, verified, recorded) are colour-plus-text and never colour alone.
- **Calm at night, sharp in daylight:** high legibility in both light and dark themes for late curfew checks and daytime office work.
- **Respect the demo boundary:** no real-world claims or data that the app does not actually provide.

## Accessibility & Inclusion

- Keyboard-reachable controls, visible focus rings, and semantic form labels on all inputs.
- Reduced-motion support for entrance and scroll animation.
- Contrast targets: body and placeholder text ≥ 4.5:1; large text ≥ 3:1.
