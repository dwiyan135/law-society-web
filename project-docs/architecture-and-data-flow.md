# Architecture and data flow

## Application folders

### `src/app`

Contains the App Router page, shared layout metadata, global stylesheet, favicon, and `/api/news` route.

### `src/features`

Groups code by user-facing feature. Homepage sections live under `features/homepage`. News UI and server mapping live under `features/news`.

### `src/shell`

Contains the header, footer, and shared navigation data. One navigation component changes presentation by breakpoint instead of maintaining separate desktop and mobile implementations.

### `src/shared`

Contains reusable SVG icons, text-link UI, and the registry of public asset paths.

### `public`

Stores permanent local images and decorations. Runtime rendering does not depend on temporary export links.

## News request flow

```text
Browser carousel
  -> GET /api/news
  -> server reads LAW_SOCIETY_NEWS_API_KEY
  -> Guardian search request
  -> response validation and article mapping
  -> { articles, source }
  -> loading, content, or friendly error UI
```

The browser never calls Guardian directly. This keeps the API key out of client JavaScript and gives the UI one stable article format.

## UI and data separation

`news-service.ts` defines the article contract, Guardian request, validation, fallback-image selection, and fixture data. `route.ts` translates service failures into controlled HTTP responses. `news-carousel.tsx` handles rendering and interaction without knowing the secret or raw Guardian response shape.

## Navigation behavior

The header owns one boolean open state. Opening the dialog locks background scrolling and moves focus to search. Tab remains inside the dialog. Escape, the close button, or the backdrop closes it and returns focus to the trigger. The dialog remains vertically scrollable on short screens while its scrollbar is visually hidden.

## Styling approach

Layout and responsive rules live in `src/app/globals.css`. Shared color and font variables are defined at the top of the file. Section-specific selectors control composition, clipping, and breakpoints. The news track owns horizontal scrolling; the document itself does not scroll sideways.
