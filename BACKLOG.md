# MyFriendMatt — feature backlog

Last updated: 2026-12-07

Status: proposed for future development; implementation not authorized by this document. Priorities are provisional, not a release schedule. Preserve the existing music-first, black-and-white minimalist design and case-sensitive MyFriendMatt wordmark.

## High priority

### MFM-01 — Multi-platform listening carousel
- Status: tinted visual prototype selected and saved for future development; production implementation pending separate approval.
- Prototype: [v5-theme.1 (tinted by default)](docs/proposals/MFM-01-listening-carousel/listening-carousel-v5-theme-1.html); [v5 baseline](docs/proposals/MFM-01-listening-carousel/listening-carousel-v5.html); [version history](docs/proposals/MFM-01-listening-carousel/CAROUSEL-CHANGELOG.md); [v4-to-v5 patch](docs/proposals/MFM-01-listening-carousel/carousel-v4-to-v5.patch).
- [ ] Evaluate expanding the existing user-controlled carousel across Spotify, Apple Music, SoundCloud, Mixcloud, YouTube, YouTube Music and Bandcamp.
- [ ] Match content to each platform: original releases, DJ sets, edits/remixes, experiments, performances and videos.
- [ ] Provide manual swipe, keyboard-accessible controls, visible indicators and direct platform links.
- [ ] Avoid automatic rotation and playback; load embeds only when needed.
- [ ] Verify embed availability and playback restrictions, particularly for YouTube Music (standard YouTube embed or direct link), and test mobile/desktop accessibility and performance.
- References: [Spotify embeds](https://developer.spotify.com/documentation/embeds), [SoundCloud embeds](https://help.soundcloud.com/hc/en-us/articles/115003453587-Embedding-a-track-or-playlist), [YouTube embeds](https://developers.google.com/youtube/player_parameters).

### MFM-02 — Spotify artist profile research and optimization
- [ ] Review artist image, photo gallery, biography, Artist Pick, curated playlists, Clips/Canvas, shows, merchandise and Fan Support; verify eligibility and regional availability.
- [ ] Identify useful profile content and navigation patterns to adapt to the website without duplicating the streaming service.
- Reference: [Spotify for Artists](https://artists.spotify.com/en/blog/making-the-most-of-your-artist-profile-on-spotify).

### MFM-03 — Apple Music artist profile research and optimization
- [ ] Review available artist imagery, biography/Q&A, featured content, playlists, influences, music videos and visual customization; verify actual availability in Apple Music for Artists.
- [ ] Identify useful patterns for presenting artist identity and music.
- Reference: [Apple Music for Artists](https://artists.apple.com/support/3391-artist-content-profile).

### MFM-04 — Cross-platform artist identity
- [ ] Evaluate consistent artist name, wordmark, portrait, release artwork, and links across the website and music platforms.
- [ ] Preserve Helvetica Neue Bold for the wordmark/headings and Helvetica Neue Regular for body/navigation, subject to font availability and licensing.

## Medium priority

### MFM-05 — Authentic artist and social photography
- [ ] Explore a single authentic artist, group/party, live performance, studio or collaboration photograph.
- [ ] Compare the existing minimal layout with and without photography; assess whether it communicates identity or musical context rather than adding decorative clutter.
- [ ] Verify image rights and consent where relevant; optimize image size and accessibility.
- Research limitation: no established evidence that group photographs outperform individual portraits on independent artist websites.
- Reference: [Nielsen Norman Group — Photos as Web Content](https://www.nngroup.com/articles/photos-as-web-content/).

### MFM-06 — Domain acquisition fundraiser
- [ ] Explore optional fan contributions toward acquiring myfriendmatt.com; current reported asking price approximately $3,000, unverified.
- [ ] Verify domain ownership/listing, asking price, acquisition costs and availability before publishing a campaign.
- [ ] Compare Cash App, Venmo, GoFundMe and PayPal.Me for permitted fundraising use, fees, privacy, withdrawals and progress tracking; investigate Spotify Fan Support compatibility.
- [ ] Consider a dedicated bank account for proceeds and an unobtrusive footer link or separate support page.
- [ ] Define transparent campaign purpose, funding goal, handling of fees, excess funds and what happens if the domain cannot be acquired.
- [ ] Do not publish payment details or solicit contributions until the owner approves the campaign and provider.
- Potential copy (unapproved): "help me buy myfriendmatt.com — apparently, being my own friend costs $3,000."

## Optional / low priority

### MFM-07 — Curated listening and musical influences
- [ ] Explore artist-curated playlists, DJ selections, musical influences and collaborations as secondary content.

### MFM-08 — Dedicated photo gallery
- [ ] Defer unless research or actual content demonstrates a need beyond a single relevant photograph.

## Scope and validation

No website code, deployment configuration, artist profiles or payment accounts are changed by adding this backlog. Provider capabilities, fundraising eligibility and the domain price require verification before implementation. All feature implementation requires separate owner approval and repository review.
