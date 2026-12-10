# MyFriendMatt project requirements

**Reconciled:** December 9, 2026 (PST)  
**Status:** Consolidated requirements with the v14 update package. Owner decisions of December 10, 2026 are recorded in section 10; the remaining proposals await approval. Not published.  
**Website:** https://myfriendmatt.music/  
**Repository:** https://github.com/mattcheez/mfm.music  
**Publication:** `main` → `/docs`

## 1. Project purpose and permanent requirements

MyFriendMatt is a minimalist, mobile-first artist forwarding hub for original music, DJ sets, edits and remixes. Music and recognizable links to existing platforms take priority over biography, photography and secondary navigation. StratoSonic remains a secondary production identity. Do not turn the site into a streaming service, social network or multi-page portfolio without explicit approval.

- Mobile first, desktop second: design, development, layout, navigation, accessibility, performance and testing prioritize smartphones before desktop adaptation.
- Use the full case-sensitive artist name `MyFriendMatt` in documentation and feature identifiers. The repository `mfm.music` and distribution name `mfm.music_site` are intentional lowercase exceptions. This requirements file is always `itsjustme.md`. Feature identifiers use the full name and two-digit number, e.g. `MyFriendMatt-01`; linked paths must agree.
- Keep source, comments, filenames, documentation and commit messages focused on the project, without unrelated development attribution. Preserve legally required third-party notices and licenses. Use official brand assets; do not invent artwork, icons, media or destinations.
- Changes to content, naming, layout, appearance, behavior or publication require owner approval. The owner controls all repository commits and publication. Preserve everything outside authorized scope. Do not interpret research, proposals or backlog items as implementation instructions.
- Answer the actual question first, using plain English and exact instructions where needed. Verify files and behavior before delivery, distinguish source inspection, simulated browser tests, real loading and actual playback, and state limitations. Do work directly where possible.
- Increment the site version for each implementation release and synchronize version markers, documentation, references and archive names. Provide one ZIP containing changed files and required new assets at their existing repository paths, with no extra enclosing folder. Do not distribute unchanged font files or unnecessarily replace existing assets. Distinguish an update package from a complete backup.
- Keep permanent requirements in this file; do not add a separate architecture decision or process-document directory. Preserve historical releases unchanged. No tracking or first-party analytics without approval.

## 2. Version reconciliation

| Version | Recorded changes | Evidence / status |
|---|---|---|
| v9 | Consolidated seven-player site, header, About and footer | Last verified published baseline in the earlier handoff; supplied loose source inspected. Earlier archive hash: `eee2dac91d535cf61cb3a62691dc6622f95d6c014605d3cdfba2f13f05839f30`. |
| v10 | Footer `contact: myfriendmatt.music@gmail.com` | Prior development report; superseded contact wording. Archive located, contents inaccessible. |
| v11 | Amber underlined `get in touch` mailto link | Approved footer treatment; update package reported inspected against v9 in its original conversation; publication unverified here. |
| v12 | Photo beneath About, darkroom reveal, v11 footer retained | Earlier development package reported; previous 440px photo cap superseded by approved responsive limits below. Publication unverified. |
| v13 | None | No package exists under this number (owner, December 10, 2026). The number is skipped; a gap in the sequence is acceptable. |
| v14 | Wordmark link and period, footer order and layout, About wording, revised photograph width, section divider and heading weight, shared size tokens | Update package prepared from the v12 source files. Version number confirmed by the owner on December 10, 2026. Not published. |

The v9 handoff recorded main commit `9b8bf950d743cc8485ea8cf1d25240d8ed83ff2a` and successful Pages deployment on December 9. No new live deployment check or repository change was performed during this reconciliation. The v14 package was built on the v12 source files (`docs/index.html`, `docs/styles.css`, `docs/script.js` and `docs/README.md`); the photograph file was not available to that work. The v9 archive remains unchanged.

## 3. Existing design to preserve

- One responsive page: header, music carousel, About, artist photograph (approved addition), footer.
- Space Grotesk is the settled typeface. Retain locally adjusted Arial/Roboto fallbacks, then Helvetica Neue, Helvetica, Arial and sans-serif. Earlier Helvetica-first designs are superseded.
- Palette: black `#000000`, bone `#ece4d2`, dust `#a69c88`, amber `#e2a24a`, smoke `#7d7464`, umber `#2c2620`, panel `#15120e`.
- Existing maximum content width `46rem` (736px at default font size); side padding `clamp(1.25rem, 5vw, 2.5rem)`; section spacing `clamp(3.5rem, 9vw, 5.5rem)`.
- Wordmark weight 700, responsive up to 4.5rem, letter spacing −0.035em. Navigation 1rem. Release title weight 600, `clamp(1.25rem, 4.2vw, 1.75rem)`. About `clamp(1.125rem, 3vw, 1.3125rem)`, line-height 1.45, justified with no automatic hyphenation or mid-word breaks.
- Mostly lowercase interface text, except artist name, platform names, proper nouns and original media titles. Keep the existing domain configuration, favicon, social preview, 404 page, font and license.

