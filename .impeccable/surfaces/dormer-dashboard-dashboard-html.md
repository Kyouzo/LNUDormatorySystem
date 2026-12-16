---
version: 1
slug: "dormer-dashboard-dashboard-html"
primary_target: "dormer/dashboard/dashboard.html"
related_targets: ["login/login.html","registration/register.html","dormer/attendance/attendance.html","staff/violations.html","staff/admin/home.html","staff/security/home.html","assets/styleguide.html"]
---

# Surface brief — LNU Dormitory Portal

**Scope:** Every surface in the portal: unauthenticated entry (login, registration, pending), student shell (`dormer/*`), dorm administrator (`staff/admin/*`, `staff/violations.html`), security (`staff/security/*`), style guide, and the shared `portal.css` / page stylesheets / `portal.js` visual layer.

**Mode:** Operate. Visitors arrive to complete a task — sign in, show a QR gate pass, check a record, approve a registration, verify a payment, scan at the door.

**Preserve:** All behaviour, PHP/API contracts, IDs, JS hooks, dynamic templates, the QR colour contract (`--navy-900` stays dark), the seal and campus line-drawing assets, light/dark themes, and reduced-motion support. Replace the old navy/gold/Outfit visual world completely.

## Direction contract

**THESIS:** The dormitory portal is a live record book, not a university website wearing an app skin. Every screen reads as one trusted page of the dormitory register: the student's own record and the staff's working ledger. It refuses the old navy-and-gold gradient hero shell, decorative card grids, and gold-rule ornament, and it equally refuses the grey SaaS dashboard with a single accent. Structure stays plain, familiar product UI — sidebar, top bar, panels, tables, forms, dialogs — while the surface behaves like a green-covered class record: ruled headings, stamped states, tabular figures, ink on tinted paper. One idea: the record is the interface, and the interface is trustworthy.

**OWN-WORLD:** Committed ledger green carries the shell: deep green book-cloth sidebar and page bands, green-tinted paper ground, white record panels declared with a single 1px rule (never border plus shadow), ink-green text, double-rule ledger lines under section headings, squared rubber-stamp status badges with a double rule (no pills), tabular numerals throughout. Public Sans carries every heading, label, button and table; Roboto Mono appears only for IDs, serial numbers and room codes. State colours are inks — stamp red, ochre amber, record blue, verify green — each on a pale tint and always carrying a word. No gradients, no repeating patterns, no seal watermark, no diagonal streaks. Dark mode is green-black book cloth with mint-tinted text. Signature move: the double-rule ledger heading paired with the double-ring state stamp.

**STORY:** A dormer at the gate at night, or a staff member mid-shift, understands in one glance where they are and what state a record is in: present, pending, verified, recorded. They trust the numbers because every figure is tabular, every status is a stamped word plus colour, and every table aligns like a ledger column. Actions stay obvious and conventional — primary button in ledger green, secondary neutral, destructive in stamp red. The visitor believes they can check in, find a resident, or act on a record in seconds, and never mistakes the portal for a brochure. First proof: the entry screen opens the record book beside the university seal.

**FIRST VIEWPORT:** Entry: green-tinted paper ground with the faint campus line drawing; the card places a deep green book-cloth aside (seal above the portal name and a plain sentence-case motto, no kicker, no tagline tracking) beside the sign-in form with the seal above a 30px heading. App: sticky 264px deep-green sidebar with the seal lockup, icon navigation and a 3px mint rule marking the current page; content sits on green-tinted paper. Each page opens straight into the record: a flat deep-green ledger band with the page title, one-line context, double-ruled bottom edge, and the single primary action at its edge (dashboard's QR pass and check-in action, staff's create or verify action); summary panels and tables follow below in aligned columns. The primary action never floats mid-page.

**FORM:** Chosen form: Dormitory Record Book — candidate 7 of 7 grounded directions, assigned by `impeccable concept-seed --scope direction --mode operate`, seed: dff88e814ddcf56c. Challenger verdicts: «notation-diagram-systems-orienteering-map» competitive — audience identification wins, product clarity loses on dense record tables; kept legend-first state discipline. «operate-c-emission-line-rail» competitive — product clarity holds, audience identification loses; kept the single-active-marker rail. «crouwel-grid-specimen» declined — a grid specimen reads design-world, not the registrar's office; kept baseline alignment and single-family discipline. «rw-centre-rail-reference-setting» declined — a reference card is not an operating tool; kept one dominant reading column. «aww2-zoo-gardens-guide-map» declined — an illustrated map is a costume for data tables. «digital-design-canon-monochrome-product-marketing» declined — marketing canon, wrong task; kept one primary action per view. Code-led build; Operate limits the world to type, palette, density and one signature move.

**FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
