# Law Society Web Intern Test

## Overview

This is a responsive Next.js implementation of the approved Law Society of Singapore homepage. It serves approved visual assets locally and uses a server-side Guardian integration for the Media & Press carousel.

## Technology stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS/PostCSS tooling
- ESLint

## Installation

Use Node.js 20 or later and install the locked dependencies:

```bash
npm ci
```

## Environment setup

Copy `.env.example` to `.env.local` and provide your own Guardian key:

```env
LAW_SOCIETY_NEWS_API_KEY=replace_with_your_own_guardian_key
```

The key is read only by the server and must not use a `NEXT_PUBLIC_` prefix. Deterministic local validation can set `NEWS_USE_FIXTURE=true`; omit it or set it to `false` for live Guardian data.

## Source structure

```text
src/
├── app/                         Next.js routes, metadata, and global CSS
├── features/
│   ├── homepage/                Homepage sections grouped by feature
│   └── news/                    Carousel UI and server news contract
├── shared/
│   ├── assets/                  Public asset URL registry
│   └── ui/                      Shared icons and text-link control
└── shell/                       Header, footer, and navigation data
```

Direct imports use the configured `@/*` alias for `src/*`.

## Public asset structure

```text
public/
├── brand/                       Law Society logo
├── decorations/
│   ├── navigation/              Navigation artwork
│   └── paper/                   Textures and torn edges
└── media/
    ├── homepage/                Hero, functions, anniversary, roadmap, and career media
    ├── news/                    News illustrations and SVG fallbacks
    └── press/                   Press fallback photographs
```

The browser icon at `src/app/icon.png` is a byte-for-byte copy of the primary logo. See `project-docs/asset-inventory.md` for the detailed inventory.

## Guardian API architecture

The browser requests `/api/news`; it never receives the Guardian key. The route handler reads `LAW_SOCIETY_NEWS_API_KEY`, calls Guardian search with fixed request parameters, validates the upstream result, and maps it to the internal `NewsResponse` contract. Fixture mode returns the same contract with `source: "fixture"`; live responses use `source: "guardian"`. Missing configuration and upstream failures retain controlled error responses and cache behavior.

## Commands

```bash
npm run dev
npm run lint
npm run typecheck
npm run build
npm run figma:verify
npm run audit:source
npm run smoke:server
npm run verify
```

The development server is available at `http://localhost:3000`. `npm run check` runs lint, type checking, and the production build. Validation implementations live in `tooling/`.

## Responsive behavior

The approved desktop, tablet, and mobile compositions are retained. Navigation changes from the desktop drawer to the existing full-screen mobile presentation at the established breakpoint. The carousel retains its three-, two-, and one-card responsive behavior.

## Accessibility

Navigation and anniversary overlays retain dialog semantics, Escape handling, focus containment, body-scroll locking, and focus restoration. Navigation retains Tab, Shift+Tab, arrow-key, Home, and End support. The carousel retains keyboard controls, loading/error states, accessible labels, and reduced-motion handling.

## Documentation and tooling

- `project-docs/acceptance-checklist.md`: acceptance criteria
- `project-docs/architecture.md`: boundaries, decisions, and data flows
- `project-docs/functional-test-plan.md`: browser and API test plan
- `project-docs/asset-inventory.md`: public asset paths
- `tooling/verify-figma-assets.mjs`: required-asset validation
- `tooling/audit-project.mjs`: source contract audit
- `tooling/smoke-server.mjs`: built-server smoke tests

## Deployment

Build with `npm run build` and run with `npm run start`, or deploy to a platform that supports Next.js App Router route handlers. Configure `LAW_SOCIETY_NEWS_API_KEY` as a server-only secret. Verify `/`, `/api/news`, responsive layouts, navigation, carousel, loading/error presentation, and console health after deployment.

## Known Issues and Limitations

- Guardian article titles, thumbnails, and excerpts vary dynamically according to the API response.
- Local fallback images are shown when Guardian does not provide a thumbnail.
- The anniversary play control displays an informational dialog because no anniversary video source was supplied with the assessment assets.
- Scroll/entrance section animation is not implemented; it is an optional bonus, not a core requirement.

## License

This project was created for a web-development technical assessment.

The supplied Law Society design, branding, and visual assets remain the property of their respective owners.
