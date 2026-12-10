# MyFriendMatt — carousel media register

Register version: 1.1
Website versions: 9–11 (unchanged carousel)

Seven media selections, with native player markup. The five existing players are preserved from the supplied carousel; the two YouTube player addresses use the corresponding video IDs. Spotify retains the compact 152px player and omits tracking parameters. The two YouTube players use the existing 208px stage height. YouTube Music uses the standard YouTube player. No separate artwork is required.

Playback status: unverified for all seven. The player markup is ready to integrate, but the platform-generated snippets could not be independently retrieved.

## 01 — Spotify

Title: is the word
Label: latest release
Media URL: https://open.spotify.com/track/1tAsrH8ebSwaXN8CHkWWRo
Embed URL: https://open.spotify.com/embed/track/1tAsrH8ebSwaXN8CHkWWRo?theme=0
Player height: 152 px

```html
<iframe title="Spotify player" height="152" src="https://open.spotify.com/embed/track/1tAsrH8ebSwaXN8CHkWWRo?theme=0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" width="100%" style="border: 0;"></iframe>
```

## 02 — Apple Music

Title: is the word
Label: latest release
Media URL: https://music.apple.com/us/album/is-the-word/6813538119?i=6813538124
Embed URL: https://embed.music.apple.com/us/album/is-the-word/6813538119?i=6813538124&theme=dark
Player height: 175 px

```html
<iframe title="Apple Music player" height="175" loading="lazy" src="https://embed.music.apple.com/us/album/is-the-word/6813538119?i=6813538124&amp;theme=dark" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" width="100%" style="border: 0;"></iframe>
```

## 03 — SoundCloud

Title: 14u14me.mix01_oct2025
Label: dj set
Media URL: https://soundcloud.com/myfriendmatt/4u4me01?in=myfriendmatt/sets/one-for-you-one-for-me-mixes
Embed URL: https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/myfriendmatt/4u4me01&color=%23ff9233&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=true
Player height: 166 px

```html
<iframe title="SoundCloud player" height="166" loading="lazy" src="https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/myfriendmatt/4u4me01&amp;color=%23ff9233&amp;auto_play=false&amp;hide_related=true&amp;show_comments=false&amp;show_user=true&amp;show_reposts=false&amp;show_teaser=false&amp;visual=true" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" width="100%" style="border: 0;"></iframe>
```

## 04 — Mixcloud

Title: CLBEVL (Club Evil 2025 09.13 Live Mix)
Label: live dj set
Media URL: https://www.mixcloud.com/myfriendmatt/clbevl-mix-live-2025-0913/
Embed URL: https://www.mixcloud.com/widget/iframe/?hide_cover=1&feed=%2Fmyfriendmatt%2Fclbevl-mix-live-2025-0913%2F
Player height: 120 px

```html
<iframe title="Mixcloud player" height="120" loading="lazy" src="https://www.mixcloud.com/widget/iframe/?hide_cover=1&amp;feed=%2Fmyfriendmatt%2Fclbevl-mix-live-2025-0913%2F" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" width="100%" style="border: 0;"></iframe>
```

## 05 — YouTube

Title: Samurai Jack remix
Label: remix
Media URL: https://youtu.be/NCstQJCqYr0
Embed URL: https://www.youtube-nocookie.com/embed/NCstQJCqYr0?autoplay=0
Player height: 208 px

```html
<iframe title="YouTube player" height="208" loading="lazy" src="https://www.youtube-nocookie.com/embed/NCstQJCqYr0?autoplay=0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" width="100%" style="border: 0;"></iframe>
```

## 06 — YouTube Music

Title: firebb
Label: official release
Media URL: https://music.youtube.com/watch?v=ftLulnV5TnA
Embed URL: https://www.youtube-nocookie.com/embed/ftLulnV5TnA?autoplay=0
Player height: 208 px

```html
<iframe title="YouTube Music player (YouTube)" height="208" loading="lazy" src="https://www.youtube-nocookie.com/embed/ftLulnV5TnA?autoplay=0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" width="100%" style="border: 0;"></iframe>
```

## 07 — Bandcamp

Title: Hold Me Controller
Label: featured track
Media URL: https://myfriendmatt.bandcamp.com/track/hold-me-controller-myfriendmatt
Embed URL: https://bandcamp.com/EmbeddedPlayer/track=1557015491/size=large/bgcol=333333/linkcol=ffffff/tracklist=false/artwork=small/transparent=true/
Player height: 120 px

```html
<iframe title="Bandcamp player" height="120" loading="lazy" src="https://bandcamp.com/EmbeddedPlayer/track=1557015491/size=large/bgcol=333333/linkcol=ffffff/tracklist=false/artwork=small/transparent=true/" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" width="100%" style="border: 0;"></iframe>
```

## Change history

- 1.1 — Filled all seven player snippets and added native players for the two video cards; retained supplied media URLs, titles, labels and visual settings.
- 1.0 — Initial media register.
