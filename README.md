# Travel Unbounded

## Overview

A small production-style website for Travel Unbounded, built for the Full Stack Web Developer
(Phase 1) assignment. Showcases India and international destination packages, tells the company
story, and captures travel enquiries through a booking form that validates on both client and
server, persists to MongoDB, and confirms back to the user.

## Tech Stack

- Next.js 14 (App Router)
- React 18
- Tailwind CSS
- MongoDB Atlas + Mongoose
- Deployed on Vercel

## Features

- Responsive home page with hero, India destinations, and International destinations sections
  (5 cards each, static data)
- About page with company story, three office locations, and a "why choose us" section
- Contact page with a booking enquiry form: full name, country code + contact number, email,
  future-dated travel date, number of people, hotel category, optional children count
- Client-side validation with inline field errors, plus independent server-side validation on
  the API (a request that skips the client can't skip this)
- Loading state ("Submitting...") with the submit button disabled to prevent double submits, a
  proper inline success confirmation (no `alert()`), and a clear inline error state
- MongoDB persistence via a cached Mongoose connection (`lib/mongodb.js`) — no new connection
  opened per request
- Basic per-page SEO metadata (title + description)

## Project Structure

```
app/
  layout.js            root layout, fonts, nav/footer
  page.js              home page
  about/page.js         about page
  contact/page.js       contact page (renders BookingForm)
  api/enquiry/route.js  POST /api/enquiry, GET /api/enquiry
components/            Navbar, Footer, Hero, DestinationCard, DestinationSection,
                        BookingForm, WhyChooseUs, OfficeLocations, CtaBanner
data/destinations.js   static India + international destination data
lib/mongodb.js         cached Mongoose connection helper
lib/validateEnquiry.js shared server-side validation logic
models/Enquiry.js      Mongoose schema for a saved enquiry
```

## Local Setup

```
npm install
npm run dev
```

Open http://localhost:3000. The site renders without a database; only submitting the enquiry
form requires `MONGODB_URI` to be set.

## Environment Variables

Copy `.env.example` to `.env.local` and fill in a MongoDB Atlas connection string:

```
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/travel-unbounded?retryWrites=true&w=majority
```

`.env.local` is git-ignored — never commit real credentials.

## API

`POST /api/enquiry`

Validates the payload server-side (full name, country code, phone format, valid email, future
travel date, people ≥ 1, children ≥ 0, hotel category in `Standard | Deluxe | Luxury`), saves it
with a `createdAt` timestamp, and returns:

- `201` — `{ success: true, message, id }`
- `400` — `{ success: false, message, errors }` (validation failure)
- `500` — `{ success: false, message }` (database/server failure)

`GET /api/enquiry` (bonus, optional) — returns all stored enquiries, newest first. Not wired up
to any admin UI in this phase.

## Deployment

1. Push this repo to GitHub.
2. Import it into Vercel.
3. Add the `MONGODB_URI` environment variable in the Vercel project settings.
4. Deploy, then submit a real enquiry on the live URL and confirm the record in Atlas.

Production URL: _add after deploying_
GitHub: _add repo link_

## Assumptions & Features Skipped

- **Placeholder images**: destination photos use stable seeded `picsum.photos` URLs so the
  build never has a broken link. Swap `data/destinations.js` → `image` fields for real
  Unsplash/Pexels photos (search terms are already listed in the assignment) before final
  submission — this is a content swap, not a code change.
- **Destination of interest**: added an optional field on the enquiry form (auto-filled when
  someone clicks "Enquire" on a destination card) and to the `Enquiry` schema. Not in the
  assignment's required field list, but it's the kind of detail a real travel expert would want
  on the lead, and it degrades gracefully (optional, blank by default).
- **No destination detail pages, admin dashboard, auth, or payments** — explicitly out of scope
  for Phase 1 per the assignment.
- **GET /api/enquiry** is implemented (bonus) but has no `/admin` UI in front of it yet, since
  that's optional and admin tooling is called out as Phase 2 scope.
- **Phone validation** accepts 7–15 digits with optional spaces/dashes, checked separately from
  the country code — deliberately permissive since real international phone formats vary widely
  and the assignment doesn't specify a stricter library requirement.
