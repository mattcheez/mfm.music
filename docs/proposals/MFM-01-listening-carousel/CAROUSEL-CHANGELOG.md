# MyFriendMatt listening carousel: version log

Selected visual prototype: **v5-theme.1** (2026-12-07), file `listening-carousel-v5-theme-1.html`. Status: saved for future development; not approved for production integration. Functional baseline: v5.

The version is recorded in three places inside the file: the comment on line 2, `data-version` on `<html>`, and the chip in the page header.

## Which file is which

| Version | File name it was shared under | State |
|---|---|---|
| v5-theme.1 | `listening-carousel-v5-theme-1.html` | Selected tinted visual prototype; not live. |
| v5 | `listening-carousel-v5.html` | Archived functional baseline. |
| v4 | `myfriendmatt-listening-carousel.html` (third copy) | Superseded by v5. |
| v3 | `myfriendmatt-listening-carousel.html` (second copy) | Superseded. |
| v2-alt | Alternate v2 prototype | Fork of v2. Superseded: v5 has everything it added. |
| v2 | `myfriendmatt-listening-carousel.html` (first copy) | Superseded. |
| v1 | Published page only, no file | Superseded. |

v2, v3 and v4 all went out under the same file name, so copies in a downloads folder can only be told apart by date. From v5 on, the number is in the name and in the file.

## What changed

### v5-theme.1 (2026-12-07)
- Tinted treatment selected for the saved prototype; it is the default when the file opens. Accent-only and full-color comparison controls remain available for design review.
- Black background, white text, neutral gray surfaces and Helvetica Neue with Helvetica, Arial and sans-serif fallbacks; the wordmark is MyFriendMatt.
- Platform-derived accent colors: Spotify #1ED760, Apple Music #FA243C, SoundCloud #FF5500, Mixcloud #5000FF, YouTube and YouTube Music #FF0033, Bandcamp #629AA9. Exact brand values remain provisional.
- Existing seven platform URLs, on-demand player behavior, manual navigation and fallbacks are retained. No production changes are authorized.
- Playback, mobile devices and Safari/Firefox have not been retested for this revision. An iframe load event cannot reliably confirm playable media or identify every provider error.

### v5 (2026-12-07)
- Version number added to the file name, the file, and the page header.
- A card whose player cannot run falls back to a plain link to the platform instead of showing an error:
  - **Opened from disk:** the YouTube and YouTube Music cards become "Open on ..." links, because YouTube's player only runs from a web address.
  - **Preview pane that blocks other sites:** after the first blocked attempt, every card becomes a link.
  - **Offline:** the card says so and loads nothing.
  - **Player does not answer within 15 seconds:** the card closes the player, says so, and can be tried again.
  - **Card with no player address:** becomes a link. This replaces the hand-made link card in v2-alt.
- No change to layout, carousel behaviour, links or player addresses.

### v4 (2026-12-07)
- Spotify and Apple Music moved from sample content to "is the word".
- All seven players confirmed loading in a real browser page.

### v3 (2026-12-07)
- SoundCloud, Mixcloud, Bandcamp and YouTube moved from sample content to MyFriendMatt links.

### v2-alt (2026-12-07)
- Spotify, SoundCloud and Mixcloud moved to MyFriendMatt links.
- Apple Music left without a player or link. Bandcamp left as a link only.

### v2 (2026-12-07)
- Seven cards with embedded players that load on demand, one at a time. Sample content.

### v1 (2026-12-07)
- Four link-out cards, no embedded players.

## Content in v5

| Card | Shows | Direct link | Player address |
|---|---|---|---|
| Spotify | is the word | `https://open.spotify.com/track/1tAsrH8ebSwaXN8CHkWWRo` | `https://open.spotify.com/embed/track/1tAsrH8ebSwaXN8CHkWWRo` |
| Apple Music | is the word | `https://music.apple.com/us/album/is-the-word/6813538119?i=6813538124` | `https://embed.music.apple.com/us/album/is-the-word/6813538119?i=6813538124` |
| SoundCloud | 14u14me.mix01_oct2025 | `https://soundcloud.com/myfriendmatt/4u4me01?in=myfriendmatt/sets/one-for-you-one-for-me-mixes` | `https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/myfriendmatt/4u4me01` plus display options |
| Mixcloud | CLBEVL (Club Evil 2025 09.13 Live Mix) | `https://www.mixcloud.com/myfriendmatt/clbevl-mix-live-2025-0913/` | `https://www.mixcloud.com/widget/iframe/?hide_cover=1&feed=%2Fmyfriendmatt%2Fclbevl-mix-live-2025-0913%2F` |
| YouTube | Samurai Jack remix | `https://youtu.be/NCstQJCqYr0` | `https://www.youtube-nocookie.com/embed/NCstQJCqYr0` |
| YouTube Music | firebb | `https://music.youtube.com/watch?v=ftLulnV5TnA` | `https://www.youtube-nocookie.com/embed/ftLulnV5TnA` |
| Bandcamp | Hold Me Controller | `https://myfriendmatt.bandcamp.com/track/hold-me-controller-myfriendmatt` | `https://bandcamp.com/EmbeddedPlayer/track=1557015491/...` |

To change a card, edit its `data-embed`, the `href` on its "Open on ..." link, and its label. Nothing else refers to the content.

## What was tested

- **Players (v4 addresses, unchanged in v5):** all seven loaded in a real browser page on 2026-12-07. Nobody pressed play, so audio playback itself is unconfirmed.
- **v5 fallbacks:** each of the five cases above was run in headless Chromium and behaved as described.
- **Not tested:** Safari and Firefox, phones, and the page running on the real site.

## Repository status

- MFM-01 in the feature backlog tracks this proposal. These standalone files are for design review, not deployment.
- `carousel-v4-to-v5.patch` records the original functional changes from v4 to v5. It applies to the v4 file named `myfriendmatt-listening-carousel.html` with `patch -p1`; the archived baseline also includes neutral page metadata and footer wording.
- Integration into the live site, browser and playback validation, and any release require separate approval.
