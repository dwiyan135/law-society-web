# Quality assurance

## Automated checks

Run these commands before publishing a change:

```bash
npm run lint
npm run typecheck
npm run build
npm run audit:source
npm run figma:verify
npm run smoke:server
git diff --check
```

- `lint` checks JavaScript and TypeScript rules.
- `typecheck` validates TypeScript without generating files.
- `build` compiles the production application.
- `audit:source` checks important navigation, API, accessibility, and secret boundaries.
- `figma:verify` confirms the required local images exist.
- `smoke:server` checks the built homepage, fixture response, and missing-key response.
- `git diff --check` finds whitespace errors.

`npm run verify` combines the main project checks into one command.

## Responsive checks

The browser matrix covers widths of 320, 390, 402, 767, 768, 1024, 1279, 1280, 1440, and 1899 pixels at DPR 1.

For each width, confirm:

- document width equals viewport width;
- content is not clipped unintentionally;
- the correct navigation presentation appears;
- the carousel shows one, two, or three complete cards;
- off-screen news cards remain inside the scroll track; and
- Career artwork is contained correctly.

## Navigation checks

Open the menu on desktop and mobile. Confirm the dialog geometry, background scroll lock, initial search focus, reachable final link, hidden visual scrollbar, and working wheel/keyboard scrolling. Close with the button and Escape, then confirm focus returns to the hamburger.

## News checks

Confirm that a configured live endpoint returns `source: guardian` and at least six articles. Titles must be clamped to two lines and descriptions to three. Every article CTA must read `Read more`, use the real article URL, open in a new tab, and include safe relationship attributes.

Test the loading skeleton and friendly error separately. Fixture and missing-key behavior are covered by the server smoke script.

## Automated and reviewed work

Source rules, assets, builds, and HTTP behavior are automated. Screenshot review, image crop, typography, focus visibility, animation feel, and comparison with the supplied visual direction still require browser review. Local screenshot evidence is intentionally ignored by Git.
