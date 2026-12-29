# Dar — Property Operations

A working prototype of a property operations portal for a group with three verticals:
development, brokerage and engineering & construction, operating in Egypt, the UAE and
Saudi Arabia. Single HTML file, no build step, no dependencies, no network calls.

**Live demo:** https://emielhalim.github.io/dar/

Every building, unit, buyer, tenant, owner, vendor, agent and figure in it is fictional.
The app is a front-end prototype: role rules, the access log and approvals are enforced
in the browser, so they show the design rather than protect anything. It is not
production software and no part of it is described as secure.

Open the demo and pick a role. Arabic and English switch with one tap and the Arabic
interface is fully right to left. Settings > Reset restores the starting state.

---

A group with three verticals - development, brokerage, engineering & construction -
operating in Egypt, the UAE and Saudi Arabia. Single-file front-end prototype, all
data fictional and held in the browser.

Files
- `dar.html` — the whole app (HTML + CSS + JS, no build step, no dependencies)
- `index.html` — same file, for static hosting at a folder root
- `sw.js` — optional companion for offline cache and the install prompt. A single
  HTML file cannot register itself as a service worker, so install/offline needs
  this file next to dar.html. The app works fully without it.

How it is put together (the three seams for going live)
- `DarData` — the only source of records. `seed()` builds the demo state, `load()`
  and `save()` persist it. Screens read state; they never hold records of their own.
  Replace these three with API calls and keep the shapes, and nothing else changes.
- `DarCurrency` — the three countries and their currencies (EGP, AED, SAR) and the
  one money formatter. No conversion anywhere in this build.
- `DarPermissions` — roles, screens and capabilities in one table. Change a role's
  reach by editing that table, not the screens.

Structure
- Vertical is the top-level axis; country is a filter above it. The group dashboard
  opens with a P&L card per vertical, then group totals, revenue by vertical, the
  approvals queue and what needs attention.
- Development: sales and handover (off-plan units, payment plans, installments,
  handover), plus the rental assets underneath - portfolio, leases, rent roll,
  collections, maintenance, owner statements, leasing pipeline.
- Brokerage: listings and mandates, leads, deals, commission and the agent split.
- Engineering & construction: projects, subcontractors, BOQ, progress, cost to
  complete, interim payment certificates.
- Approvals: owner payout releases, development price approval, construction
  variation order, brokerage commission exception, rent concession, renewal terms.

Roles (7)
- Owner (group, several partners with equal access) — all three verticals, every
  country, read-only except approvals.
- Group Operations Manager — all verticals and countries for operations and
  reporting, no ownership-level approvals.
- Branch Manager — one country across all three verticals, end to end.
- Leasing Agent — development sales and leasing in one country; no collections or
  owner statements.
- Finance & Collections — rent roll, receipts, arrears, cheque schedules, owner
  statements and sales installments.
- Maintenance — work orders, vendors, SLA clocks on the rental assets.
- Tenant — own lease, payment history, receipts, maintenance requests.

Operating assumptions (Gulf / Egypt norms)
- Rent demanded monthly on the lease anniversary, with a post-dated cheque schedule
  alongside: 4 quarterly cheques in the UAE and Saudi, 12 monthly or 6 semi-annual
  on some leases; Egypt on quarterly transfers or annual in advance.
- Security deposit one month (two in Egypt), held for the term.
- Service charges per sqm per year on the owner statement, not charged to the tenant.
- Management fee 5% of collected income (6-7% for third-party owners).
- Notice 60 days residential, 90 commercial; renewals flagged 90 days out.
- Development payment plan: 10% booking, 10% on contract, 15% on structure, 65% on
  handover (5/10/15/70 on the two newest reservations).
- Construction: interim payment certificates certified monthly; retention 5-10% on
  subcontracts; cost to complete = budget cost less cost to date.
- Brokerage commission: 2% on sales, 5% on leases; agent share 45-50%.
- Intercompany: the construction arm bills the development arm for the three internal
  projects. Development carries that as WIP capitalised, not as an expense, so its
  card shows a trading margin; group totals are the sum of the three verticals with
  intercompany shown plainly rather than netted. This is the one accounting call to
  confirm.
- No VAT, no Ejar or rent-registry integration, no FX conversion.

Deliberate limits (stated in the app)
- Front-end only: no server, no database, no authentication. Role rules, the access
  log and approvals are enforced in the browser, so they show the design rather than
  protect anything. Going live is a separate piece of work.
- All buildings, units, buyers, tenants, owners, vendors, agents and figures are
  dummy. No network calls are made at all.
- Not production-ready and not described as secure anywhere.
