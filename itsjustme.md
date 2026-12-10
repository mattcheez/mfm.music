# MyFriendMatt project requirements

- Version 12 preserves the approved side-by-side desktop wordmark and navigation and uses native media embeds without separate cover images. Version 12 adds the approved About photograph. Publication requires the repository owner’s approval.
- Use the full, case-sensitive name `MyFriendMatt` in documentation and feature identifiers. The repository and distribution folder may retain their existing lowercase names.
- This file must always be named `itsjustme.md`, exactly as written.
- Keep source files, documentation, filenames, comments and commit messages focused on the project itself. Do not include unrelated development provenance or attribution. Preserve legally required third-party notices and licenses.
- Changes to content, naming, layout, appearance, behavior or publication require explicit approval from the repository owner.
- The repository owner controls all commits and publication.
- The footer uses an underlined amber `get in touch` link at the existing small text size, with the existing email destination (preserved from v11).
- Preserve existing assets and functionality unless a specific change is approved.
- Feature identifiers use the full name followed by a two-digit number (for example, `MyFriendMatt-01`), and linked paths use that same identifier.

- The standalone `carousel.html` and `carousel-media.md` are the reference for the listening carousel. Keep these synchronized with `docs/carousel.css`, `docs/carousel.js` and the player cards in `docs/index.html`.
- Use native platform players, without separate cover artwork, loading buttons or replacement playback controls. Keep direct links, manual navigation, dynamic titles and the approved tinted player containers.
- Increase the release version when changing implementation; preserve approved content outside the requested scope.

## Standing requirements reconciled from v9

- MyFriendMatt is a music-first artist forwarding hub. Preserve Space Grotesk typography, the existing palette, approved header, exact About wording, footer order and all destinations unless separately authorized. Do not add analytics, new destinations or unrelated features without approval.
- Deliver one incremental ZIP containing changed files and necessary new assets at existing repository paths, without an enclosing folder. Keep unchanged assets, domain configuration, font, license, favicon, social preview and 404 page intact. Publish from main → `docs/`; the owner performs commits. Keep requirements in this file; no separate decision-record directory.
- Maintain native players, manual swipe/scroll, keyboard controls, dots, arrows, active titles, first-card immediate loading, subsequent lazy loading and the existing best-effort player switching. Dates remain hidden. Do not claim reliable single-player enforcement or verified playback without testing.
- Future separately authorized media architecture: root-level `carousel-media.json` as the editable master list, with a preparation script outside `docs/` generating the published card markup, standalone reference and readable register. This is agreed but not implemented in v12. Existing v9 backlog items remain pending and are outside the photo-only release.
- Verify changed files and instructions, distinguish source checks, browser stand-ins, real player loading and playback, and disclose untested behavior. Maintain responsive layout, keyboard access, reduced motion and text contrast.

## MyFriendMatt-05 — About photograph (v12)

- Use the supplied studio photograph directly below the About paragraph and above the footer, centered at up to 440 px (also limited by 85vw and the content width). Preserve its original square composition and colors; no crop, zoom or link.
- Use the approved Darkroom Development preview effect: 1.8 seconds, ease-out, opacity and exposure/contrast only. Reveal once when at least 20% enters the viewport. No repeat, flash, automatic scrolling or layout shift from image loading.
- Provide descriptive alternative text and explicit image dimensions; lazy-load the optimized WebP. The image must remain available without JavaScript or intersection detection, and be static when reduced motion is enabled.
- Keep the carousel, navigation, About text, footer and all other v11 behavior unchanged in this release.
