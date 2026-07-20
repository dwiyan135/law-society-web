# Law Society Web

A modern and responsive website concept for a legal membership organisation. It combines structured service information, accessible navigation, responsive content sections, and live legal news in a single Next.js application.

## Project status

- **Repository:** [dwiyan135/law-society-web](https://github.com/dwiyan135/law-society-web)
- **Live website:** [Open live website](https://the-law-society-web-intern-singapor.vercel.app/)
- **Current branch:** `main`
- **Deployment platform:** Vercel

## Repository and deployment

Use the following names consistently when setting up this project:

| Item | Value |
|---|---|
| GitHub repository | [dwiyan135/law-society-web](https://github.com/dwiyan135/law-society-web) |
| Git clone URL | `https://github.com/dwiyan135/law-society-web.git` |
| Local folder after cloning | `law-society-web` |
| Recommended Vercel project name | `law-society-web` |
| Production website | [Open live website](https://the-law-society-web-intern-singapor.vercel.app/) |

The GitHub repository name and local folder name are both `law-society-web`.

The Vercel project name and generated domain may be different. This does not change the GitHub repository name or the local setup commands.

## About the project

Law Society Web is a frontend project focused on presenting legal information in a clear and approachable format.

The homepage introduces the organisation, its main responsibilities, future programmes, legal-support services, current news, and career information. The interface adapts across desktop, tablet, and mobile screens without requiring separate applications.

The project also demonstrates how an external news service can be integrated safely through a server-side API route.

## Key features

- Responsive homepage for desktop, tablet, and mobile
- Accessible desktop and mobile navigation
- Clear legal-service and organisational content sections
- Dynamic legal news from the Guardian Open Platform
- Responsive article carousel
- Loading, retry, and error states
- Local fallback images for missing article thumbnails
- Keyboard-accessible navigation and controls
- Reduced-motion support
- Server-side API-key protection
- Automated project validation tools

## Homepage content

The homepage includes:

1. Introduction banner
2. Main organisational functions
3. Anniversary information
4. Future programme roadmap
5. Legal-support services
6. Media and press articles
7. Career information
8. Contact and footer information

## Technology

| Technology | Role |
|---|---|
| Next.js 16 | Application framework and routing |
| React 19 | Interface components |
| TypeScript | Type safety |
| CSS | Layout, responsive behaviour, and visual styling |
| Guardian Open Platform | External news source |
| ESLint | Code-quality validation |
| Node.js scripts | Project audits and server checks |
| Vercel | Public deployment platform |

## Project structure

```text
.
├── public/
│   ├── brand/              Logos and brand-related assets
│   ├── decorations/        Decorative backgrounds and interface artwork
│   └── media/              Homepage and news images
├── src/
│   ├── app/                Pages, metadata, API routes, and global styles
│   ├── features/           Homepage sections and news functionality
│   ├── shared/             Shared icons, links, and asset definitions
│   └── shell/              Header, navigation, and footer
├── project-docs/           Development and deployment guides
├── tooling/                Audit and verification scripts
├── .env.example            Environment-variable example
└── README.md
```

## Getting started

### Requirements

Install these tools before running the project:

- Node.js 20 or newer
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/dwiyan135/law-society-web.git
cd law-society-web
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Create the environment file

Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

macOS or Linux:

```bash
cp .env.example .env.local
```

### 4. Add the Guardian API key

Open `.env.local` and add:

```env
LAW_SOCIETY_NEWS_API_KEY=your_guardian_api_key
```

### 5. Start the development server

```bash
npm run dev
```

Open the project at:

```text
http://localhost:3000
```

More information is available in the [local development guide](project-docs/local-development.md).

## Environment variable

The application requires one server-side environment variable:

| Variable | Purpose |
|---|---|
| `LAW_SOCIETY_NEWS_API_KEY` | Allows the server to request articles from the Guardian Open Platform |

Example:

```env
LAW_SOCIETY_NEWS_API_KEY=your_guardian_api_key
```

The key is used only by the server.

Do not:

- add `NEXT_PUBLIC_` to the variable name
- write the real key in `.env.example`
- commit `.env.local`
- place the key inside client-side components

## Available commands

| Command | Description |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Validate TypeScript |
| `npm run build` | Create a production build |
| `npm run audit:source` | Check important source-code contracts |
| `npm run figma:verify` | Verify required local interface assets |
| `npm run smoke:server` | Test the built homepage and API behaviour |
| `npm run verify` | Run the complete project verification sequence |

Run all checks before creating a deployment:

```bash
npm run verify
```

## News system

The homepage obtains articles from:

```text
/api/news
```

The browser does not communicate directly with the Guardian API.

Instead, the application server:

1. reads the API key from the environment
2. requests current articles
3. validates the returned data
4. converts it into a consistent internal format
5. sends only the required article information to the browser

Each article can display:

- image
- publication date
- title
- summary
- external `Read more` link

When an article has no image, the interface displays local fallback artwork.

When the API is unavailable, the page presents a controlled error message and retry option instead of breaking the layout.

## Responsive layout

The interface adapts to different screen sizes.

| Device category | Visible news cards |
|---|---:|
| Mobile | 1 |
| Tablet | 2 |
| Desktop | 3 |

The article list scrolls inside its own container. This prevents additional cards from widening the entire page.

The layout has been checked at these viewport widths:

```text
320, 390, 402, 767, 768, 1024, 1279, 1280, 1440, 1899
```

## Accessibility

The project includes:

- semantic navigation-dialog behaviour
- keyboard-accessible menu controls
- Escape-key closing
- focus containment while navigation is open
- focus restoration after closing
- background scroll locking
- labelled carousel controls
- keyboard movement through menu groups
- reduced-motion handling
- decorative images hidden from screen readers
- safe external links
- hidden visual scrollbar without disabling menu scrolling

External article links use:

```html
target="_blank"
rel="noopener noreferrer"
```

## Quality checks

The project includes automated checks for:

- code linting
- TypeScript errors
- production builds
- local asset availability
- API behaviour
- navigation interaction
- carousel operation
- loading and error states
- external-link safety
- environment-secret isolation
- horizontal page overflow
- required source-code behaviour

Run the complete check with:

```bash
npm run verify
```

Detailed information is available in the [quality assurance guide](project-docs/quality-assurance.md).

## Deployment

The application is currently available at:

[[Open live website](https://the-law-society-web-intern-singapor.vercel.app/)]([Open live website](https://the-law-society-web-intern-singapor.vercel.app/))

The deployment is connected to the GitHub repository and hosted on Vercel.

## Deploying to Vercel

The project can be deployed directly from GitHub.

1. Import this repository into Vercel.
2. Confirm that Vercel detects Next.js.
3. Add the environment variable:

   ```env
   LAW_SOCIETY_NEWS_API_KEY=your_guardian_api_key
   ```

4. Enable the variable for the required environments.
5. Start the deployment.
6. Open the generated website.
7. Check the homepage.
8. Check the `/api/news` endpoint.
9. Confirm that the live website URL in this README is current.

See the [Vercel deployment guide](project-docs/vercel-deployment.md) for detailed instructions.

## Documentation

| Guide | Contents |
|---|---|
| [Project overview](project-docs/project-overview.md) | Purpose, scope, and homepage content |
| [Local development](project-docs/local-development.md) | Installation and troubleshooting |
| [Architecture and data flow](project-docs/architecture-and-data-flow.md) | Application structure and news flow |
| [Quality assurance](project-docs/quality-assurance.md) | Automated and manual checks |
| [Vercel deployment](project-docs/vercel-deployment.md) | Public deployment steps |

## Implementation notes

- Article content can change because it comes from a live external service.
- Local images are used when an article does not provide a thumbnail.
- The anniversary control opens an information panel because the current project does not include a playable video.
- Scroll-triggered entrance animations are not part of the current version.
- The application is publicly available through Vercel.

## Project ownership

The source code, component structure, API integration, responsive behaviour, accessibility implementation, and documentation in this repository were developed for this project.

Names, logos, editorial content, and third-party media remain associated with their respective owners.