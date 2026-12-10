# MyFriendMatt — v14

Official music website: https://myfriendmatt.music/.

This static site uses HTML, CSS and JavaScript. Seven native platform players are embedded directly in the listening carousel. Each card also links to the original media on its platform. No separate cover files or additional player-loading controls are required.

## Preview

From the repository root, run `python3 -m http.server 8000 --directory docs` and open http://localhost:8000/.

## Files

- `index.html`: page content, native player addresses, direct media links and metadata.
- `styles.css`: layout, typography, responsive styles and player containers.
- `carousel.css`: carousel layout and platform tints.
- `carousel.js`: carousel controls and active-card headings.
- `script.js`: one-time About photograph reveal; carousel code remains in `carousel.js`.
- `assets/about-photo.webp`: optimized studio photograph, 960 × 960 px.
- `assets/icons/`: platform link icons.
- Existing site assets, font, font license, social preview, favicon, domain configuration and 404 page remain in their original locations.

## Privacy

The site includes no first-party analytics. Native media players connect to their respective services, which apply their own privacy practices. Playback is user-initiated.

## Publication

GitHub Pages serves the `docs/` directory on the main branch. The repository owner approves changes and controls publication. Upload extracted files at their existing repository paths, not the archive itself.

## Rights

MyFriendMatt / StratoSonic. Third-party platform names, artwork and other media remain the property of their respective rights holders. Space Grotesk is distributed under the SIL Open Font License 1.1; see `assets/fonts/OFL.txt`.
