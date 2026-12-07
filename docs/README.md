# MyFriendMatt

Official music website for MyFriendMatt, featuring original music, DJ sets, and edits/remixes.

## Website

Intended address: https://myfriendmatt.music/

## Project

A responsive single-page static website built with plain HTML, CSS, and JavaScript. There is no build step and nothing to install. Any static web host can serve it.

## Local development

From the repository root, serve the site using a local static HTTP server. For example, with Python 3 installed:

    python3 -m http.server 8000

Open http://localhost:8000/ in a browser.

Opening `index.html` directly from disk also works, but some browsers then refuse to load the bundled font and show a fallback typeface.

## Repository structure

- `index.html` — page markup, all content and links, and the page's metadata
- `styles.css` — layout, typography, colours, and responsive styling
- `script.js` — player-card navigation and on-demand loading of additional players
- `404.html` — self-contained "page not found" page
- `favicon.ico`, `apple-touch-icon.png` — site icons
- `assets/social-card.png` — image shown in link previews
- `assets/fonts/` — the bundled Space Grotesk font file and its licence

## Editing content

All text, links, and player cards live in `index.html`, in three marked blocks: `PLAYER CARDS`, `CATEGORY LINKS`, and `CONTACT`. Colour, type, and spacing values are the tokens at the top of `styles.css`.

The link-preview image and the `404.html` page use the full address `https://myfriendmatt.music/`, because they cannot rely on relative paths. Everything else is relative.

## Privacy

The site sets no cookies and runs no analytics. The music player is an embed served by Spotify, which applies its own privacy practices.

## Deployment

Upload the files in this folder, keeping their paths, to the publishing root of a static web host. The page's own assets use relative paths, so the site also works from a sub-folder.

## Attribution

MyFriendMatt / StratoSonic. Third-party platform names and artwork remain the property of their respective rights holders.

Space Grotesk is copyright The Space Grotesk Project Authors and is bundled under the SIL Open Font License 1.1 (see `assets/fonts/OFL.txt`). That licence applies to the font file only.
