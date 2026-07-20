# Vercel deployment

The deployment is currently pending. Do not add a public URL until Vercel has completed successfully.

## Import the repository

1. Sign in to Vercel.
2. Choose **Add New Project**.
3. Import `https://github.com/dwiyan135/law-society-web`.
4. Confirm that Vercel detects Next.js.
5. Keep the repository root as the project root.

No custom build command is required. Vercel can use the detected Next.js defaults.

## Add the Guardian key

Create this environment variable in the Vercel project settings:

```text
LAW_SOCIETY_NEWS_API_KEY
```

Paste the real key only into Vercel's protected value field. Apply it to Production and Preview when both environments should show live news. Never add the value to GitHub or documentation.

## Deploy and verify

After deployment:

1. Open the homepage and confirm it returns successfully.
2. Open `/api/news` and confirm it returns `source: guardian` with at least six articles.
3. Test desktop and mobile navigation.
4. Check the carousel at mobile, tablet, and desktop widths.
5. Verify loading, missing-thumbnail, and friendly-error behavior.
6. Check that the browser console has no unexpected errors.
7. Add the final deployment URL to the README Live demo section.

If the API returns a missing-key response, confirm the variable name and environment scope, then redeploy.
## Current deployment

The current production deployment is available at:

[https://the-law-society-web-intern-singapor.vercel.app/](https://the-law-society-web-intern-singapor.vercel.app/)

Verify both the homepage and the /api/news endpoint after each production deployment.

## Repository and Vercel settings

Use these values when importing the project into Vercel:

| Setting | Value |
|---|---|
| GitHub repository | `dwiyan135/law-society-web` |
| Repository URL | [https://github.com/dwiyan135/law-society-web](https://github.com/dwiyan135/law-society-web) |
| Recommended Vercel project name | `law-society-web` |
| Framework Preset | `Next.js` |
| Root Directory | `.` |
| Production website | [Open live website](https://the-law-society-web-intern-singapor.vercel.app/) |

Import `dwiyan135/law-society-web` from GitHub.

The Vercel-generated domain does not need to match the repository name. The repository used for deployment must remain `dwiyan135/law-society-web`.