## 4. Header

### Current approved baseline

Wordmark `MyFriendMatt`, with navigation `music`, `about`, `photos`, `videos`, and tagline `originals, dj sets, and edits.` Wordmark and navigation sit side by side on desktop and wrap when needed. `music` → `#music`; `about` → `#about`; `photos` → https://www.instagram.com/mattcheez; `videos` → https://www.youtube.com/@MyFriendMatt_music. External destinations open in new tabs. Preserve existing amber navigation hover and visible keyboard focus.

### Proposal for collaborative review — not final visual approval

Add a small square period immediately after the wordmark as a visual reference to `myfriendmatt.music`, not a change to the artist name. Make the wordmark an accessible return-to-top link that navigates within the current page without reload, resetting the carousel or replacing embedded players. The wordmark and period should retain their normal appearance on hover, while keyboard focus stays visible. Preserve responsive layout and mobile-first scaling.

**Proposed resolution:** use an ordinary same-page `#top` link to a stable top-of-page target; avoid extra JavaScript and avoid forced animation. Treat the decorative period as hidden from assistive technology, and keep the accessible artist name unchanged. Review period size, baseline and spacing using the real Space Grotesk font on mobile and desktop before approval. Do not force the wordmark and music link to remain visually adjacent on narrow screens at the expense of readability.

### Implementation in the v14 package — awaiting owner visual approval

- Markup: `<h1 class="wordmark"><a href="#top">MyFriendMatt<span class="wordmark-dot" aria-hidden="true"></span></a></h1>`, with `id="top"` on `<body>`. No script and no forced animation. The heading and the link both keep the accessible name `MyFriendMatt`; the link carries no separate label.
- Period: a drawn square with softly rounded corners (corner radius 28% of its side), as the owner asked on December 10, 2026. It is 0.125em of the wordmark size, which is the stroke thickness of the bold lettering (9px beside the 72px desktop wordmark, 5px at 40px on phones), and it sits on the baseline, 0.055em after the name. Space Grotesk's own period and i-dot are round and larger (0.19em and 0.16em). The owner is also content with the typeface's own period if the drawn one cannot be kept.
- From 51rem the navigation begins 0.375rem after the period, so wordmark, period and `music` read as `myfriendmatt.music`, and the four links spread to the right content edge (gaps of about 22px; they were 16px, grouped at the right edge). Below 51rem the navigation sits beneath the wordmark as before and the period ends the name.
- Hover leaves the wordmark and period unchanged. Keyboard focus shows the amber ring around both. In forced-colour themes the period takes the theme's link colour.
- Checked with Space Grotesk itself, not a fallback font, and stand-in players, 320–1280px: activating the wordmark returns to the top without a reload, leaves the seven player frames and the carousel position as they were, and adds `#top` to the address. Real playback through this action is untested.

## 5. Music carousel

- Seven current selections in this order: Spotify, Apple Music, SoundCloud, Mixcloud, YouTube, YouTube Music, Bandcamp. Preserve every existing media URL, native embed URL, title, label, player dimension, release date metadata and platform color. The complete exact register remains `carousel-media.md`; do not invent or substitute IDs or re-request existing links.
- Native platform players only; no separate cover art, load-player buttons, replacement play controls or overlays covering controls. Use provider-supported settings; YouTube Music uses the corresponding standard YouTube embed and retains its direct music link. Use provider-generated snippets where accessible; record limitations if not obtainable.
- Initial heading `latest release` / `is the word`; label and title follow the active card. Keep the release date hidden, retaining metadata for September 18, 2026. No category destinations are confirmed; do not add them.
- Retain platform name above each player and direct link with icon below, opening in a new tab. Keep first-player immediate load and later-player lazy loading, manual swipe/scroll, arrows, colored dots, card count, keyboard navigation, visible focus, reduced motion and no autoplay or automatic rotation.
- Existing card width 88%, gap 1rem, radius 12px, 1px umber border, inactive opacity 0.72, player stage 13rem (208px), platform tint and decorative rings. Preserve native player controls. Dots show selected platform name from 51rem, colored dots below; arrows 44px at default font size. Preserve reserved title space to prevent page jumping.
- Playback continues when swiping away. Existing best-effort focus check every 400ms resets the previous frame when a new frame gains focus. It cannot detect actual playback, may reset a player when merely focused, loses position and may miss playback initiated without focus. Do not promise single-player enforcement. Do not replace this approach unless actual player testing demonstrates an authorized need.
- Keep `carousel.html`, `carousel-media.md`, `docs/carousel.css`, `docs/carousel.js` and card markup in `docs/index.html` synchronized. `docs/script.js` was a compatibility comment only in v9; from v12 it holds the About photograph reveal, and carousel behavior stays in `docs/carousel.js`.

