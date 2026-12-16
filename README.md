# Monetunes – Hero Section Rebuild

A responsive, production-ready rebuild of the hero section of [monetunes.com](https://www.monetunes.com/), made with React, Vite, Tailwind CSS and Framer Motion.

![Desktop screenshot](docs/screenshots/desktop-1440.png)

| Tablet | Mobile | Mobile menu |
| --- | --- | --- |
| ![Tablet](docs/screenshots/tablet-768.png) | ![Mobile](docs/screenshots/mobile-375.png) | ![Mobile menu](docs/screenshots/mobile-375-menu.png) |

## What is included

- **Navigation bar** with the live site's links, a "Use Cases" dropdown, the "Free Royalty Calculator" link, "Book a demo", "Sign in" and "Sign up". Below 1280px it folds into a full-screen menu.
- **Headline, description and estimate form**, with the same three steps as the live site: artist name or Spotify link, then email, then a confirmation.
- **Hub graphic**: PRS, GEMA, SACEM, ASCAP, JASRAC and "200+" linked to the Monetunes hub, with the same royalty "pulse" timing as the live site.
- **"We reconcile across 200+ societies" strip**: a logo marquee that loops and pauses when you hover over it.
- **"Book a demo" pop-up** that opens the Monetunes Cal.com booking page, like the live site.

Fonts, colours, sizes and spacing were taken from the live site's own stylesheet (Inter, `#0A0A0A` background, brand red `hsl(351 78% 47%)`, 72px / 800 weight headline with `-0.025em` letter spacing, `max-w-7xl` container).

## Tech stack

| Tool | Why it is used |
| --- | --- |
| [React 19](https://react.dev/) | Components and state |
| [Vite 8](https://vite.dev/) | Dev server and production build |
| [Tailwind CSS 4](https://tailwindcss.com/) | Styling with design tokens set in `src/index.css` |
| [Framer Motion](https://motion.dev/) | Entrance animations, menu transitions, button tap feedback, gentle float |
| [Lucide React](https://lucide.dev/) | Icons (search, chevron, menu, close, check, loader) |

There are only four runtime dependencies. The Inter font is self-hosted from `public/fonts`, so there are no third-party requests on load.

## Getting started

You need [Node.js](https://nodejs.org/) 20.19 or newer (22 LTS recommended).

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (opens on http://localhost:5173)
npm run dev
```

## Production build

```bash
# Build an optimised version into the dist/ folder
npm run build

# Preview the production build locally (http://localhost:4173)
npm run preview
```

## Project structure

```text
monetunes-hero/
├── public/
│   ├── fonts/                 # Self-hosted Inter variable font (Latin) + licence
│   ├── favicon-32.png
│   ├── apple-touch-icon.png
│   └── robots.txt
├── src/
│   ├── assets/
│   │   ├── brand/             # Monetunes logo and mark (WebP)
│   │   └── societies/         # Society logos for the hub graphic and the marquee
│   ├── components/
│   │   ├── Navbar.jsx         # Header, desktop links, scroll style, menu toggle
│   │   ├── UseCasesMenu.jsx   # Desktop "Use Cases" dropdown
│   │   ├── MobileMenu.jsx     # Full-screen menu below 1280px
│   │   ├── Logo.jsx
│   │   ├── Hero.jsx           # Layout, headline and description
│   │   ├── RoyaltyForm.jsx    # Artist → email → confirmation flow
│   │   ├── HeroVisual.jsx     # Animated hub-and-spoke SVG
│   │   ├── SocietyMarquee.jsx # Scrolling society logos
│   │   ├── DemoDialog.jsx     # "Book a demo" pop-up (native <dialog>)
│   │   └── Button.jsx         # Shared button / button-style link
│   ├── data/
│   │   ├── navigation.js      # All links in one place
│   │   └── societies.js       # Society names, logos, positions and timing
│   ├── hooks/                 # useScrolled, useDemoDialog
│   ├── lib/                   # Animation presets, estimate API stub, helpers
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css              # Tailwind import, design tokens, keyframes
├── docs/screenshots/          # Desktop, laptop, tablet and mobile screenshots
├── index.html                 # Title, description, canonical and Open Graph tags
├── vite.config.js
└── package.json
```

## Responsive behaviour

| Screen | Width | Layout |
| --- | --- | --- |
| Small mobile | 320–479px | One column; headline 42px; form button below the field |
| Mobile | 480–767px | One column; headline 48px; field and button side by side |
| Tablet | 768–1023px | Two columns with the hub graphic; form fields stacked |
| Laptop | 1024–1279px | Two columns; 72px headline; links in the menu, "Book a demo" stays visible |
| Laptop / desktop | 1280px and up | Full navigation bar, exactly like the live site |

The hub graphic is hidden below 768px, as on the live site, so the form stays above the fold on phones. There is no horizontal scrolling at any width from 320px up.

## Accessibility

- Semantic landmarks (`header`, `nav`, `main`, `section`) and a "Skip to content" link.
- Every field has a label; errors are announced to screen readers and linked with `aria-describedby`.
- Menus and the dropdown use `aria-expanded` / `aria-controls`, close with Escape and return focus.
- The demo pop-up uses the native `<dialog>` element (focus is trapped and restored automatically).
- Clear focus outlines on every interactive element; touch targets are at least 36px tall (44px in the mobile menu).
- Small red text uses a slightly lighter brand red so it passes WCAG AA contrast.
- **Reduced motion:** if the visitor turns on "reduce motion" on their device, Framer Motion skips movement, and the CSS pulse and marquee loops stop.

## Performance

- Lighthouse (production build): **Mobile 97 / 100 / 100 / 100**, **Desktop 100 / 100 / 100 / 100** (Performance / Accessibility / Best Practices / SEO). Mobile: LCP 0.8s, CLS 0.
- Framer Motion is loaded with `LazyMotion` and the small `m` component.
- The endless royalty pulses run on CSS keyframes rather than JavaScript.
- Images are small WebP files (about 65 KB in total). The logo uses `srcset`, and below-the-fold duplicates load lazily.
- The headline font is preloaded, and a size-matched fallback font prevents layout shift.

## Things to connect for production

1. **Estimate request** – `src/lib/estimate.js` holds `requestEstimate()`. Right now it only waits briefly and resolves, because the Monetunes estimate API is private. Replace its body with the real API call (an example is in the file).
2. **Artist search** – the live site looks up the artist on Spotify and shows a photo and genres. This rebuild shows the name typed (or "Spotify artist" for a Spotify link) with initials. Plug the real search results into `parseArtistInput()` and the artist card in `RoyaltyForm.jsx`.
3. **Links** – all links point to `https://www.monetunes.com`. Inside the real app, set `SITE_URL` to `''` in `src/data/navigation.js` to make them site-relative.
4. **Society logos** – the live site's "ADDAF" entry shows the CBF (Brazilian Football Confederation) crest by mistake, so it is left out here. Add the correct ADDAF logo to `src/assets/societies/marquee/` and to `marqueeSocieties` in `src/data/societies.js`.

## SEO: fixing identical meta tags in the React + Vite SPA

Keep the current React + Vite app, but give every route its own `<title>`, meta description, canonical URL and Open Graph/Twitter tags from one route-to-metadata map, rendered with React 19's built-in `<title>`, `<meta>` and `<link>` support (or `react-helmet-async`) so the head updates on each navigation. Because social media crawlers do not run JavaScript and Google indexes JavaScript-only content more slowly, also pre-render the public marketing routes to static HTML at build time (for example with `vite-react-ssg` or a prerender plugin), so each page is served with its correct tags in the very first HTML response. Each page's canonical tag should point to its own clean URL, and every route should be listed in `sitemap.xml`. Server-side rendering (or re-generating pages on publish) is only needed for pages that change often, such as blog posts, so the fix can be rolled out page by page without rebuilding the site.

## Deployment

### Publish to GitHub

First create an empty repository called `monetunes-hero` on GitHub (no README, .gitignore or licence, so the first push has no conflicts). Then, inside the project folder:

```bash
# The folder is already a Git repository on the "main" branch
git add .
git commit -m "Rebuild Monetunes hero section with React, Vite and Tailwind CSS"
git remote add origin https://github.com/<your-username>/monetunes-hero.git
git push -u origin main
```

### Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repository.
2. Vercel detects Vite automatically: **Build command** `npm run build`, **Output directory** `dist`.
3. Click **Deploy**.

Or from the command line: `npm i -g vercel`, then `vercel` (preview) and `vercel --prod` (production).

### Deploy on Netlify

1. Go to [app.netlify.com/start](https://app.netlify.com/start) and pick the GitHub repository.
2. **Build command** `npm run build`, **Publish directory** `dist`.
3. Click **Deploy site**.

Or from the command line: `npm i -g netlify-cli`, then `netlify deploy --build` (preview) and `netlify deploy --build --prod` (production).

## Credits

Monetunes branding and the collection society logos belong to their respective owners and were taken from the live monetunes.com website for this rebuild. Inter is by Rasmus Andersson, licensed under the SIL Open Font License (see `public/fonts/Inter-OFL-LICENSE.txt`).
