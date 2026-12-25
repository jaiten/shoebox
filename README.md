# Shoebox Investments Inc.

**Strategic Private Equity & Real Assets**

A premium private equity and asset management website for Shoebox Investments Inc. — a firm specialising in real estate partnerships, private lending, MSP/technology roll-ups, AI and venture capital, and advisory work across Canada and the United States.

It is a single scrolling page that behaves like a multi-page site: every section has its own URL.

---

## Tech Stack

| Layer      | Technology                                  |
|------------|---------------------------------------------|
| Frontend   | React 19, TypeScript, Vite 6                |
| Styling    | Tailwind CSS v4, custom design system       |
| Animation  | Motion (Framer Motion) v12                  |
| Icons      | Lucide React                                |
| Backend    | Express.js (Node.js)                        |
| Build      | Vite (frontend) + esbuild (server)          |

---

## Design System

The brand uses a **deep forest green × champagne gold** palette:

| Token          | Hex       | Usage                                    |
|----------------|-----------|------------------------------------------|
| Forest         | `#1A3929` | Primary brand colour — buttons, headings |
| Forest Deep    | `#0E2116` | Dark section backgrounds (Hero, Ethos)   |
| Forest Mid     | `#2D5A40` | Hover states, overlays                   |
| Forest Pale    | `#F3F9F4` | Subtle section tint (About, Contact)     |
| Gold           | `#C4A25A` | Accent — labels, borders, highlights     |
| Gold Light     | `#D4B472` | Hover gold, shimmer effect               |

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+

### Installation

```bash
npm install
```

### Environment Variables

Copy `.env.example` and fill in any required values:

```bash
cp .env.example .env
```

| Variable | Default | Description                      |
|----------|---------|----------------------------------|
| `PORT`   | `3000`  | Port for the Express server      |

### Development

```bash
npm run dev
```

Starts the Express server with Vite middleware. HMR is enabled.  
Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build   # Compile frontend + server
npm start       # Serve built files
```

### Type Check

```bash
npm run lint    # TypeScript type-checking (no emit)
```

---

## Project Structure

```
shoebox-investments/
├── index.html              # HTML entry point + SEO meta
├── server.ts               # Express server (dev + prod)
├── vite.config.ts          # Vite configuration
├── src/
│   ├── main.tsx            # React app mount
│   ├── App.tsx             # Root component + scroll logic
│   ├── index.css           # Tailwind v4 + custom theme
│   ├── types.ts            # TypeScript interfaces
│   ├── data.ts             # Static content data
│   ├── routes.ts           # Route table: path ↔ section, per-page title/meta
│   ├── useSectionRouting.ts# History API wiring + scroll-spy
│   ├── assets/             # SVG logo + images
│   └── components/
│       ├── Header.tsx      # Fixed nav with scroll progress
│       ├── Hero.tsx        # Full-screen hero + stats strip
│       ├── About.tsx       # Foundation overview
│       ├── BentoFocus.tsx  # Strategic focus grid
│       ├── Portfolio.tsx   # Projects + MSP/AI/startup investments
│       ├── PrivateLending.tsx     # Lending terms & the two entry paths
│       ├── LendingApplication.tsx # Short-term lending application form
│       ├── Advisory.tsx    # Mentoring & consulting
│       ├── Ethos.tsx       # Core principles
│       ├── ContactForm.tsx # Partnership inquiry form
│       └── Footer.tsx      # Footer + legal disclosures
├── public/
│   ├── sitemap.xml         # Generated from routes.ts
│   └── robots.txt
├── vercel.json             # SPA rewrites so /projects etc. load directly
└── dist/                   # Built output (git-ignored)
```

---

## Routing

The site is one scrolling document, but each section has a real, shareable URL.
Loading `/private-lending` directly scrolls straight to that section; scrolling
rewrites the address bar; Back and Forward work; and `document.title`, the meta
description, and the canonical link follow the active section.

| Path               | Section                                      |
|--------------------|----------------------------------------------|
| `/`                | Hero                                         |
| `/focus`           | What we do — the four verticals plus advisory |
| `/about`           | Why Shoebox                                  |
| `/projects`        | Current real estate projects                 |
| `/investments`     | MSP & MSSP, AI technologies, startups        |
| `/private-lending` | Lending terms and entry paths                |
| `/apply`           | Short-term lending application               |
| `/advisory`        | Advisory & mentoring                         |
| `/philosophy`      | Investment philosophy                        |
| `/contact`         | General inquiry form                         |

Routes live in [`src/routes.ts`](src/routes.ts) — add an entry there (in the same
order the sections appear in `App.tsx`) and the nav, scroll-spy, sitemap, and
per-route metadata all follow. Unknown paths fall back to `/`.

Deep links need the server to serve `index.html` for non-asset paths.
[`vercel.json`](vercel.json) handles production; `server.ts` already does the
same locally.

---

## API

### `POST /api/inquiry`

Submit a partnership inquiry. Both `/contact` and `/apply` protect this request with
[Vercel BotID](https://vercel.com/docs/botid/get-started) in Basic mode (free).
The browser initializes the challenge before either form submits, and the API
verifies the result before sending mail. No additional CAPTCHA keys are needed.
Keep Vercel OIDC enabled; production delivery is intentionally fail-closed if
verification is unavailable. Non-Vercel production hosting would require a
supported verifier; local development uses the SDK's development behavior.

Before merging this change: deploy an isolated Vercel preview with a **test**
recipient (never the production lead inbox); submit one invented general inquiry
and one invented lending application in a normal browser, and confirm each
arrives once. Confirm that an unverified request to the preview yields a 403
and no notification. If verification returns 503, inspect BotID/OIDC and do not
promote the preview. Run `npm test`, `npm run lint`, and `npm run build` locally;
these checks mock the verifier and mail provider, so they do not establish a
live Vercel challenge or delivery result. Review BotID traffic after rollout.


**Request body:**

```json
{
  "name": "Jane Smith",
  "company": "Acme Capital",
  "email": "jane@acme.com",
  "opportunityType": "Real Estate",
  "message": "Interested in a JV on a Vancouver land assembly…",
  "details": {
    "Loan amount requested": "CAD $750,000",
    "Security offered": "Second mortgage"
  }
}
```

`opportunityType` must be one of `Business Financing`, `Private Lending`,
`Real Estate`, `MSP/Technology`, `Other Investment`, or `Advisory/Consulting`.

`details` is optional (used by the lending application) — up to 24 label/value
rows, appended to the notification email.

**Response:**

```json
{ "success": true, "message": "Inquiry received. Our team will review your submission and follow up directly." }
```

---

## License

SPDX-License-Identifier: Apache-2.0
