# Asset Technologies Website

Multi-page, SEO-ready website for Asset Technologies, rebuilt from the Bento HTML template with
Next.js (App Router), TypeScript and Tailwind CSS v4.

## Stack

Next.js 15 · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide React ·
React Hook Form + Zod · MongoDB/Mongoose · Plus Jakarta Sans (`next/font`)

## Requirements

- Node.js 18.18 or newer (20+ recommended)
- A MongoDB database (MongoDB Atlas free tier works) for storing enquiries

## Installation

```bash
npm install
cp .env.example .env.local   # then fill in the values
```

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGODB_URI` | Yes, for forms | MongoDB connection string. Without it the forms return an error instead of pretending to succeed. |
| `MONGODB_DB` | No | Database name (defaults to the one in the URI). |
| `NEXT_PUBLIC_CONTACT_EMAIL` | No | Public contact email. Hidden on the site until set. |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical domain. Defaults to `https://assettech.in`. |

Never commit `.env.local`. Add the same variables in Vercel under **Project → Settings → Environment Variables**.

## Development

```bash
npm run dev         # http://localhost:3000
npm run typecheck   # TypeScript check
npm run build       # production build
npm run start       # run the production build
```

## Deployment (Vercel)

1. Push the project to a Git repository and import it in Vercel (framework: Next.js, no custom settings).
2. Add the environment variables above.
3. Deploy. In MongoDB Atlas, allow Vercel's outbound access (Network Access → `0.0.0.0/0`, or use a Vercel integration).
4. Submit `https://assettech.in/sitemap.xml` in Google Search Console.

## Routes

`/` · `/products` · `/products/[category]` (computing, components, servers-storage, networking, peripherals) ·
`/solutions` · `/solutions/[slug]` (8 solutions, including it-infrastructure, network-security, cloud-data-centre) ·
`/about` · `/contact` · `/request-quote` · `POST /api/enquiry` · `/sitemap.xml` · `/robots.txt`

Category and solution routes are statically generated from the data files; unknown slugs return the 404 page.

## Project structure

```
src/
  app/            routes, layouts, sitemap, robots, API route
  components/
    layout/       Navbar, Footer, ThemeToggle, ThemeScript
    home/         homepage sections
    products/     ProductCatalogue (search + filters), ProductCard
    solutions/    SolutionCard, ProcessSteps
    contact/      EnquiryForm (contact + quote)
    ui/           Button, Reveal, Breadcrumbs, MediaPanel, JsonLd, CTA banner
  data/           company, products, solutions, navigation, enquiry options
  lib/            seo, validations (Zod), mongodb, rate limit, models/Enquiry
  types/          shared TypeScript interfaces
public/images/    website images
```

## Editing content

- **Products / solutions:** edit `src/data/products.ts` and `src/data/solutions.ts`. Pages, navigation, sitemap and filters update automatically.
- **Company details:** `src/data/company.ts`.
- **Images:** copy files into `public/images/` and set the `image` field on a category or solution. Until then an icon panel is shown (`MediaPanel` uses `next/image` when an image is set).
- **Partner and client logos:** add confirmed entries to `partners` / `clients` in `src/data/company.ts`. The logo walls stay hidden while those arrays are empty.
- **Colours:** CSS variables at the top of `src/app/globals.css` (royal blue, red accent, navy, light/dark values).

## Things to confirm before launch

- **Contact email.** The template shows `info@assettechnilogies.co.in`, which looks misspelled and does not match `assettech.in`. It is intentionally not hard-coded; set `NEXT_PUBLIC_CONTACT_EMAIL` once confirmed.
- **Phone, business hours, social links.** None were provided, so none are shown. Add them in `src/data/company.ts` when verified.
- **Photography.** No image assets were supplied, so product and solution visuals are icon panels.
- **Enquiry notifications.** Enquiries are saved to the `enquiries` collection in MongoDB; no email notification is sent. Add an email service if the team needs alerts.
- **Rate limiting.** The limiter in `src/lib/rateLimit.ts` is in-memory and per serverless instance. Use a shared store (e.g. Upstash Redis) for strict limits.

## Features

- Floating responsive navbar with Products/Solutions dropdowns, mobile menu, active states and light/dark toggle
- Theme preference persisted in `localStorage`, system preference detected, no flash on load
- Product search and category filtering; product data kept in data files (no invented prices, stock, specs or brands)
- Contact and quote forms with validation, loading, success and error states, honeypot, sanitisation and rate limiting
- Per-route metadata, canonical URLs, Open Graph/Twitter tags, breadcrumbs, JSON-LD, dynamic sitemap, robots
- Reduced-motion support; animation limited to scroll reveal, hover effects and menu transitions
