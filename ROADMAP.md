# Blokpakt Product Roadmap

## Purpose

This file is the source of truth for product rules that must survive UI iteration and guide future backend work. Read this file before changing booking, routing, contractor selection, reviews, payments, or database design.

The [product basis](PRODUCT_BRIEF.md) records the owner-approved identity and
the boundaries for the public offline helper and local owner notebook.

## Current Phase: Demo Marketplace + Guarded Service-Request Pilot

- Marketplace workflows use local mock data and browser-only interactions. Email
  sign-in is connected to Supabase Auth, subject to redirect and email-delivery
  configuration on the deployed site.
- The owner approved a US pilot and delegated the first launch scope: real
  requests, private customer records, and operator-led review, with manual quotes
  and no online payments. The city/coverage and contractors are not established.
  Do not claim a live deployment before setup and real-account checks pass.
- The connected booking, tracking, provider and add-on demo uses tab-scoped `sessionStorage`. Saved jobs, route acceptance, photos, and add-on decisions survive reloads in the same tab, but are not shared between devices or browser tabs.
- The booking, tracking, field, and admin screens exist to validate the user experience, not to process real work.

### Real Service-Request Pilot

- Read [the story](README.md#our-story) and [AI product guidance](AGENTS.md):
  Blokpakt is a home-services marketplace, never a trading/investment platform.
- Apply the additive second migration and follow [pilot setup](supabase/PILOT_SETUP.md).
  New requests start paused; an operator must activate intake and supported services.
- `/request-service`, `/requests`, and `/ops` use Supabase, not demo stores.
  A verified customer creates a request; ownership and an explicit admin allowlist
  govern reads. Browsers cannot write tables or promote themselves directly.
- An initial request is not a confirmed booking. Review coverage, contractor
  availability, and customer agreement manually before recording a USD quote/date.
  All operator updates are customer-visible and audited; conflicting edits fail.
- Customers can cancel unconfirmed requests. The operator handles confirmed work.
  No real charges, provider assignment APIs, evidence uploads, or automatic mail
  notifications are added by this pilot.
- `VITE_ENABLE_LIVE_REQUESTS=true` switches `/book`, `/track`, and `/admin` to the
  pilot after deployment checks. Default false preserves the existing demo.
  Marketing prices/providers and other demo screens are not automatically made live.

### Commercial Validation Decision

- Start with manually coordinated batches in one operator-confirmed service area
  and one service category. Select these only after verifying demand and provider
  availability; neither is established by this decision.
- Prioritize sustainable economics per completed job before subscriptions. Keep
  homeowner, HOA, and contractor subscriptions deferred. Existing Premium screens
  remain demonstrations, not paid entitlements or a subscription launch.
- Use a 10% household batch discount and a 5% provider commission only as initial
  modeling hypotheses, not published rates, automatic deductions, or guarantees.
  Two or more homes on the same street requesting the same service are candidates
  for coordination, not sufficient evidence of savings. Confirm compatible timing,
  scope, and provider-approved pricing manually before customer agreement.
- Do not add a customer surcharge to this initial model. Any later fee structure
  requires explicit approval and transparent total prices before agreement.
- Model provider proceeds after commission and job costs, and divide by all
  associated work, setup, and travel hours. Track total proceeds as well as hourly
  earnings; less travel does not imply less on-site labor or replacement work.
- Model platform contribution as fee revenue minus payment/payout fees, direct
  coordination and support labor, and expected refund/dispute costs. Include
  acquisition and fixed overhead when assessing business profitability. Do not
  label the amount remaining after card processing as net profit.
- Record quoted versus actual scope, price, batch size, work/travel time, costs,
  cancellations, and repeat demand for completed pilot work in approved private
  operational records, never public demo stores. Separate estimates from actuals.
- Expand only after repeated completed batches show customer savings, provider
  willingness and viable earnings, and positive platform contribution including
  coordination labor. Reprice or pause if these conditions are not met; do not
  subsidize guaranteed discounts to make the model appear successful.
- This decision enables no collection of fees, online payments, automatic
  dispatch, AI features, discount guarantees, or guaranteed arrival windows.
  Payment operations remain a separately approved implementation after stable
  booking and routing. No website behavior changes are authorized by this section.

### Free Home Planner and Local Owner Planning

- `/home-planner.html` is an optional, free Home & Time Planner linked from the
  homepage and footer. It helps with manual everyday spending/time estimates,
  not investments, banking, financial services, or actual service quotes.
- Keep its HTML, CSS, JavaScript, icons, and SVG illustration self-contained.
  It must work when downloaded and opened directly, without analytics, CDNs,
  chart services, backend calls, or an account. An explicit website link may
  leave the tool but must not carry financial inputs.
- Examples are labeled and relative to the local date. Browser-local data and
  confirmed JSON backups stay separate from live requests and demo records.
  Currency changes relabel, not convert; projections are not guarantees.
- The separate root `owner-workspace.html` is offline-only planning, not a
  protected admin system. Do not include it in the public build or navigation.
  Do not store real customer records, credentials, or secrets in local notebooks.
- The owner approved an editable **draft** sequence of 0, 10, 50, 100, and 500
  verified pilot households, with each proposed feature/focus below its number.
  Zero is the planning origin, not a claim of zero real users. The observed count
  remains unknown until the owner supplies a dated, sourced aggregate locally.
- Milestones do not launch functionality or override the commercial-validation
  gates above. Repeated completed work, provider economics, support capacity,
  permissions, and explicit approval matter more than raw audience size.
- Owner tasks and due-date reminders remain local. No email, push, automatic
  feature delivery, advertising spend, campaign tracking, or new business model
  is enabled by these tools. See the [product basis](PRODUCT_BRIEF.md#5-growth-from-zero-a-draft-not-automatic-unlocks)
  for the proposed focus at each threshold.

### Email Sign-In

- `/login` sends real email links; `/auth/callback` exchanges a PKCE code once
  per mounted callback and returns to the account screen. Use the same browser
  to request and open the link. Errors must not be presented as success.
- Keep login optional for the marketplace demo. Signed-in users see their email
  and can sign out, but demo data remains local and is neither migrated nor
  protected by authentication. Never use real customer records in the demo.
- No client-selected role or sign-in grants provider approval or admin access.
  The initial SQL browser-write and evidence restrictions stay in place. Separate
  request RPCs add only the guarded pilot operations described above.
- Verify Supabase Site URL, exact callback allowlist, email delivery, and
  deployment public environment variables before inviting real users.

### Supabase Foundation

- Apply `supabase/migrations/202610150001_marketplace_foundation.sql` once to the new project using the SQL Editor. It creates seven RLS-protected tables and a locked private evidence bucket. It does not import browser demo records.
- Customer-facing booking will not require a password or a separate registration form. Email magic-link verification will establish an internal Supabase Auth identity before allowing private order access. "Guest booking" does not mean anonymous access to addresses or photos.
- Providers must authenticate and receive operator approval. No client can grant approval, set prices, claim work, change status, or create bookings directly in this foundation.
- Customers can read only their own bookings. Approved providers can read exact addresses only after their assigned route is accepted. Customer contact details are separate and unavailable to providers.
- Service IDs match the prototype, but live services start inactive. Prices, currency, geography, service coverage and scheduling rules must be configured for the pilot; current demo prices are not imported.
- Direct browser writes and evidence uploads/downloads are intentionally locked until a later migration adds verified operations. Route acceptance, street/zone validation, transition guards, mandatory photo completion, Premium checks, add-ons and reviews are not live APIs yet.
- The service capability, route/service/date, six-stop, nonnegative-money and ownership constraints are a starting foundation, not a substitute for the remaining business-rule APIs.
- Initial rollout: passwordless customer access, approved provider access, operator-assisted dispatch, and then cross-device booking tests. No AI or real payments in this phase.

### Connected Customer / Provider Demo

1. Create a booking at `/book`, open its tracking link, then switch to `/field`.
2. New jobs are grouped by normalized street, ZIP, service, requested date/window, and preferred provider. Each block holds at most six stops. Smaller blocks remain acceptable for testing a low-volume marketplace; this is not geofencing, drive-time optimization, or AI.
3. Accepting a block claims every stop together. Accepted blocks are closed to additional bookings. Work advances in booking order, not an optimized navigation order.
4. Mark arrival, save before and after photos, and complete each stop. Both photos are required. JPEG, PNG and WebP files under 1 MB each are supported; browser storage errors are shown rather than treating a failed save as success.
5. Fixed-price extras remain pending until approved from the matching customer's tracking page. Only approved extras count toward demo earnings.
6. Use the customer-view link to inspect the same booking, progress, and photos. Unknown booking codes show an error, never another customer's sample booking.
7. Prices and provider earnings are illustrative, not negotiated wholesale rates. Cashout is a preview, available only after all accepted jobs are completed; no money moves. Issue reporting remains a page-local preview, not an actual support submission.

### Management and Feature-Demand Demo

- `/admin` defaults to Management, with connected demo record counts, searchable
  lists, internal notes and follow-up flags. Existing operations mockups remain
  separate sample tabs; do not mix their fixture KPIs with connected records.
- Provider applications submitted through `/join` enter a local review queue.
  "Reviewed" is an administrative demo label, not approval or authorization.
- Homepage feature tests must state that their functionality is unavailable.
  They may record locally opted-in interest but must not imply successful booking,
  enrollment, payment, or a launch commitment.
- Count visible views separately from clicks. Deduplicate impressions and clicked
  views per mounted button, keep raw repeat clicks separately, show no CTR for zero
  views, and never present a small demo sample as proven demand or guaranteed CTR.
- Management and feature metrics remain tab-local. Do not expose Supabase records
  through this unauthenticated demo or change database policies to make it live.
  Production requires verified admin access, scoped data APIs, appropriate
  analytics consent, and server-side aggregation before rollout.

The asset-light model does not require owned vehicles or AI. A 20% cost reduction is a business target to validate in a pilot, not a measured result or a product guarantee. Live scheduling, provider identity/eligibility, secure photo storage, payments, and customer notifications remain backend work.

### Service-First Validation

- Start with one small area, one service, and a clear manual coordination offer:
  group similar household needs, obtain clear provider quotes, and coordinate
  dates agreed by both sides. This plan does not establish coverage or supply.
- Test willingness to pay and measure coordination time and costs. Agree any
  coordination fee, who pays it, and cancellation terms in advance; this does not
  enable online payments or establish existing revenue.
- Consider niche software only when workflows recur and customers want
  self-service, reusable templates only after practical repeatable results, and
  APIs or AI wrappers only with an identified buyer and a specific problem.
- These are conditional future tools, not available products, launch commitments,
  or a change from Blokpakt's home-services marketplace identity.

## Marketplace Rules

### Service and Batch Pricing

1. Customers can browse Lawn Care, Gutter Cleaning, Pressure Washing, and Snow Removal.
2. Each service has a solo rate and a street batch rate.
3. The street batch rate unlocks when two or more homes on the same street book the same service.
4. The UI must clearly show the savings between the solo rate and the street batch rate.
5. Service details must show what is included and what is usually not included.

### Contractor Supply and Radius

1. Contractor availability must be determined by service coverage, provider-defined service zones, and API-calculated drive time from the customer.
2. The marketplace should display enough supply for early-stage social proof.
3. Mock contractor distances must be realistic and may range up to 14 miles; this is a UI presentation rule, not the production routing constraint.
4. Example distances: 2.4 mi, 8.1 mi, and 13.5 mi.
5. Contractor cards show initials, name, rating, completed job count, and distance.
6. A Block Captain may receive a visible badge.

### Free and Premium Customers

1. Free customers are auto-routed to a suitable contractor.
2. Free customers cannot select a specific contractor.
3. For free customers, contractor cards are view-only and must not render selection arrows or clickable controls.
4. Free customers should see this message near the contractor list: "Upgrade to Blokpakt Premium to hand-pick your pro and get priority routing."
5. Free customers proceed through the normal booking flow with the main "Next: Property details" button.
6. Premium customers can select a specific contractor.
7. Premium contractor cards are interactive and display a selection arrow.
8. Premium customers see a "Diamond Member" badge in the contractor and review experience.
9. The current UI prototype enables Premium mode with `?premium=true` on the booking URL. Replace this with an authenticated entitlement check when backend work begins.

### Reviews and Evidence

1. Customers can submit service reviews after a completed job.
2. Any rating below 4 stars requires an issue tag and at least one photo as supporting evidence before it can be submitted.
3. Reviews should remain linked to a completed booking, customer, contractor, and service.
4. Review evidence must be stored separately from the review record and protected from public modification.

## Future Backend Requirements

### Core Data Models

Create persistent models for:

- Users and customer profiles
- Premium membership or entitlement status
- Contractors and contractor service coverage
- Contractor service areas and coordinates
- Services and pricing
- Street batches
- Bookings and appointment status
- Contractor assignments and auto-routing decisions
- Reviews and review evidence
- Optional provider add-on requests

### Data Integrity Rules

1. A booking must reference one customer, one service, and one address.
2. A contractor assignment must reference an eligible contractor who supports the requested service.
3. Contractor selection is permitted only when the customer has an active Premium entitlement.
4. Auto-routing must assign a qualified contractor for free customers.
5. Contractor search must enforce provider service zones and an API-calculated drive-time limit. Do not use a fixed straight-line radius for production routing.
6. Batch eligibility must use normalized street and service values, not display text alone.
7. A rating below 4 stars must be rejected if no issue tag or evidence record exists.

### Future API Boundaries

When backend work starts, introduce authenticated APIs for:

- Service and contractor availability
- Premium entitlement lookup
- Booking creation and status updates
- Auto-routing and Premium contractor selection
- Batch creation and batch eligibility
- Review submission and photo-evidence upload

Do not trust price, Premium status, contractor eligibility, distance, review rating, or evidence requirements sent by the client. Validate all of them on the server.

### In-App Messaging and Notifications

1. Add authenticated, booking-scoped in-app messaging between a customer and the assigned contractor. Do not expose either party's raw phone number.
2. When a new message is received while the chat is open, show it in the conversation and announce it to assistive technology.
3. Offer an optional incoming-message sound. It must be off until the user has interacted with the site, respect a persistent mute preference, and never play for messages sent by the current user.
4. Do not play sounds when the browser tab is hidden. Use a browser or push notification instead when the user has explicitly granted permission.
5. Store the notification preference per authenticated user and provide a visible setting to turn the sound on or off.
6. The messaging service must enforce booking membership server-side, rate-limit sends, retain an audit trail, and prevent a contractor or customer from accessing conversations outside their own booking.

## Implementation Sequence

1. Finalize all UI layouts and interaction states using mock data.
2. Design SQL schema and migrations from this document.
3. Add authentication and user profiles.
4. Add contractor coverage, distance queries, and Premium entitlement checks.
5. Add booking, batch, and assignment workflows.
6. Add reviews and required evidence validation.
7. Add payments only after booking and routing are stable.

## Prompt for Future Backend Work

> Read `ROADMAP.md` before making changes. Treat it as the product source of truth. Propose the database schema and migrations for the requested feature, including validation for all applicable business rules.