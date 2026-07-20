# Asset inventory

The approved local assets are stored in these runtime directories:

- `public/brand/law-society-logo.png`: primary Law Society logo and source for `src/app/icon.png`
- `public/media/homepage/hero/`: hero photography and shapes
- `public/media/homepage/functions/`: statutory-function card imagery
- `public/media/homepage/anniversary/`: anniversary group image and pattern
- `public/media/homepage/roadmap/`: Road to 2027 image
- `public/media/homepage/career/`: career-banner imagery
- `public/media/press/`: deterministic press fallback photographs
- `public/media/news/`: news illustrations and SVG fallbacks
- `public/decorations/navigation/`: navigation scales decoration
- `public/decorations/paper/`: paper textures and torn-edge decorations

Run `npm run figma:verify` from the project root to confirm all required assets exist and have nontrivial file sizes. Runtime code references these assets by their public URL paths; no temporary export URL is used.
