# lanthaacestate — Real Estate Portfolio Website

A premium real-estate development & investment portfolio site built with
**Next.js 16** (App Router, Turbopack, React Compiler), **TypeScript**,
**Tailwind CSS v4**, and **Framer Motion**.

## Stack

- **Next.js 16** — App Router, Server Components, `next/image`, file-based
  routing, React Compiler enabled.
- **React 19**
- **Tailwind CSS v4** — design tokens defined in `src/app/globals.css` via
  `@theme` (navy / orange / paper palette, Fraunces + Plus Jakarta Sans
  typography, shadows, radii, motion easing).
- **Framer Motion** — scroll reveals, animated counters, page/menu
  transitions, testimonial slider.
- **lucide-react** — icon set.

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

### Other scripts

```bash
npm run build   # production build
npm run start   # run the production build
npm run lint    # ESLint (flat config via eslint-config-next)
```

> **Note on fonts:** the project uses `next/font/google` (Fraunces + Plus
> Jakarta Sans), which fetches font files from Google Fonts at build time.
> This requires the build machine to have outbound internet access to
> `fonts.googleapis.com` / `fonts.gstatic.com` — this is the case for any
> standard Next.js project and works out of the box on Vercel, most CI
> providers, and any machine with normal internet access.

## Project Structure

```
src/
├── app/                     # App Router routes
│   ├── layout.tsx           # Root layout — fonts, Navbar, Footer, metadata
│   ├── page.tsx              # Home
│   ├── about/
│   ├── portfolio/
│   │   └── [slug]/           # Portfolio project detail pages
│   ├── properties/
│   │   └── [slug]/           # Property detail pages
│   ├── services/
│   ├── blog/
│   │   └── [slug]/           # Blog post detail pages
│   ├── testimonials/
│   ├── contact/
│   ├── not-found.tsx          # Custom 404
│   └── globals.css            # Design tokens, base styles, "Blueprint" motif
├── components/
│   ├── layout/                # Navbar, Footer, Logo
│   ├── sections/              # Page-level sections (heroes, CTAs, grids…)
│   ├── cards/                 # PortfolioCard, PropertyCard, BlogCard, etc.
│   └── ui/                    # Button, Container, SectionHeading, Reveal,
│                               # AnimatedCounter, Badge, Icon
├── data/                       # Typed content — company info, services,
│                               # portfolio, properties, blog, testimonials,
│                               # navigation, image catalogue
├── lib/                        # cn(), formatNumber()
└── types/                      # Shared TypeScript interfaces
```

## Content & Images

All site content (company info, services, portfolio projects, property
listings, blog posts, testimonials) lives in `src/data/*.ts` as typed
objects — update these files to change the content without touching any
components.

**Images are placeholders from Unsplash**, centralised in
`src/data/images.ts`. Before shipping to production:

1. Replace each entry in `src/data/images.ts` with your own licensed
   photography (local files in `/public/images/...` or your CMS/CDN URLs).
2. If you switch to local images, you can remove the `images.unsplash.com`
   entry from `images.remotePatterns` in `next.config.ts`.

## Design System

The visual identity is a navy / white / orange palette with a recurring
**"Blueprint"** motif (faint architectural grid backgrounds, orange
corner-bracket frames, drafting-style eyebrow labels) that ties every page
together. All of this is defined as reusable tokens and utility classes in
`src/app/globals.css`:

- `--color-navy-*`, `--color-orange-*`, neutrals (`paper`, `mist`, `slate`,
  `line`)
- `--font-display` (Fraunces) / `--font-sans` (Plus Jakarta Sans)
- `.bp-grid`, `.bp-grid-light`, `.bp-frame`, `.bp-eyebrow`, `.bp-mark`
- `--ease-premium`, `--shadow-card`, `--shadow-lifted`, `--radius-card`

## Pages

| Route                | Description                                                                                            |
| -------------------- | ------------------------------------------------------------------------------------------------------ |
| `/`                  | Hero, stats, about preview, featured portfolio, "Why Choose Us", testimonials slider, latest blog, CTA |
| `/about`             | Company story, stats, "What You Expect", why choose us, CTA                                            |
| `/portfolio`         | Filterable grid of all projects                                                                        |
| `/portfolio/[slug]`  | Project detail — overview, gallery, project facts                                                      |
| `/properties`        | Filterable listings (type / location / status)                                                         |
| `/properties/[slug]` | Property detail — specs, features, gallery, enquiry CTA                                                |
| `/services`          | Detailed breakdown of each service offering                                                            |
| `/blog`              | Article grid                                                                                           |
| `/blog/[slug]`       | Article detail + related posts                                                                         |
| `/testimonials`      | Full testimonial grid                                                                                  |
| `/contact`           | Contact form, contact details, working hours, map                                                      |

## Accessibility & Motion

- Honors `prefers-reduced-motion` (animations/transitions are disabled).
- Visible focus states (`:focus-visible`) using the orange accent.
- Semantic landmarks, `aria-label`s on icon-only controls, and breadcrumb
  navigation on every interior page.
