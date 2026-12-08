# Where does the Wadden Sea Region end? (MapLibre StoryMap)

Monzer H. Sarker and Frans J. Sijtsma, Faculty of Spatial Sciences, University of Groningen, The Netherlands.
Wadden Sea SES Portal, draft of December 2026.

A scroll-driven story of three definitions of the Wadden Sea Region as a social-ecological system (SES):
narrow, default and broad, compared with the Wadden Sea itself (Baptist et al. 2019) and the Wadden Sea Region by height.

- Light version: `index.html` (https://monzerses.github.io/Wadden-SES-StoryMap/)
- Dark version: `dark.html` (https://monzerses.github.io/Wadden-SES-StoryMap/dark.html), the same files with `WADDEN_THEME = 'dark'`

## How it is built
A copy of the free MapLibre storytelling template by opengeos
(https://github.com/opengeos/maplibre-gl-storymaps, MIT licence; its original README is in TEMPLATE_README.md).
No Mapbox, no API keys. Basemaps: CARTO Positron and Dark Matter (© OpenStreetMap contributors © CARTO), recoloured in `layers.js`.

| File | What it does |
| --- | --- |
| `config.js` | Title, authors, photos, the chapters (text, which layers are on) and the extent each chapter fits the map to |
| `layers.js` | Project layers, legend per chapter, styles, basemap recolouring, tidal flats, and fitting the map beside the text box |
| `index.html`, `dark.html` | The template page (loads `layers.js`, calls `addWaddenLayers(map)` on load, legend box, movable map) |
| `data/*.geojson` | Boundaries: SES definitions and their units, WSR by height, maritime zones, 10 km coastal zone, the Wadden Sea (Baptist et al. 2019) |
| `data/eq_quality*.png` | Ecological quality, 100 m, light and dark colours (corrected WFD scores, December 2026) |
| `data/wadden_ecotopes*.png` | Trilateral ecotope map of the Wadden Sea (Baptist et al. 2019), seven groups, light and dark colours |
| `data/photos/` | Compressed copies (1920 px) of four Wikimedia Commons photos; credits and licences in the footer |

The script links in the HTML pages carry a version number (`?v=...`); raise it after changing `config.js` or `layers.js`
so browsers load the new files.

## Draft: Dredging Holwert – Ameland (`ameland/`)
A second StoryMap after the storyboard by Wander Jager (WADCouple), at https://monzerses.github.io/Wadden-SES-StoryMap/ameland/.
Same template and look; it uses the ecotope image from `data/`. Dashed boxes mark pictures, videos, map data and sources still
to come from the author; replace each `ph(...)` in `ameland/config.js` with the picture or video when it arrives.
