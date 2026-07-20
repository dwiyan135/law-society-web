# Local development

## Prerequisites

Install Node.js 20 or later and npm. Git is recommended for cloning and reviewing changes.

## Installation

```bash
git clone https://github.com/dwiyan135/law-society-web-intern-test.git
cd law-society-web-intern-test
npm ci
```

`npm ci` uses the committed lockfile and installs the expected dependency versions.

## Environment file

Copy `.env.example` to `.env.local`, then replace the placeholder with your Guardian key:

```env
LAW_SOCIETY_NEWS_API_KEY=your_guardian_api_key
```

The key is used only by server code. Keep `.env.local` private and never paste its value into documentation, client components, screenshots, or commits.

## Start the application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Stop the server with `Ctrl+C` when finished.

## Production check

```bash
npm run build
npm run start
```

This verifies the same build mode used by most deployments.

## Common troubleshooting

### News shows an error

Check that `.env.local` exists, the variable name is correct, and the Guardian key is active. Restart the development server after changing environment variables. The page intentionally shows a friendly message when news cannot be loaded.

### A thumbnail is missing

Guardian does not provide an image for every article. The carousel automatically replaces a missing image with a local fallback.

### A port is already in use

Stop the existing development process or start Next.js on another port:

```bash
npm run dev -- --port 3001
```

### Validation fails

Run the failing command by itself first. The output normally identifies the missing asset, source contract, lint error, or server response that needs attention.
