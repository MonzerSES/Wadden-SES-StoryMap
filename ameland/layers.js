// Dredging Holwert – Ameland: map layers, legend and styles (draft). Shares its look with the Wadden Sea SES StoryMap.
var WADDEN_DARK_MAP = false;
var C = { ferry: '#D55E00' };
function lineSwatch(color, dash, width) { return 'height:0;border-radius:0;border-top:' + (width || 3) + 'px ' + (dash || 'solid') + ' ' + color; }
var ECO = ['#5f8f4e', '#eadcae', '#c8ad80', '#e2cd9c', '#8fb0c6', '#5b88a8', '#7d7d7d'];
var LEGEND_ITEMS = {
    eco: ['Wadden Sea ecotopes (Baptist et al. 2019)', 'background:linear-gradient(90deg,#c8ad80 0 33%,#8fb0c6 33% 66%,#5b88a8 66%)'],
    flats: ['Tidal flats, calm / dynamic', 'background:linear-gradient(90deg,#c8ad80 50%,#e2cd9c 50%)'],
    channels: ['Shallow water / gullies and channels', 'background:linear-gradient(90deg,#8fb0c6 50%,#5b88a8 50%)'],
    marsh: ['Salt marsh', 'background:#5f8f4e'],
    ferry: ['Ferry route (OpenStreetMap)', lineSwatch(C.ferry, 'solid', 3)]
};
var CHAPTER_LEGENDS = { ferry: ['flats', 'channels', 'marsh', 'ferry'], fairway: ['flats', 'channels', 'ferry'], dredging: ['flats', 'channels', 'ferry'], alternatives: ['flats', 'channels', 'ferry'] };
var MARKERS = {};   // chapter id -> [[lng, lat, label], ...]
MARKERS.sylt = [[8.56, 54.876, 'Hindenburgdamm']];
MARKERS.hindenburg = [[8.56, 54.876, 'Hindenburgdamm (1927)']];
var activeMarkers = [];
function setLegend(keys) {
    var el = document.getElementById('legend'); if (!el) return;
    el.innerHTML = (keys && keys.length) ? '<b>Legend</b>' + keys.map(function (k) {
        var e = LEGEND_ITEMS[k]; return '<div class="row"><span class="sw" style="' + e[1] + '"></span><span>' + e[0] + '</span></div>'; }).join('') : '';
}
(config.chapters || []).forEach(function (c) {
    window['chapter_' + c.id.replace(/-/g, '_')] = function () {
        setLegend(CHAPTER_LEGENDS[c.id] || []);
        activeMarkers.forEach(function (m) { m.remove(); }); activeMarkers = [];
        (MARKERS[c.id] || []).forEach(function (m) {
            var el = document.createElement('div'); el.className = 'wad-marker'; el.textContent = m[2];
            if (window.map) activeMarkers.push(new maplibregl.Marker({ element: el, anchor: 'left' }).setLngLat([m[0], m[1]]).addTo(window.map));
        });
    };
});
(function addStyles() {
    var dark = (typeof WADDEN_DARK !== 'undefined' && WADDEN_DARK);
    var css = [
        '.step .ph{border:2px dashed #b9c4cc;border-radius:8px;padding:10px 12px !important;margin:10px 0;font-size:13.5px !important;line-height:1.45 !important;color:#5a6a74;background:rgba(240,244,247,.7)}',
        '.ph b{display:block;font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;color:#8a5a00;margin-bottom:2px}',
        '.step .wad-note{padding:0 !important;font-size:13px !important;line-height:1.45 !important;color:#6b7780;margin-top:8px}',
        '.step ul{margin:.6em 0 0;padding-left:1.2em}.step li{margin:.35em 0}',
        '.wad-marker{font:600 13px/1.2 -apple-system,Segoe UI,Roboto,sans-serif;color:#14232c;background:rgba(255,255,255,.9);border-left:3px solid #D55E00;padding:4px 8px;border-radius:3px;box-shadow:0 1px 6px rgba(0,0,0,.2);white-space:nowrap}',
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

// A calmer basemap: soft blue-grey sea, small labels hidden (villages kept: Holwerd, Nes), text softened.
function calmBasemap(map) {
    var hide = /(hamlet|suburb|neighbourhood|quarter|poi|housenum|transit|aeroway)/i;
    var layers = map.getStyle().layers || [], mine = {}; ALL_LAYERS.forEach(function (id) { mine[id] = true; });
    function paint(id, prop, val) { try { map.setPaintProperty(id, prop, val); } catch (e) {} }
    layers.forEach(function (l) {
        if (mine[l.id] || /^wad-/.test(l.id)) return;
        if (l.type === 'symbol') { if (hide.test(l.id)) map.setLayoutProperty(l.id, 'visibility', 'none'); else paint(l.id, 'text-opacity', 0.75); return; }
        var id = l.id.toLowerCase(), isWater = /water|ocean|sea|lake|river/.test(id) && !/shadow|label/.test(id);
        if (l.type === 'fill' && isWater) paint(l.id, 'fill-color', '#c9d9e3');
        else if (l.type === 'line' && isWater) paint(l.id, 'line-color', '#c9d9e3');
    });
    addTidalFlats(map, layers);
}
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
    var zoom = Math.min(12, Math.log2(Math.min(aw / Math.abs(c.x - a.x), ah / Math.abs(c.y - a.y)) / 512));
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


function markLabels() {
    (config.chapters || []).forEach(function (c) {
        var el = document.getElementById(c.id), h = el && el.querySelector('h3');
        if (c.label && h && !el.querySelector('.wad-label')) {
            var lab = document.createElement('span'); lab.className = 'wad-label'; lab.textContent = c.label; h.parentNode.insertBefore(lab, h);
        }
    });
}
document.addEventListener('DOMContentLoaded', markLabels);

function addWaddenLayers(map) {
    window.map = map;
    markLabels();
    padView(map);
    var labels = (map.getStyle().layers || []).find(function (l) { return l.type === 'symbol'; });
    var before = labels ? labels.id : undefined;
    // Wadden Sea ecotopes (Baptist et al. 2019), the same image as in the SES StoryMap
    map.addSource('wadden_ecotopes', { type: 'image', url: '../data/wadden_ecotopes.png',
        coordinates: [[4.697821, 55.623047], [9.476659, 55.623047], [9.476659, 52.876782], [4.697821, 52.876782]] });
    map.addLayer({ id: 'ecotopes', type: 'raster', source: 'wadden_ecotopes', paint: { 'raster-opacity': 0, 'raster-resampling': 'linear', 'raster-fade-duration': 0 } }, before);
    // Ferry route from the basemap's own OpenStreetMap tiles (Protomaps: roads/kind = ferry; OpenMapTiles: transportation/class = ferry)
    var src = Object.keys(map.getStyle().sources).find(function (k) { return map.getStyle().sources[k].type === 'vector'; });
    if (src) {
        [['roads', ['in', ['get', 'kind'], ['literal', ['ferry', 'ferry_route']]]], ['transportation', ['==', ['get', 'class'], 'ferry']]].forEach(function (o, k) {
            try {
                map.addLayer({ id: k ? 'ferry-casing-omt' : 'ferry-casing', type: 'line', source: src, 'source-layer': o[0], filter: o[1],
                    layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#ffffff', 'line-width': 6, 'line-opacity': 0 } }, before);
                map.addLayer({ id: k ? 'ferry-route-omt' : 'ferry-route', type: 'line', source: src, 'source-layer': o[0], filter: o[1],
                    layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': C.ferry, 'line-width': 3, 'line-opacity': 0 } }, before);
            } catch (e) {}
        });
    }
    calmBasemap(map);
    // chapters only switch layers that exist (the ferry layers need the basemap's vector tiles)
    config.chapters.forEach(function (c) { c.onChapterEnter = (c.onChapterEnter || []).filter(function (l) { return map.getLayer(l.layer); }); });
    try { map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right'); } catch (e) {}
    var first = config.chapters[0]; if (window['chapter_' + first.id]) window['chapter_' + first.id]();
}
