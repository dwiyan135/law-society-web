# Project overview

## Purpose

This project demonstrates a responsive legal-services homepage built with modern frontend tools. It focuses on faithful layout work, reusable React components, accessible interactions, and a secure news feed.

## Homepage content

The page includes:

- desktop and mobile navigation;
- an affiliate hero area;
- statutory-function cards;
- an anniversary feature;
- a Road to 2027 section;
- legal-support links;
- a dynamic Media & Press carousel;
- a career banner; and
- a responsive footer.

## Responsive design

Desktop, tablet, and mobile layouts share the same content but adapt their composition. The statutory cards become a two-by-two grid on mobile. The news carousel shows three, two, or one complete card according to the viewport. Oversized decorative artwork is clipped by its own section without preventing the carousel from scrolling.

## Dynamic news

Media & Press is not a static article list. The browser calls the local `/api/news` endpoint, which retrieves and normalizes Guardian articles on the server. Local images are available when an article has no thumbnail.

## Intended audience

The repository is written for reviewers, recruiters, frontend learners, and developers who want to understand the implementation without needing knowledge of the original design file.

## Project boundaries

This is a frontend assessment implementation. It does not include authentication, member accounts, a content-management system, a database, or a general-purpose backend. The only server endpoint is the news proxy required to protect the API key.

## Local assets

Runtime assets are stored in predictable folders:

- `public/brand` contains the logo;
- `public/media/homepage` contains section imagery;
- `public/media/news` and `public/media/press` contain fallbacks;
- `public/decorations` contains paper textures and navigation artwork.

Run `npm run figma:verify` to confirm the required asset set is present.