### Agreed future implementation, not verified as present

Create one editable root-level `carousel-media.json` with variable-length ordered media records (platform, title, label, optional date, direct/embed URL, player dimensions and settings). A preparation script outside `docs/` generates card markup in both HTML references and the Markdown register. Preserve ordinary published HTML and JavaScript-disabled access; validate fields and output consistency. Editing JSON alone does not publish anything. The owner receives generated upload-ready files and controls commits. This is a previously agreed requirement, not proof of implementation in any newer archive. Seven selections are current, not a permanent limit; larger lists may require a navigation-layout decision.

## 6. About and approved photography

### Revised About wording — in the v14 package

hi, i’m matt. i enjoy experimenting with different sounds, finding little things that inspire me and seeing where they go. i also love discovering music and sharing it with others, whether it’s something i’ve made or something i’ve found along the way. cheers.

Keep `cheers.` lowercase and inline with the paragraph. Preserve the existing text otherwise and its justified treatment.

### Approved photograph specification

| Property | Requirement |
|---|---|
| Asset | Actual owner-supplied photograph; optimized WebP, not a substitute or generated image |
| Placement | Directly beneath About paragraph |
| Alignment | Horizontally centered |
| Mobile width | 60% of viewport width, capped at 240px, never wider than the content area |
| Desktop width | Maximum 320px, never wider than the content area |
| Aspect ratio | Preserve original proportions; explicit intrinsic dimensions reserve space |
| Reveal | Darkroom Development, stationary gradual reveal |
| Duration | 1.8 seconds |
| Activation | On entering view |
| Repetition | Once per page load |
| Reduced motion | Immediately visible without animation |
| No JavaScript / unsupported observer | Visible photograph without animation |

The approved responsive limits supersede the earlier 440px cap. Preserve the actual approved reveal treatment rather than inventing an alternative. The v12 `docs/script.js` reveals the photograph once, when at least 20% of it is in view, shows it at once under reduced motion, and leaves it visible without JavaScript or intersection detection; the v14 package keeps that file unchanged. The photograph supports recognition without competing with music. Optimize loading and prevent layout shifts; avoid unnecessary movement, flashing and repeat animations. These dimensions are design choices, not measured conversion benchmarks. The responsive preview was approved, but deployment of these revised dimensions is unverified; the v14 package implements them. Use the original or the exact optimized asset from the authorized package, with accurate alternative text based on the actual image. The v14 package keeps the v12 path `docs/assets/about-photo.webp` (960 × 960 px) and the v12 alternative text; the file itself comes from the v12 package.

**Proposed breakpoint resolution:** reuse the existing 51rem desktop breakpoint (816px at default font size) for desktop sizing unless real-device review of the approved prototype establishes a different intended boundary. Below that width use the mobile formula; at or above it use the 320px cap. Exact breakpoint remains a review detail, not an owner-approved value. The v14 package uses 51rem.

## 7. Footer and responsive design

### Final requested footer order and treatment

`© 2026 MyFriendMatt` — `get in touch` — Instagram icon — YouTube icon — `StratoSonic`

Dashes above indicate order only; do not add visible separators unless approved. `get in touch` is an amber (`#e2a24a`), underlined text link to `mailto:myfriendmatt.music@gmail.com`, opening the visitor's configured email application with recipient populated. No form or separate contact section. v11 retained 0.75rem contact text; the later consistency request supersedes the isolated small text size and asks for matching/proportionate footer text. Preserve Instagram and YouTube destinations from the header and StratoSonic at https://soundbetter.com/profiles/8907-stratosonic. No TikTok destination is approved.

Keep a compact single line at widths where it fits, vertically centered text/icons, consistent text sizing, preserved touch targets and responsive spacing. Reduce excess gaps before reducing font size. Do not hide or truncate content. Preserve icon proportions and existing approved platform marks. Exact shared size, icon spacing and narrow-screen arrangement require visual review.

### Website-wide responsive requirements

