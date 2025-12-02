## Pixel Motion Site

**Tech stack**: Next.js (latest), React, TailwindCSS, Framer Motion (GSAP optional), Jest, ESLint, Prettier.

### Install

```bash
npm install
```

### Develop

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

### Build & Export

```bash
npm run build
```

This runs `next build`, exports the site to `out`, and then verifies `animation-map.json`.

The static production files are in the `out` directory.

### Deployment

This project is configured to work as a **static export** (no server-side rendering required).

- **Build command**: `npm run build`
- **Publish/output directory**: `out`
- **Node version**: 18+ (as per project requirements)

#### Generic static hosting (any provider)

1. Run locally:
   ```bash
   npm install
   npm run build
   ```
2. Upload the entire `out` directory to your static host (e.g., S3 + CloudFront, GitHub Pages, nginx, Apache).
3. Configure your host to:
   - Serve `out/index.html` at `/`.
   - Serve static assets relative to the root (`/assets/...`, `/_next/...` if present).

#### Netlify

- **Build command**: `npm run build`
- **Publish directory**: `out`
- **Base directory**: project root (the folder containing `package.json`)

Steps:
1. Connect your repository in Netlify.
2. Set build settings as above (root = repo root, publish = `out`).
3. Deploy; Netlify will run `npm install` + `npm run build` and publish `out/`.

#### Vercel

Vercel can run this as a Next.js app or as a static export:

- **Framework preset**: Next.js
- **Build command**: `npm run build`
- **Output directory**: `out`

In project settings, override the output directory to `out` so Vercel serves the static export.

#### Render (Static Site)

- **Environment**: Static Site
- **Build command**: `npm run build`
- **Publish directory**: `out`

#### Environment variables

- No runtime environment variables are required for this project to build or render.
- If you add APIs or dynamic features later, document any new `ENV` requirements here and in your hosting provider’s dashboard.

### Start (production server)

```bash
npm run start
```

### Tests

```bash
npm test
```

This runs Jest snapshot tests for the hero and modal components.

### Visual Regression & Pixel Diffs

1. Run `npm run dev`.
2. In another terminal, execute:

```bash
bash meta/screenshot-tests.sh http://localhost:3000 comparisons
```

3. Use a pixel-diff tool (e.g., pixelmatch) to compare generated PNGs/GIFs against your reference with a 1–3px tolerance.

### Accessibility

- All interactive elements are keyboard-focusable with visible focus states.
- Modal implements focus trap and Escape handling; focus returns to trigger on close.
- Toast uses an `aria-live` region.
- For a full axe-core report, update `axe-report.html` using your preferred automation around axe-core.

### Acceptance Criteria Notes

- **Motion**: All core animations read timing, easing, and stagger values from `animation-map.json` via `useAnimationMap`.
- **Pixel**: Layout is tuned for a 1440px max-width container with responsive rules for tablet and mobile breakpoints.
- **Behavior**: Sticky nav hide-on-scroll, modal open/close, parallax, tooltip, and toast are implemented with keyboard support.


