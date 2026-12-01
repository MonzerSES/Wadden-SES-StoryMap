// Wadden SES Portal – project layers for the MapLibre storytelling template.
// index.html calls addWaddenLayers(map) once the basemap has loaded.
// Every layer starts at opacity 0; the chapters in config.js fade them in and out.

var WADDEN_DARK_MAP = (typeof WADDEN_THEME !== 'undefined' && WADDEN_THEME === 'dark');
var WADDEN_COLORS = {
    units: '#fce4ac', unitsEdge: '#bea064',
    wsr: '#4f86b0', z12: '#3d6f8e', z24: '#6f93aa',
    baptist: '#2f8f83', coast: '#b5651d',
    broad: '#CC79A7', def: WADDEN_DARK_MAP ? '#56B4E9' : '#0072B2', narrow: '#D55E00'
};

// Legend entries: [label, swatch style]
var C = WADDEN_COLORS;
function fillSwatch(color, alpha, edge) { return 'background:' + rgba(color, alpha) + (edge ? ';box-shadow:inset 0 0 0 1.5px ' + edge : ''); }
function lineSwatch(color, dash, width) { return 'height:0;border-radius:0;border-top:' + (width || 3) + 'px ' + (dash || 'solid') + ' ' + color; }
function rgba(hex, a) { var n = parseInt(hex.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')'; }

var LEGEND_ITEMS = {
    wsr: ['WSR by height (−10 m to +5 m)', fillSwatch(C.wsr, .35, C.wsr)],
    wsrLine: ['WSR by height (outline)', lineSwatch(C.wsr, 'solid', 2)],
    eq: ['Ecological quality: 0 (degraded) → 1 (intact)', 'background:linear-gradient(90deg,#f7fcf5,#c7e9c0,#a1d99b,#74c476,#41ab5d,#238b45,#00441b);box-shadow:inset 0 0 0 1px #bbb;flex-basis:60px'],
    unitsDef: ['Default units (NUTS 3 / LAU)', fillSwatch(C.units, .9, C.unitsEdge)],
    munis: ['Municipalities (LAU)', lineSwatch(C.unitsEdge, 'solid', 1)],
    nm12: ['12 nautical miles', lineSwatch(C.z12, 'dashed', 2)],
    nm24: ['24 nautical miles', lineSwatch(C.z24, 'dotted', 2.5)],
    units: ['SES land units', fillSwatch(C.units, .9, C.unitsEdge)],
    sea24: ['Sea: up to 24 NM', fillSwatch(C.z24, .3)],
    sea12: ['Sea: up to 12 NM', fillSwatch(C.z12, .28)],
    baptist: ['Sea: Wadden Sea (Baptist et al. 2019)', fillSwatch(C.baptist, .35, C.baptist)],
    coast: ['10 km from the coastline', fillSwatch(C.coast, .18, C.coast)],
    broad: ['Broad SES (dashed)', lineSwatch(C.broad, 'dashed', 4)],
    def: ['Default SES (solid)', lineSwatch(C.def, 'solid', 4)],
    narrow: ['Narrow SES (dotted)', lineSwatch(C.narrow, 'dotted', 4)]
};

// Which legend each chapter shows (chapter id -> legend keys).
// config.js names these as callbacks: callback: 'legend_<chapter id>'
var CHAPTER_LEGENDS = {
    why: ['wsr'],
    height: ['wsr'],
    quality: ['eq', 'wsrLine'],
    units: ['unitsDef', 'munis', 'wsr'],
    sea: ['nm12', 'nm24'],
    broad: ['units', 'sea24', 'broad'],
    'default': ['units', 'sea12', 'def'],
    narrow: ['units', 'baptist', 'coast', 'narrow'],
    compare: ['broad', 'def', 'narrow', 'wsr']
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
        '.step.wad-photo-step{opacity:1 !important;padding-bottom:0 !important}',
        '.step.wad-photo-step > div{background:none !important;padding:0 !important}',
        '.step.wad-photo-step p{margin:0}',
        '.wad-photo{position:relative;height:100vh;width:100%;background-size:cover;background-position:center;display:flex;align-items:flex-end}',
        '.wad-photo-text{color:#fff;padding:0 6vw 12vh;max-width:820px;text-shadow:0 2px 14px rgba(0,0,0,.45)}',
        '.wad-photo-text h2{font-family:var(--serif);font-size:clamp(2.1rem,5vw,3.8rem);line-height:1.08;margin:.2em 0 .35em}',
        '.wad-photo-text p{font-size:clamp(1rem,1.6vw,1.3rem) !important;line-height:1.5 !important;opacity:.95}',
        '.wad-part{font-size:13px;letter-spacing:.14em;text-transform:uppercase;opacity:.85}',
        '.wad-credit{position:absolute;right:14px;bottom:10px;font-size:11px;color:rgba(255,255,255,.85);text-shadow:0 1px 4px rgba(0,0,0,.6);max-width:60vw;text-align:right;line-height:1.3}',
        '#header h1{font-family:var(--serif);font-weight:700;font-size:clamp(2.4rem,6vw,4.6rem);line-height:1.08;max-width:18ch;padding:0 0 .35em !important;letter-spacing:-.01em;text-shadow:0 2px 18px rgba(0,0,0,.35)}',
        '#header h2{font-family:var(--sans);font-weight:400;font-size:clamp(1.05rem,2vw,1.45rem);max-width:38ch;opacity:.92;padding:0 0 1.6em !important}',
        '#header p{font-size:14px;line-height:1.6;opacity:.8;white-space:pre-line;padding:0 !important}',
        '#header::after{content:"Scroll to begin  \\2193";margin-top:6vh;font-size:13px;letter-spacing:.12em;text-transform:uppercase;opacity:.75}',
        '.step h3{font-family:var(--serif);font-size:1.7rem !important;line-height:1.2;font-weight:700;margin:0 0 .45em !important}',
        '.step div{font-size:16.5px !important;line-height:1.6 !important}',
        '#footer{font-size:12.5px}',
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
        '@media (max-width:750px){#legend{left:10px;right:auto;top:10px;bottom:auto;font-size:11px;max-width:60vw}#inset-map{display:none}}'
    ].concat(dark ? [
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
    (map.getStyle().layers || []).forEach(function (l) {
        if (l.type !== 'symbol') return;
        if (hide.test(l.id)) { map.setLayoutProperty(l.id, 'visibility', 'none'); return; }
        try { map.setPaintProperty(l.id, 'text-opacity', 0.6); } catch (e) {}
    });
}

// Keep the map content clear of the story panel: pad every chapter view on the side of the panel.
function padView(map) {
    var fly = map.flyTo.bind(map);
    function adjust(o) {
        var wide = window.innerWidth > 750;
        return Object.assign({}, o, {
            padding: wide ? { left: Math.round(window.innerWidth * 0.40), right: 30, top: 30, bottom: 30 }
                          : { left: 0, right: 0, top: 30, bottom: Math.round(window.innerHeight * 0.40) },
            zoom: (o.zoom || 6) - (wide ? 0 : 1.2)
        });
    }
    // The template moves the map with map.flyTo(chapter.location); only that call is padded.
    map.flyTo = function (o, e) { return fly(adjust(o), e); };
}

function markPhotoPages() {
    (config.chapters || []).forEach(function (c) {
        var el = document.getElementById(c.id);
        if (c.photo && el) el.classList.add('wad-photo-step');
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
    map.addSource('eq_quality', { type: 'image', url: './data/eq_quality.png', coordinates: [[4.275103, 55.664135], [9.90215, 55.664135], [9.90215, 52.686091], [4.275103, 52.686091]] });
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
    line('baptist-line', 'baptist_wadden', C.baptist, 1);
    line('coast10-line', 'coast10km', C.coast, 1, [3, 2]);
    line('wsr-line', 'wsr_height', C.wsr, 1);
    line('ses-broader', 'ses_broader', C.broad, 3, [3, 1.6]);
    line('ses-default', 'ses_default', C.def, 3);
    line('ses-narrow', 'ses_narrow', C.narrow, 3.4, [0.1, 1.8], true);

    calmBasemap(map);
}
