# Grid Switch

For Squarespace 7.1 (Fluid Engine). A full-bleed section of image tiles with a button in the middle. Clicking the button, or any tile, dives into the grid: it zooms in while alternate columns slide past each other, until one image fills the screen. Its title then slides up and a thumbnail strip rises in. Clicking a thumbnail wipes to that image. Close (or Esc) zooms back out to the grid.

Images come from a blog or portfolio collection. It uses each post's thumbnail and title.

## Install

**Footer** (Settings → Developer Tools → Code Injection → Footer):

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/sq-assets/grid-switch@v1.3.0/effect.css">
<script src="https://cdn.jsdelivr.net/gh/sq-assets/grid-switch@v1.3.0/effect.js"></script>
```

**Code Block** (anywhere in the section, which should be full-screen height):

```html
<div class="kv-gs-block" data-collection="/gallery"></div>
```

## Settings (optional, on the Code Block)

| Setting | What it does |
|---|---|
| `data-collection` | Blog or portfolio address (`/portfolio`) |
| `data-max` | Most images to use |
| `data-cols`, `data-cols-mobile` | Columns (6 / 3) |
| `data-across`, `data-across-mobile` | How many tiles fit across the screen at rest (5 / 2.5) |
| `data-rows` | Minimum rows (7). More are added if the section needs them |
| `data-gap` | Space between tiles in px (0) |
| `data-parallax` | How far columns drift on scroll in px (60, 0 = off) |
| `data-speed` | Zoom time in seconds (1.6) |
| `data-hold` | `on` (default) = the section's own blocks (e.g. a title) and the button stay in the middle of the screen as you scroll through the section; `off` = button sits in the section's centre |
| `data-hold-gap` | Space between your blocks and the button in px (24) |
| `data-button`, `data-close` | Button text ("Click me" / "Close me") |
| `data-title="off"`, `data-link="off"` | Hide the title / stop it linking to the post |
| `data-thumb` | Thumbnail size in px (64) |
| `data-accent` | Active thumbnail outline colour (your site accent) |
| `data-bg` | Background colour (#111) |
| `data-shade` | Darkening over the big image, 0–1 (.2) |

Tiles are shaped like half the screen (on phones ¾ of the width and 60% of the height), so the zoom lands on one image with its neighbours around it before it grows to full screen. On phones the thumbnail strip swipes sideways. The section is at least full-screen height.

The buttons use your site's primary button style. While Edit is open the block shows a placeholder.