Establish consistent bounded scaling of typography, spacing, alignment, and component sizes through shared CSS rules, retaining Space Grotesk, existing content boundaries and the music-first hierarchy. Improve separation between Music, About and footer without introducing new backgrounds or competing visual elements. Preserve native player dimensions and control visibility.

### Proposed implementation resolutions — pending visual approval

- Centralize existing sizing and spacing tokens in `docs/styles.css`, using CSS custom properties and `clamp()` where appropriate. Preserve the existing 46rem maximum and established hierarchy instead of introducing an arbitrary new scale.
- Use Flexbox for footer alignment. Retain the existing footer 0.875rem base size as a starting point for all text, including contact, and adjust spacing fluidly. Wrap naturally where the content cannot fit without clipping or unreadable text; maintain order, touch targets and vertical alignment. Do not promise one line at every possible viewport or zoom setting. This accessibility exception is a proposed resolution to the single-line constraint, not a new approved design.
- Reuse the existing 1px umber (`#2c2620`) divider between Music and About, using shared section spacing. Review slightly stronger muted section headings without changing the dynamic release-title hierarchy. Exact heading weight, size and spacing remain subject to visual approval.
- Test 320, 375, 390, 430, 768, 816, 1024 and 1280 CSS pixels, enlarged text, browser zoom and reduced motion. Confirm no clipping, overlap or unexpected horizontal page scroll, except intentional carousel scrolling.

### Implementation in the v14 package — awaiting owner visual approval

- Tokens: the existing type sizes and gaps are named once at the top of `docs/styles.css`, with their values unchanged. New tokens cover the footer text size, the divider, the touch target and the photograph width. `docs/carousel.css` keeps its own values and is not part of the package.
- Breakpoints: 24.375rem (390px at the default text size), where the footer becomes one line, and the existing 51rem, where the header sits side by side and the photograph takes its desktop width.
- Footer text: one shared size for all items, including the contact link.
- Footer, 390px and wider: one line, spread from the left content edge to the right; the owner accepted the edge-to-edge spread on December 10, 2026. The gaps close first and never go below 0.5rem. Only then does the text step down, from 0.875rem at 450px to 0.75rem at 400px and narrower.
- Footer, narrower than 390px: two rows of two at 0.875rem (copyright and contact, then icons and StratoSonic), because one line would need text smaller than 0.75rem. If a row still cannot fit, as with much enlarged text, items move to further rows. Nothing is clipped, hidden or truncated.
- Footer social icons: targets are 2.25rem wide and 2.75rem tall (they were 2.75rem square). The narrower width is what lets one line fit at 390px. Restoring 2.75rem moves the one-line threshold to about 395px. The owner reviewed the icons in the preview on December 10, 2026 and found their size appropriate.
- Divider: a 1px umber line in the middle of the existing gap between Music and About, the same line as above the footer. Section headings are weight 600 (they were 500), with size and colour unchanged; the release title is unchanged.

## 8. Existing maintenance obligations and deferred work

Carry these forward from the v9 consolidated handoff. Do not silently widen the authorized release scope or describe any item as fixed without inspecting actual source.

- Synchronize missing `data-date="2026-09-18"` metadata in the standalone Spotify and Apple Music cards while retaining hidden date display. Correct outdated comments referring to `script.js` instead of `carousel.js`; remove unused large-title and left-aligned About alternatives only during authorized cleanup.
- Fix reported seventh carousel dot/count overlap at 320px without redesigning other sizes. Existing reported dot capacity is eight at 375px, nine at 390px and sixteen at 1280px; review larger card counts when needed.
- Owner selected solid Instagram camera and solid YouTube button with consistent visual weight. Source official marks and preserve proportions. Mixcloud mark perceived size needs correction; review an official mark at balanced size before shipping a visible change. Verify whether newer packages already address these issues.
- Real playback and switching across all seven platforms, Safari, Firefox and actual phones remain unverified in the v9 handoff. The recorded desktop test confirmed loading, not playback. The earlier stand-in suite recorded 62/65, with outdated expectations for YouTube players. The original test script was not supplied here; update expectations for seven frames, youtube-nocookie.com, hidden dates, responsive header, synchronized references, 320px controls, native player dimensions and no-JavaScript content when the test is recovered.
- Existing historical feature backlog: `MyFriendMatt-01` listening carousel; `MyFriendMatt-02` Spotify profile research; `MyFriendMatt-03` Apple Music profile research; `MyFriendMatt-04` cross-platform identity; `MyFriendMatt-05` authentic photography; `MyFriendMatt-06` possible domain fundraiser; `MyFriendMatt-07` curated listening; `MyFriendMatt-08` photo gallery. These are proposals, not scheduled work. Correct older abbreviated identifiers only if the branch is reused or separately authorized. No new category links, galleries, TikTok, analytics, contact forms or unrelated features without approval.

