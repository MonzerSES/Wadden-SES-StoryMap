// Wadden SES Portal – project layers for the MapLibre storytelling template.
// index.html calls addWaddenLayers(map) once the basemap has loaded.
// Every layer starts at opacity 0; the chapters in config.js fade them in and out.

var WADDEN_DARK_MAP = (typeof WADDEN_THEME !== 'undefined' && WADDEN_THEME === 'dark');
// Michael 11 and 14: stronger blues on the light (blue-grey) sea; lighter zones on the dark map.
var WADDEN_COLORS = {
    units: '#fce4ac', unitsEdge: '#bea064',
    wsr: WADDEN_DARK_MAP ? '#6fa8d6' : '#2a6496',
    z12: WADDEN_DARK_MAP ? '#8fc1e3' : '#1e4f77',
    z24: WADDEN_DARK_MAP ? '#c3dcee' : '#4a7fa6',
    baptist: '#2f8f83', coast: '#b5651d',
    broad: '#CC79A7', def: WADDEN_DARK_MAP ? '#56B4E9' : '#0072B2', narrow: '#D55E00'
};

// Legend entries: [label, swatch style]
var C = WADDEN_COLORS;
function fillSwatch(color, alpha, edge) { return 'background:' + rgba(color, alpha) + (edge ? ';box-shadow:inset 0 0 0 1.5px ' + edge : ''); }
function lineSwatch(color, dash, width) { return 'height:0;border-radius:0;border-top:' + (width || 3) + 'px ' + (dash || 'solid') + ' ' + color; }
function rgba(hex, a) { var n = parseInt(hex.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')'; }

// Frans 1: the Wadden Sea itself, from the trilateral ecotope map (Baptist et al. 2019), grouped into seven classes.
var ECO = WADDEN_DARK_MAP ? ['#6f9e5b', '#8c8266', '#7a6a50', '#9c8a63', '#3f5f73', '#2e4a5e', '#6a6a6a']
                          : ['#5f8f4e', '#eadcae', '#c8ad80', '#e2cd9c', '#8fb0c6', '#5b88a8', '#7d7d7d'];
var LEGEND_ITEMS = {
    eco1: ['Salt marsh and pioneer zone', 'background:' + ECO[0]],
    eco2: ['Beaches and sandbanks above high water', 'background:' + ECO[1]],
    eco3: ['Tidal flats, calm', 'background:' + ECO[2]],
    eco4: ['Tidal flats, dynamic', 'background:' + ECO[3]],
    eco5: ['Shallow water, calm', 'background:' + ECO[4]],
    eco6: ['Gullies and channels, dynamic', 'background:' + ECO[5]],
    eco7: ['Hard substrate and other', 'background:' + ECO[6]],
    baptistLine: ['The Wadden Sea (Baptist et al. 2019)', lineSwatch(WADDEN_DARK_MAP ? '#7fd0c4' : '#2f8f83', 'solid', 2)],
    wsr: ['WSR by height (−10 m to +5 m)', fillSwatch(C.wsr, .35, C.wsr)],
    wsrLine: ['WSR by height (outline)', lineSwatch(C.wsr, 'solid', 2)],
    eq: ['Ecological quality: 0 (degraded) → 1 (intact)', 'background:linear-gradient(90deg,' + (WADDEN_DARK_MAP ? '#1b2622,#1f3a2e,#25553a,#2f7344,#4c9a4f,#86c25f,#d4ee8a' : '#f7fcf5,#c7e9c0,#a1d99b,#74c476,#41ab5d,#238b45,#00441b') + ');box-shadow:inset 0 0 0 1px #888;flex-basis:60px'],
    unitsDef: ['Default units (NUTS 3 / LAU)', fillSwatch(C.units, WADDEN_DARK_MAP ? .55 : .9, C.unitsEdge)],
    munis: ['Coastal municipalities (LAU)', lineSwatch(C.unitsEdge, 'solid', 1)],
    nm12: ['12 nautical miles', lineSwatch(C.z12, 'dashed', 2)],
    nm24: ['24 nautical miles', lineSwatch(C.z24, 'dotted', 2.5)],
    units: ['SES land units', fillSwatch(C.units, WADDEN_DARK_MAP ? .55 : .9, C.unitsEdge)],
    sea24: ['Sea: up to 24 NM', fillSwatch(C.z24, .35)],
    sea12: ['Sea: up to 12 NM', fillSwatch(C.z12, .35)],
    baptist: ['Sea: Wadden Sea (Baptist et al. 2019)', fillSwatch(C.baptist, .35, C.baptist)],
    coast: ['10 km from the coastline', fillSwatch(C.coast, .18, C.coast)],
    broad: ['Broad SES (dashed)', lineSwatch(C.broad, 'dashed', 4)],
    broadWide: ['Broad SES (dashed, wide)', lineSwatch(C.broad, 'dashed', 6)],
    def: ['Default SES (solid)', lineSwatch(C.def, 'solid', 4)],
    narrow: ['Narrow SES (dotted)', lineSwatch(C.narrow, 'dotted', 4)]
};

// Which legend each chapter shows (chapter id -> legend keys).
// config.js names these as callbacks: callback: 'legend_<chapter id>'
var CHAPTER_LEGENDS = {
    why: ['eco1', 'eco2', 'eco3', 'eco4', 'eco5', 'eco6', 'eco7', 'baptistLine'],
    height: ['wsr'],
    quality: ['eq', 'wsrLine'],
    units: ['unitsDef', 'munis', 'wsr'],
    sea: ['nm12', 'nm24'],
    broad: ['units', 'sea24', 'broad'],
    'default': ['units', 'sea12', 'def'],
    narrow: ['units', 'baptist', 'coast', 'narrow'],
    compare: ['narrow', 'def', 'broadWide', 'wsr']
};

function setLegend(keys) {
    var el = document.getElementById('legend');
    if (!el) return;
    el.innerHTML = (keys && keys.length) ? '<b>Legend</b>' + keys.map(function (k) {
        var e = LEGEND_ITEMS[k];
        return '<div class="row"><span class="sw" style="' + e[1] + '"></span><span>' + e[0] + '</span></div>';
    }).join('') : '';
}
Object.keys(CHAPTER_LEGENDS).forEach(function (id) {
    window['legend_' + id] = function () { setLegend(CHAPTER_LEGENDS[id]); };
});
window.legend_none = function () { setLegend([]); };

// Styles for the legend and the chapter panels (kept here so index.html stays as in the template).
(function addStyles() {
    var dark = (typeof WADDEN_DARK !== 'undefined' && WADDEN_DARK);
    var css = [
        // Michael 5: serif headings, clean sans-serif text, a size up (system fonts, nothing to download)
        ':root{--serif:"Iowan Old Style","Palatino Linotype",Palatino,Georgia,"Times New Roman",serif;',
        '--sans:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif}',
        'body{font-family:var(--sans)}',
        // Michael 3: a full-screen title page over a darkened map
        '#header{min-height:100vh;display:flex;flex-direction:column;justify-content:center;align-items:center;box-sizing:border-box;padding:8vh 6vw;position:relative;',
        'background:linear-gradient(180deg,rgba(10,32,45,.45),rgba(10,32,45,.78))' + (config.heroImage ? ',url(\'' + config.heroImage + '\') center/cover' : '') + ' !important;color:#fff !important;text-align:center}',
        '#header .wad-credit{position:absolute;right:14px;bottom:10px}',
        // Michael 4: full-screen photo pages between the parts
        // Michael 5: only the active chapter is visible, so the next title does not float over the map
        '.step{transition:opacity .45s ease}',
        '.step:not(.active):not(.wad-photo-step){opacity:0 !important}',
        '.step.active{opacity:1 !important}',
        '.step.wad-photo-step{opacity:1 !important;padding-bottom:0 !important}',
        '.step.wad-photo-step > div{background:none !important;padding:0 !important}',
        '.step.wad-photo-step p{margin:0}',
        // Michael 1: '.step' in front, so these rules beat the template's '.step div{padding:25px 50px}' (no sideways scroll)
        '.step .wad-photo{position:relative;height:100vh;width:100%;box-sizing:border-box;padding:0 !important;background-size:cover;background-position:center;display:flex;align-items:flex-end}',
        '.step .wad-photo-text{color:#fff;padding:0 6vw 12vh !important;max-width:820px;box-sizing:border-box;text-shadow:0 2px 14px rgba(0,0,0,.45)}',
        '.step .wad-credit{padding:0 !important}',
        'body{overflow-x:hidden}',
        // Frans 6: the story layer lets the mouse through to the map, except on the text boxes, photos, title and footer
        '#features{pointer-events:none}', '.step > div,#header,#footer{pointer-events:auto}',
        '.maplibregl-ctrl-top-right{top:10px;right:10px}',
        '.wad-photo-text h2{font-family:var(--serif);font-size:clamp(2.1rem,5vw,3.8rem);line-height:1.08;margin:.2em 0 .35em}',
        '.wad-photo-text p{font-size:clamp(1rem,1.6vw,1.3rem) !important;line-height:1.5 !important;opacity:.95}',
        '.wad-part{font-size:13px;letter-spacing:.14em;text-transform:uppercase;opacity:.85}',
        '.wad-credit{position:absolute;right:14px;bottom:10px;font-size:11px;color:rgba(255,255,255,.85);text-shadow:0 1px 4px rgba(0,0,0,.6);max-width:60vw;text-align:right;line-height:1.3}',
        '#header h1{font-family:var(--serif);font-weight:700;font-size:clamp(2.4rem,6vw,4.6rem);line-height:1.08;max-width:18ch;padding:0 0 .35em !important;letter-spacing:-.01em;text-shadow:0 2px 18px rgba(0,0,0,.35)}',
        '#header h2{font-family:var(--sans);font-weight:400;font-size:clamp(1.05rem,2vw,1.45rem);max-width:38ch;opacity:.92;padding:0 0 1.6em !important}',
        '#header p{font-size:14px;line-height:1.6;opacity:.8;white-space:pre-line;padding:0 !important}',
        '#header::after{content:"Scroll to begin  \\2193";margin-top:6vh;font-size:13px;letter-spacing:.12em;text-transform:uppercase;opacity:.75}',
        '.step h3{font-family:var(--serif);font-size:1.7rem !important;line-height:1.2;font-weight:700;margin:0 0 .45em !important}',
        // Michael 6: chapter label above the title, in an accent colour
        '.wad-label{display:block;font-size:12.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin:0 0 .35em;color:' + (dark ? '#8fd0e8' : '#1d6f8f') + '}',
        '.step div{font-size:16.5px !important;line-height:1.6 !important}',
        '#footer{font-size:12.5px;position:relative;z-index:7 !important}',  // Michael 9: the footer covers the legend
        '#legend{position:fixed;right:12px;bottom:34px;z-index:6;background:#fff;color:#333;border-radius:6px;padding:10px 12px;',
        'font:13px/1.35 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.25);max-width:270px;max-height:45vh;overflow:auto}',
        '#legend:empty{display:none}',
        '#legend .row{display:flex;align-items:center;gap:8px;margin-top:5px}',
        '#legend .sw{flex:0 0 26px;height:13px;border-radius:2px}',
        '.step .wad-stats{display:grid;grid-template-columns:repeat(3,1fr);border-top:2px solid #333;border-bottom:1px solid #ddd;margin-top:10px;padding:0}',
        '.step .wad-stats > div{padding:6px 8px 6px 0;line-height:1.2;font-size:12px;color:#666}',
        '.step .wad-stats b{display:block;font-size:19px;color:#222}',
        '.step table{border-collapse:collapse;width:100%;font-size:13px;margin:8px 0}',
        '.step th,.step td{text-align:left;padding:4px 6px 4px 0;border-bottom:1px solid #ddd;vertical-align:top}',
        '.wad-tag{display:inline-block;font-size:12px;letter-spacing:.05em;text-transform:uppercase;color:#777}',
        // Michael 3 and 4: on phones the legend sits at the bottom; text boxes get 16 px margins and a smaller table font
        '@media (max-width:750px){#legend{left:10px;right:10px;bottom:10px;top:auto;font-size:11px;max-width:none;max-height:28vh}#inset-map{display:none}',
        '.lefty,.righty,.centered{width:auto !important;margin:0 8px !important}',
        '.fully{width:100% !important;margin:0 !important}',
        '#features{position:relative;z-index:7}',  // on phones the text scrolls over the legend instead of under it
        '.step:not(.wad-photo-step) > div{padding:14px 16px !important}',
        '.step div{font-size:15.5px !important}',
        '.step table{font-size:11.5px;table-layout:fixed;word-wrap:break-word}.step th,.step td{padding:3px 4px 3px 0}',
        '.step .wad-stats b{font-size:16px}',
        '.step .wad-photo-text{padding:0 18px 12vh !important}}'
    ].concat(!dark ? [
        // Michael 12: light text boxes like the dark ones, with darker headings (not on the photo pages)
        '.step:not(.wad-photo-step) > div.light{background:rgba(255,255,255,.88) !important;color:#2b3640 !important;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);border:1px solid rgba(20,48,58,.08);border-radius:8px;box-shadow:0 6px 22px rgba(20,40,55,.16)}',
        '.step:not(.wad-photo-step) h3{color:#14232c}'
    ] : []).concat(dark ? [
        '.step > div.dark{background:rgba(16,24,32,.78) !important;color:#e8eef2 !important;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.08);border-radius:8px}',
        '.step .wad-stats{border-top-color:#cfd8de !important;border-bottom-color:rgba(255,255,255,.15) !important}',
        '.step .wad-stats > div{color:#a9b6bf !important}', '.step .wad-stats b{color:#fff !important}',
        '.step th,.step td{border-bottom-color:rgba(255,255,255,.15) !important}', '.wad-tag{color:#9fb0bb}',
        '#legend{background:rgba(16,24,32,.85) !important;color:#e8eef2 !important;border:1px solid rgba(255,255,255,.1)}',
        '#footer.dark{background:#10181f !important;color:#a9b6bf}', '.step [style*="0072B2"]{color:#56B4E9 !important}', 'a,a:visited{color:#7cc4ff !important}'
    ] : []).join('\n');
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
})();

// Michael 2: a calmer basemap. Hide small places, roads and POI names; keep and soften the bigger place names.
function calmBasemap(map) {
    var hide = /(village|hamlet|suburb|neighbourhood|quarter|poi|road|street|housenum|transit|aeroway|rail|ferry|waterway)/i;
    var layers = map.getStyle().layers || [];
    function paint(id, prop, val) { try { map.setPaintProperty(id, prop, val); } catch (e) {} }
    var mine = {}; (typeof ALL_LAYERS !== 'undefined' ? ALL_LAYERS : []).forEach(function (id) { mine[id] = true; });
    layers.forEach(function (l) {
        if (mine[l.id] || /^wad-/.test(l.id)) return;   // only recolour the basemap, never the project layers
        if (l.type === 'symbol') {
            if (hide.test(l.id)) { map.setLayoutProperty(l.id, 'visibility', 'none'); return; }
            paint(l.id, 'text-opacity', 0.6);
            return;
        }
        var id = l.id.toLowerCase(), isWater = /water|ocean|sea|lake|river/.test(id) && !/shadow|label/.test(id);
        if (WADDEN_DARK_MAP) {
            // Michael 13: recolour Dark Matter like a dark grey canvas: land #3b3c3c, water #1d2224, borders #55585a
            if (l.type === 'background') paint(l.id, 'background-color', '#3b3c3c');
            else if (l.type === 'fill' && isWater) paint(l.id, 'fill-color', '#1d2224');
            else if (l.type === 'line' && isWater) paint(l.id, 'line-color', '#1d2224');
            else if (l.type === 'fill' && /landcover|landuse|park|wood|forest|grass|green|wetland|sand|beach|residential|industrial|building|aeroway|pitch|cemetery|hospital|school/.test(id)) paint(l.id, 'fill-color', '#404141');
            else if (l.type === 'line' && /boundary|admin|border/.test(id)) paint(l.id, 'line-color', '#55585a');
            else if (l.type === 'line' && /road|street|highway|bridge|tunnel|rail|path/.test(id)) paint(l.id, 'line-color', '#4a4b4b');
        } else {
            // Michael 11: a soft blue-grey sea in the light version
            if (l.type === 'fill' && isWater) paint(l.id, 'fill-color', '#c9d9e3');
            else if (l.type === 'line' && isWater) paint(l.id, 'line-color', '#c9d9e3');
        }
    });
    addTidalFlats(map, layers);
}

// Michael 13 (and 11): the tidal flats, gullies and the Dollard from the basemap's own vector tiles, drawn right above the water.
// The CARTO styles have used two tile schemas (Protomaps: landuse/kind; OpenMapTiles: landcover/class); a filter for each is added,
// and the one whose source layer is not in the tiles simply draws nothing.
function addTidalFlats(map, layers) {
    var color = WADDEN_DARK_MAP ? '#4a5257' : '#dfe2dc';
    var lastWater = -1;
    layers.forEach(function (l, i) { if (l.type === 'fill' && /water|ocean|sea/.test(l.id.toLowerCase())) lastWater = i; });
    if (lastWater < 0) return;
    var before = layers[lastWater + 1] ? layers[lastWater + 1].id : undefined;
    var vec = {};
    layers.forEach(function (l) { if (l.source && l['source-layer']) (vec[l.source] = vec[l.source] || {})[l['source-layer']] = true; });
    Object.keys(vec).forEach(function (srcId, k) {
        var opts = [
            { sl: 'landuse', filter: ['in', ['get', 'kind'], ['literal', ['wetland', 'sand', 'beach', 'tidalflat', 'mud']]] },
            { sl: 'landcover', filter: ['any', ['in', ['get', 'class'], ['literal', ['wetland', 'sand']]], ['in', ['get', 'subclass'], ['literal', ['tidalflat', 'mud', 'beach']]]] },
            { sl: 'natural', filter: ['in', ['get', 'kind'], ['literal', ['wetland', 'sand', 'beach', 'tidalflat', 'mud']]] }
        ];
        opts.forEach(function (o, j) {
            if (!vec[srcId][o.sl] && !(o.sl === 'landuse' && /protomaps/i.test(srcId))) return;
            try {
                map.addLayer({ id: 'wad-tidalflats-' + k + '-' + j, type: 'fill', source: srcId, 'source-layer': o.sl, filter: o.filter,
                    paint: { 'fill-color': color, 'fill-opacity': WADDEN_DARK_MAP ? 1 : 0.9 } }, before);
            } catch (e) {}
        });
    });
}

// Keep the map content clear of the story panel: pad every chapter view on the side of the panel.
function viewPadding() {
    var w = window.innerWidth, h = window.innerHeight;
    if (w > 750) {
        // text box on the left (38% of the width), legend bottom right
        return { left: Math.round(w * 0.40) + 10, right: Math.min(300, Math.round(w * 0.2)), top: 40, bottom: 40 };
    }
    // Michael 2: on phones the text covers the top and the legend the bottom
    return { left: 12, right: 12, top: Math.round(h * 0.42), bottom: Math.round(h * 0.24) };
}
// Fit a chapter's extent into the free part of the screen (beside the text box and the legend).
// Computed directly, without MapLibre's padding option, which stays on the map and shifts later views.
function cameraFit(map, b) {
    var pad = viewPadding(), el = map.getContainer(), W = el.clientWidth, H = el.clientHeight;
    var a = maplibregl.MercatorCoordinate.fromLngLat(b[0]), c = maplibregl.MercatorCoordinate.fromLngLat(b[1]);
    var aw = Math.max(80, W - pad.left - pad.right), ah = Math.max(80, H - pad.top - pad.bottom);
    var zoom = Math.min(9, Math.log2(Math.min(aw / Math.abs(c.x - a.x), ah / Math.abs(c.y - a.y)) / 512));
    var ws = 512 * Math.pow(2, zoom);
    var cx = (a.x + c.x) / 2 + (W / 2 - (pad.left + aw / 2)) / ws, cy = (a.y + c.y) / 2 + (H / 2 - (pad.top + ah / 2)) / ws;
    return { center: new maplibregl.MercatorCoordinate(cx, cy).toLngLat(), zoom: zoom, bearing: 0, pitch: 0, padding: { top: 0, bottom: 0, left: 0, right: 0 } };
}
function padView(map) {
    var fly = map.flyTo.bind(map), jump = map.jumpTo.bind(map);
    // The template moves the map with map.flyTo / map.jumpTo(chapter.location); chapters with bounds are fitted to their full extent.
    map.flyTo = function (o, e) { return fly(o && o.bounds ? Object.assign(cameraFit(map, o.bounds), { duration: 1600, essential: true }) : o, e); };
    map.jumpTo = function (o, e) { return jump(o && o.bounds ? cameraFit(map, o.bounds) : o, e); };
}

function markPhotoPages() {
    (config.chapters || []).forEach(function (c) {
        var el = document.getElementById(c.id);
        if (c.photo && el) el.classList.add('wad-photo-step');
        var h = el && el.querySelector('h3');
        if (c.label && h && !el.querySelector('.wad-label')) {
            var lab = document.createElement('span'); lab.className = 'wad-label'; lab.textContent = c.label;
            if (c.labelColor) lab.style.color = (WADDEN_DARK_MAP && c.labelColor === '#0072B2') ? '#56B4E9' : c.labelColor;
            h.parentNode.insertBefore(lab, h);
        }
    });
    var h = document.getElementById('header');
    if (h && config.heroCredit && !h.querySelector('.wad-credit')) {
        var s = document.createElement('span'); s.className = 'wad-credit'; s.textContent = config.heroCredit; h.appendChild(s);
    }
}

document.addEventListener('DOMContentLoaded', markPhotoPages);

function addWaddenLayers(map) {
    markPhotoPages();
    padView(map);

    // Draw project layers under the basemap's place labels, so city names stay readable.
    var labels = (map.getStyle().layers || []).find(function (l) { return l.type === 'symbol'; });
    var before = labels ? labels.id : undefined;

    function src(id) { map.addSource(id, { type: 'geojson', data: './data/' + id + '.geojson' }); }
    ['wsr_height', 'nm12', 'nm24', 'coast10km', 'baptist_wadden', 'units_broader', 'units_default', 'units_narrow',
        'ses_broader', 'ses_default', 'ses_narrow'].forEach(src);

    // Ecological quality of the WSR (100 m, Web Mercator PNG placed by its four corners).
    // Frans 1: the trilateral ecotope map of the Wadden Sea (Baptist et al. 2019), as an image placed by its corners
    map.addSource('wadden_ecotopes', { type: 'image', url: WADDEN_DARK_MAP ? './data/wadden_ecotopes_dark.png' : './data/wadden_ecotopes.png',
        coordinates: [[4.697821, 55.623047], [9.476659, 55.623047], [9.476659, 52.876782], [4.697821, 52.876782]] });
    map.addLayer({ id: 'ecotopes', type: 'raster', source: 'wadden_ecotopes',
        paint: { 'raster-opacity': 0, 'raster-resampling': 'linear', 'raster-fade-duration': 0 } }, before);

    // Michael 15: a separate dark-theme image in which intact areas are the brightest
    map.addSource('eq_quality', { type: 'image', url: WADDEN_DARK_MAP ? './data/eq_quality_dark.png' : './data/eq_quality.png', coordinates: [[4.275103, 55.664135], [9.90215, 55.664135], [9.90215, 52.686091], [4.275103, 52.686091]] });
    map.addLayer({ id: 'eq-raster', type: 'raster', source: 'eq_quality',
        paint: { 'raster-opacity': 0, 'raster-resampling': 'nearest', 'raster-fade-duration': 0 } }, before);

    function fill(id, source, color) {
        map.addLayer({ id: id, type: 'fill', source: source, paint: { 'fill-color': color, 'fill-opacity': 0 } }, before);
    }
    function line(id, source, color, width, dash, round) {
        var paint = { 'line-color': color, 'line-width': width, 'line-opacity': 0 };
        if (dash) paint['line-dasharray'] = dash;
        var layer = { id: id, type: 'line', source: source, paint: paint };
        if (round) layer.layout = { 'line-cap': 'round', 'line-join': 'round' };
        map.addLayer(layer, before);
    }

    fill('nm24-fill', 'nm24', C.z24);
    fill('nm12-fill', 'nm12', C.z12);
    fill('baptist-fill', 'baptist_wadden', C.baptist);
    fill('wsr-fill', 'wsr_height', C.wsr);
    fill('units-broader-fill', 'units_broader', C.units);
    fill('units-default-fill', 'units_default', C.units);
    fill('units-narrow-fill', 'units_narrow', C.units);
    fill('coast10-fill', 'coast10km', C.coast);
    line('units-narrow-line', 'units_narrow', C.unitsEdge, 0.5);
    line('units-default-line', 'units_default', C.unitsEdge, 1.4);
    line('units-broader-line', 'units_broader', C.unitsEdge, 1);
    line('nm24-line', 'nm24', C.z24, 1.2, [1, 2]);
    line('nm12-line', 'nm12', C.z12, 1.2, [4, 2]);
    line('baptist-line', 'baptist_wadden', WADDEN_DARK_MAP ? '#7fd0c4' : C.baptist, 1.2);
    line('coast10-line', 'coast10km', C.coast, 1, [3, 2]);
    line('wsr-line', 'wsr_height', C.wsr, 1);
    line('ses-broader-wide', 'ses_broader', C.broad, 6, [2.5, 1.4]);  // Michael 8: wider underneath default in the comparison
    line('ses-broader', 'ses_broader', C.broad, 3, [3, 1.6]);
    line('ses-default', 'ses_default', C.def, 3);
    line('ses-narrow', 'ses_narrow', C.narrow, 3.4, [0.1, 1.8], true);

    calmBasemap(map);

    // Frans 6: the map can be moved; +/- buttons for zooming (scrolling still moves the story)
    try { map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right'); } catch (e) {}
}
