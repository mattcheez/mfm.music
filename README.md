# MyFriendMatt

Source code for the official MyFriendMatt artist website: https://myfriendmatt.music/.

## Overview

Version 12 adds the About photograph and preserves the approved layout and uses seven native media embeds without separate cover artwork or load buttons. A responsive, music-first website presenting original releases, DJ sets, edits and remixes, artist information, and contact details. The site uses semantic HTML, CSS and vanilla JavaScript, with a user-controlled music carousel and direct links to music platforms.

## Development

The website is designed for GitHub Pages, published from `docs/` on the main branch. No build tools or application framework are required. To preview locally, run `python3 -m http.server 8000 --directory docs` from the repository root and open http://localhost:8000.

## Structure

- `docs/`: website source and deployed assets.
- `carousel.html`: standalone carousel reference for version 9.
- `carousel-media.md`: versioned media links and native player code.
- `docs/carousel.css` and `docs/carousel.js`: deployed carousel styles and behavior.
- `itsjustme.md`: project naming and change-control requirements.

## Standards

Responsive layouts, keyboard-accessible controls, reduced-motion support, user-initiated playback and accessible text contrast are development requirements. Third-party media embeds and fonts must comply with their respective licenses and terms. The website includes no first-party analytics; embedded platforms apply their own privacy practices.

## Changes

Changes require repository-owner authorization and review. The repository owner controls commits and publication. See `itsjustme.md` for project requirements.

## Rights

Source code, brand assets, music and artwork are subject to their respective rights and licenses. Public access to the repository does not grant permission to reuse artist branding or copyrighted media.

## Release 11

The carousel reference and media register are stored at the repository root, outside the published website. The carousel uses the supplied seven media selections, 208 px tinted player containers and native embeds. Version 11 uses an amber `get in touch` text link in the footer, with the existing email destination and small text size. The header, about text and carousel are unchanged from version 9. The existing domain, icons, font and social preview already in the repository are retained. Upload the extracted root contents, not the ZIP or its enclosing folder.

## Release 12

Adds the owner-supplied studio photograph below the About paragraph, centered at up to 440 px, with a one-time 1.8-second Darkroom Development reveal. Reduced motion, disabled JavaScript and unavailable intersection detection fall back to the static photograph. The v11 footer and all other existing content and carousel behavior are preserved. This incremental update contains only changed files and the new photograph; the carousel reference remains v9 because its implementation is unchanged.