## 9. Verification and release process

1. Recover and inspect the original v9–v12 archives and the actual approved photograph. No v13 package exists. Compare path-by-path; identify overlapping changes and preserve independent approved changes. Inspect any current repository source before publication if it has moved beyond the baseline. Do not publish a reconstructed v9-only package over newer work.
2. Merge approved photo sizing/reveal, About wording, footer contact/order and responsive requirements. Use the proposed header, divider, typography and footer-wrap decisions for collaborative review; do not mark them final without approval. Reconcile earlier maintenance and media architecture according to the authorized scope.
3. Verify source consistency, asset paths and intrinsic dimensions, exact wording, links, native frames, no-JavaScript fallback, keyboard accessibility, reduced motion, actual responsive rendering with real font, footer fit and photograph reveal. Separately verify real platform loading and playback where possible. Document any untested behavior. Existing performance targets are main-content load within 2.5s, interaction response within 200ms, layout shift score at or below 0.1 and normal text contrast at least 4.5:1; these are targets, not verified outcomes.
4. Assign an unused release version only when the merge is actually implemented. Update relevant references and metadata, and deliver one verified ZIP of changed files and necessary new assets at repository paths. Existing `docs/CNAME`, `docs/404.html`, `docs/favicon.ico`, `docs/apple-touch-icon.png`, `docs/assets/social-card.png`, `docs/assets/fonts/space-grotesk-latin-wght-normal.woff2` and `docs/assets/fonts/OFL.txt` remain in place. Preserve unchanged assets.
5. The owner extracts the ZIP and uploads its contents, not the ZIP or enclosing folder, at https://github.com/mattcheez/mfm.music/upload/main. Check paths, commit directly to main with the actual release number, verify successful Pages deployment at https://github.com/mattcheez/mfm.music/actions and check the live site. Existing files at matching paths are replaced; other files remain. Explain separately necessary deletions if any.
6. Existing `saferelease` ruleset protects the default branch against deletion and force pushes; no pull-request requirement. Do not change rulesets, branches or history without authorization.

## 10. Reconciliation status and decisions

All three December 9 handoffs are combined here with the standing v9 requirements and the approved v11 contact treatment. The newer footer ordering and photo limits supersede older values; previous proposals remain marked as such. A v14 update package implementing them was prepared from the v12 source files. Repository settings and publication were not changed.

### Owner decisions, December 10, 2026

Given by the owner after reviewing the v14 preview.

| Subject | Decision |
|---|---|
| Version | No v13 package exists. The release is v14; a skipped number is acceptable. |
| Period | A slightly rounded square. The typeface's own period is acceptable if the drawn one cannot be kept. |
| Footer spread | Edge to edge, as shown in the preview. |
| Footer social icons | The size shown in the preview is appropriate. |

Still awaiting owner approval: the two rows of two in the footer below 390px and the footer text step-down, both breakpoints, the divider, the section-heading weight, and the navigation spacing beside the wordmark.

One thing remains before upload: add `docs/assets/about-photo.webp` from the v12 package.

### v14 package record

- Files: `itsjustme.md`, `docs/index.html`, `docs/styles.css`, `docs/README.md`, and `docs/script.js` unchanged from v12. `docs/carousel.css`, `docs/carousel.js`, `carousel.html`, `carousel-media.md` and the root `README.md` are untouched, so the carousel items in section 8 remain open.
- Source inspection: the v12 files against the v14 files, change by change.
- Simulated browser test, with stand-in players and a stand-in photograph. The font was Space Grotesk from its public package, not byte-compared with the repository file. The carousel styles and script were the v9-labelled copies, because the v12 copies were not supplied.
- In that test, outside the listed changes, the position, size, weight and colour of the navigation, tagline, release title, carousel, players and controls are identical in v12 and v14 at 320, 390, 768 and 1280px.
- In that test: no horizontal page scroll at 320, 360, 375, 390, 393, 402, 412, 430, 450, 768, 816, 1024 and 1280px. Footer one line from 390px, two rows of two below. Photograph 60% of the screen up to 240px, and 320px from 816px. Reveal plays once and is skipped under reduced motion. The page works without JavaScript. With text enlarged to 200% at 320px the carousel dot row overflows by 40px, exactly as in v12.
- Not tested: real player loading and playback, Safari, Firefox, real phones, the actual photograph, the live site.
