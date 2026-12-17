# Grid Switch

For Squarespace 7.1 (Fluid Engine). A full-bleed section of image tiles with a button in the middle. Clicking the button, or any tile, sends every tile flying into a thumbnail strip, and the chosen image fills the screen with its title. Clicking a thumbnail shows that image. Close (or Esc) sends the tiles back.

Images come from a blog or portfolio collection. It uses each post's thumbnail and title.

## Install

**Footer** (Settings → Developer Tools → Code Injection → Footer):

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/sq-assets/grid-switch@v1.0.0/effect.css">
<script src="https://cdn.jsdelivr.net/gh/sq-assets/grid-switch@v1.0.0/effect.js"></script>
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
| `data-rows` | Rows (4) |
| `data-ratio` | Tile shape, e.g. `1` or `4/5` |
| `data-gap` | Space between tiles in px (0) |
| `data-width` | Grid width as % of the section (120) |
| `data-parallax` | How far columns drift on scroll in px (80, 0 = off) |
| `data-speed` | Fly time in seconds (1.2) |
| `data-button`, `data-close` | Button text ("Click me" / "Close me") |
| `data-title="off"`, `data-link="off"` | Hide the title / stop it linking to the post |
| `data-thumb` | Thumbnail size in px (64) |
| `data-accent` | Active thumbnail outline colour (your site accent) |
| `data-bg` | Background colour (#111) |
| `data-shade` | Darkening over the big image, 0–1 (.25) |

The buttons use your site's primary button style. While Edit is open the block shows a placeholder.
