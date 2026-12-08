var WADDEN_DARK = (typeof WADDEN_THEME !== 'undefined' && WADDEN_THEME === 'dark');
// Where does the Wadden Sea Region end? – Wadden Sea SES Portal
// Story configuration for the MapLibre storytelling template (opengeos/maplibre-gl-storymaps).
// Layers are defined in layers.js; each chapter lists the layers it shows (layers: [[id, opacity], ...]).

// Every project layer from layers.js. Each chapter sets all of them on entry (its own layers on, the rest off),
// so a layer shared by two chapters in a row never blinks out when the previous chapter exits.
var ALL_LAYERS = ['eq-raster', 'ecotopes', 'ses-broader-wide', 'nm24-fill', 'nm12-fill', 'baptist-fill', 'wsr-fill', 'units-broader-fill', 'units-default-fill', 'units-narrow-fill',
    'coast10-fill', 'units-narrow-line', 'units-default-line', 'units-broader-line', 'nm24-line', 'nm12-line', 'baptist-line',
    'coast10-line', 'wsr-line', 'ses-broader', 'ses-default', 'ses-narrow'];
// Photos from Wikimedia Commons, kept in the repository as compressed copies (1920 px) in data/photos (Michael 10).
// Each photo links to its own file page and licence version (credits on each page and in the footer).
var LICENCES = { '3.0': 'https://creativecommons.org/licenses/by-sa/3.0/', '4.0': 'https://creativecommons.org/licenses/by-sa/4.0/' };
var PHOTOS = {
    hero: { src: './data/photos/neuwerk.jpg', file: '13-09-29-nordfriesisches-wattenmeer-RalfR-15.jpg', lic: '3.0',
        credit: 'Neuwerk in the German Wadden Sea. Photo: Ralf Roletschek, CC BY-SA 3.0, Wikimedia Commons' },
    landscape: { src: './data/photos/noarderleech.jpg', file: 'Uniek_door_eb_en_vloed_steeds_wisselend_kweldergebied._Locatie,_Noarderleech_Provincie_Friesland_26.jpg', lic: '4.0',
        credit: 'Salt marsh at Noarderleech, Fryslân. Photo: Dominicus Johannes Bergsma, CC BY-SA 4.0, Wikimedia Commons' },
    lines: { src: './data/photos/dornumersiel.jpg', file: 'Dornumersiel_aerial-2.jpg', lic: '3.0',
        credit: 'Dornumersiel, East Frisia: dike, harbour and polders. Photo: El Grafo, retouched by Saibo, CC BY-SA 3.0, Wikimedia Commons' },
    people: { src: './data/photos/harlingen.jpg', file: 'Harlingen._Zicht_op_de_Noorderhaven._12-07-2021._(actm.)_01.jpg', lic: '4.0',
        credit: 'The Noorderhaven in Harlingen. Photo: Agnes Monkelbaan, CC BY-SA 4.0, Wikimedia Commons' }
};
// A full-screen photo page between the parts (Michael 4): a big title over a photo, no map layers.
function photoPage(o) {
    var p = PHOTOS[o.photo];
    return {
        id: o.id, alignment: 'full', hidden: false, title: '', image: '', photo: true,
        description: '<div class="wad-photo" style="background-image:linear-gradient(180deg,rgba(0,0,0,.05) 35%,rgba(0,0,0,.62)),url(\'' + p.src + '\')">' +
            '<div class="wad-photo-text"><span class="wad-part">' + o.part + '</span><h2>' + o.title + '</h2><p>' + o.lead + '</p></div>' +
            '<span class="wad-credit">' + p.credit + '</span></div>',
        location: o.location, mapAnimation: 'jumpTo', rotateAnimation: false, callback: 'legend_none',
        onChapterEnter: ALL_LAYERS.map(function (id) { return { layer: id, opacity: 0, duration: 400 }; }), onChapterExit: []
    };
}
// Michael 6: the chapter label ("1 · The question", "Definition 1 of 3") goes above the title, in an accent colour.
// The label is taken from the start of the chapter text; layers.js puts it in front of the title.
// Michael 14: land units dimmer in the dark version.
function chapter(o) {
    var on = {}; o.layers.forEach(function (l) {
        var op = l[1];
        if (WADDEN_DARK && /^units-.*-fill$/.test(l[0])) op = Math.min(op, 0.55);
        on[l[0]] = op;
    });
    var m = o.html.match(/^<span class="wad-tag"(?: style="color:(#[0-9A-Fa-f]{6})")?>(.*?)<\/span><br>/);
    return {
        id: o.id, alignment: 'left', hidden: false, title: o.title, image: '', description: m ? o.html.slice(m[0].length) : o.html,
        label: m ? m[2] : '', labelColor: m ? (m[1] || '') : '',
        location: o.location, mapAnimation: 'flyTo', rotateAnimation: false,
        callback: 'legend_' + o.legend,
        onChapterEnter: ALL_LAYERS.map(function (id) { return { layer: id, opacity: on[id] || 0, duration: 800 }; }),
        onChapterExit: []
    };
}
var OVERVIEW = { center: [7.1, 53.95], zoom: 6.2, pitch: 0, bearing: 0 };

var config = {
    style: WADDEN_DARK ? 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json'
                       : 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json',
    showMarkers: false,
    markerColor: '#0072B2',
    inset: false,   // set to true for a small overview map (top-right); it covers part of the title
    insetStyle: 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json',
    insetPosition: 'top-right',
    insetZoom: 3,
    insetOptions: { markerColor: '#D55E00' },
    theme: WADDEN_DARK ? 'dark' : 'light',
    heroImage: PHOTOS.hero.src,
    heroCredit: PHOTOS.hero.credit,
    use3dTerrain: false,
    auto: false,
    title: 'Where does the Wadden Sea Region end?',
    subtitle: 'Three ways to draw the boundary of the Wadden Sea as a social-ecological system',
    byline: 'Monzer H. Sarker and Frans J. Sijtsma\nFaculty of Spatial Sciences, University of Groningen, The Netherlands\nWadden Sea SES Portal · November 2026 · Draft',
    footer: 'Sources: administrative units from GISCO / Eurostat (LAU 2024, NUTS) and Statistics Netherlands (CBS); coastal municipalities after the ' +
        '<a href="https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Territorial_typologies_manual_-_coastal_areas" target="_blank">Eurostat coastal typology</a>; ' +
        'maritime zones from Marine Regions; Wadden Sea area and ecotopes from the trilateral ecotope map of Baptist et al. (2019), Mendeley Data; WSR by height from the project data; ecological quality from GLOBIO (MSA, land), the Water Framework Directive (WISE, EEA; coastal and transitional water) and OSPAR (sea). Areas measured in ETRS89 / UTM zone 32N.<br>' +
        'Photos from Wikimedia Commons: ' + [PHOTOS.hero, PHOTOS.landscape, PHOTOS.lines, PHOTOS.people].map(function (p) {
            var c = p.credit.replace(', Wikimedia Commons', '').replace(', CC BY-SA ' + p.lic, '');
            return '<a href="https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(p.file) + '" target="_blank">' + c + '</a>, ' +
                '<a href="' + LICENCES[p.lic] + '" target="_blank">CC BY-SA ' + p.lic + '</a>'; }).join('; ') + '.<br>' +
        'Basemap © OpenStreetMap contributors © CARTO. Built with the <a href="https://github.com/opengeos/maplibre-gl-storymaps" target="_blank">MapLibre storytelling template</a>.',
    chapters: [
        chapter({
            id: 'why', legend: 'why', location: { center: [7.1, 54.15], zoom: 6.4, pitch: 0, bearing: 0 },
            layers: [['ecotopes', 0.95], ['baptist-line', 0.9]],
            title: 'A sea shaped by people',
            html: '<span class="wad-tag">1 · The question</span><br>' +
                'The Wadden Sea is more than tidal flats and salt marshes. Farmers, fishers, ports, tourism and nature management on the islands and the mainland all depend on it and change it. Together they form a social-ecological system (SES): nature and people that shape each other.<br><br>' +
                'The map shows the Wadden Sea itself: the tidal flats, gullies, salt marshes and shallow waters from Den Helder to Esbjerg, as mapped in the trilateral ecotope map of Baptist et al. (2019). <b>Any SES definition of the Wadden Sea Region will include the Wadden Sea.</b> The question is how far the region reaches beyond it, on land and at sea.<br><br>' +
                'To study that system, we need a line on the map. Nature does not stop at a municipal border, but statistics on people, jobs and land use are collected for administrative areas. The SES portal therefore uses three definitions, from narrow to broad, each built from official administrative units.'
        }),
        photoPage({ id: 'part-landscape', photo: 'landscape', part: 'Part 1', title: 'A landscape made by the sea',
            lead: 'Tidal flats, salt marshes and low polders: where the sea has shaped the land for thousands of years.',
            location: { center: [7.2, 53.95], zoom: 6.5, pitch: 0, bearing: 0 } }),
        chapter({
            id: 'height', legend: 'height', location: { center: [7.2, 53.95], zoom: 6.5, pitch: 0, bearing: 0 },
            layers: [['wsr-fill', 0.4], ['wsr-line', 1]],
            title: 'The Wadden Sea Region by height',
            html: '<span class="wad-tag">2 · The reference</span><br>' +
                'Our starting point is the Wadden Sea Region defined by height: all land and sea between 10 metres below and 5 metres above sea level along the coast. It covers <b>36,753 km²</b>, with the tidal flats, the islands, the salt marshes, the low-lying coastal polders and the shallow sea in front of the islands.<br><br>' +
                'This is the <b>physical-geographical core</b> around the current Wadden Sea: on land it takes in the low-lying areas where the sea or the coast used to be, shaped by the sea over a long history. The line follows the landscape, not administration. It is the reference that the three SES definitions are compared with.'
        }),
        chapter({
            id: 'quality', legend: 'quality', location: { center: [7.2, 53.95], zoom: 6.5, pitch: 0, bearing: 0 },
            layers: [['eq-raster', 0.95], ['wsr-line', 1]],
            title: 'Ecological quality of the region',
            html: '<span class="wad-tag">2 · The reference</span><br>' +
                'Inside the Wadden Sea Region we mapped <b>ecological quality</b> for every 100 m cell, from 0 (degraded) to 1 (intact, as nature without human pressure). There is no single source for land, water and sea, so each domain uses its own:' +
                '<table><tr><th>Domain</th><th>Source</th><th>Mean</th></tr>' +
                '<tr><td>Land</td><td>GLOBIO mean species abundance (MSA)</td><td>0.27</td></tr>' +
                '<tr><td>Water</td><td>WFD ecological status of each water body</td><td>0.31</td></tr>' +
                '<tr><td>Sea</td><td>WFD status inside the coastal water bodies; OSPAR seabed condition further out</td><td>0.44</td></tr></table>' +
                'Quality is low on the farmland of the mainland and in the Wadden Sea and coastal waters, where the Water Framework Directive rates the water bodies moderate to bad. It is higher on the islands, in the salt marshes and dunes and further out at sea.'
        }),
        photoPage({ id: 'part-lines', photo: 'lines', part: 'Part 2', title: 'Lines on land and at sea',
            lead: 'Dikes, harbours and municipal borders: the building blocks people use to draw the Wadden Sea Region on a map.',
            location: { center: [6.4, 53.25], zoom: 7.8, pitch: 0, bearing: 0 } }),
        chapter({
            id: 'units', legend: 'units', location: { center: [6.4, 53.25], zoom: 7.8, pitch: 0, bearing: 0 },
            layers: [['units-default-fill', 0.55], ['units-default-line', 1], ['units-narrow-line', 0.8], ['wsr-line', 0.6]],
            title: 'Administrative units on land',
            html: '<span class="wad-tag">3 · Building blocks</span><br>' +
                'To link the boundary to statistics, the land part is built from the units of the European statistical system (Eurostat). Each country uses its own names:' +
                '<table><tr><th>Level</th><th>Netherlands</th><th>Germany</th><th>Denmark</th></tr>' +
                '<tr><td>LAU</td><td>Municipalities (Gemeenten)</td><td>Municipalities (Gemeinden)</td><td>Municipalities (Kommuner)</td></tr>' +
                '<tr><td>NUTS 3</td><td>COROP regions</td><td>Kreise</td><td>Landsdele</td></tr>' +
                '<tr><td>NUTS 2</td><td>Provinces</td><td>Regierungsbezirke</td><td>Regioner</td></tr></table>' +
                'The map shows the larger units of the default definition (thick lines) and, inside them, the coastal municipalities of the narrow definition (thin lines). In all three definitions, Denmark is represented by the same four municipalities: Tønder, Esbjerg, Fanø and Varde.'
        }),
        chapter({
            id: 'sea', legend: 'sea', location: { center: [7.0, 54.1], zoom: 6.3, pitch: 0, bearing: 0 },
            layers: [['nm24-fill', 0.18], ['nm12-fill', 0.2], ['nm24-line', 1], ['nm12-line', 1]],
            title: 'Maritime zones at sea',
            html: '<span class="wad-tag">4 · Building blocks</span><br>' +
                'At sea there are no municipalities, so the definitions use maritime zones from Marine Regions instead: the territorial sea up to <b>12 nautical miles</b> (22 km) and the contiguous zone up to <b>24 nautical miles</b> (44 km). Both are measured from the baseline, which in the Wadden Sea runs largely along the outer side of the islands.<br><br>' +
                'The narrow definition uses a third, ecological line at sea: the Wadden Sea itself, shown at the start of the story.'
        }),
        photoPage({ id: 'part-people', photo: 'people', part: 'Part 3', title: 'Three ways to draw the line',
            lead: 'From the coastal communities to the wider region: three definitions of the Wadden Sea Region as a social-ecological system.',
            location: { center: [7.1, 53.85], zoom: 6.1, pitch: 0, bearing: 0 } }),
        chapter({
            id: 'why3', legend: 'compare', location: { center: [7.1, 53.85], zoom: 6.1, pitch: 0, bearing: 0 },
            layers: [['ses-broader-wide', 1], ['ses-default', 1], ['ses-narrow', 1], ['wsr-fill', 0.15]],
            title: 'Why three definitions?',
            html: '<span class="wad-tag">5 · The rationale</span><br>' +
                'There is no single correct boundary of the Wadden Sea Region. Each question about the region needs its own scale, so the portal offers three definitions, from narrow to broad:' +
                '<table><tr><th>Definition</th><th>Most relevant for</th></tr>' +
                '<tr><td style="color:#D55E00"><b>Narrow</b></td><td>Social-cultural identity and the direct influence of the sea</td></tr>' +
                '<tr><td style="color:#0072B2"><b>Default</b></td><td>The regional economy and regional governance</td></tr>' +
                '<tr><td style="color:#CC79A7"><b>Broad</b></td><td>Decision making on sea-level rise and climate change, and exploring their impacts and governance</td></tr></table>' +
                'The next three chapters show each definition in turn.'
        }),
        chapter({
            id: 'narrow', legend: 'narrow', location: { center: [7.55, 53.6], zoom: 8.2, pitch: 0, bearing: 0 },
            layers: [['units-narrow-fill', 0.85], ['units-narrow-line', 0.9], ['baptist-fill', 0.35], ['baptist-line', 0.9], ['coast10-fill', 0.18], ['coast10-line', 0.8], ['ses-narrow', 1]],
            title: 'Narrow: the coastal communities',
            html: '<span class="wad-tag" style="color:#D55E00">Definition 1 of 3</span><br>' +
                '<b>Land:</b> only coastal municipalities, following the Eurostat coastal typology: a municipality is coastal if it borders the coastline or has at least half of its area within 10 km of it. That gives 15 Dutch, 310 German and 4 Danish municipalities; German municipalities are much smaller than Dutch ones. <b>Sea:</b> the Wadden Sea itself, as mapped by Baptist et al. (2019).<br><br>' +
                'The narrow definition covers the communities in direct contact with the Wadden Sea: it stands for social-cultural identity and the direct influence of the sea.' +
                '<div class="wad-stats"><div><b>23,614</b>km² in total</div><div><b>15,712</b>km² land</div><div><b>7,902</b>km² sea</div></div>'
        }),
        chapter({
            id: 'default', legend: 'default', location: { center: [7.1, 53.95], zoom: 6.3, pitch: 0, bearing: 0 },
            layers: [['units-default-fill', 0.85], ['units-default-line', 1], ['nm12-fill', 0.28], ['ses-default', 1]],
            title: 'Default: one statistical level',
            html: '<span class="wad-tag" style="color:#0072B2">Definition 2 of 3</span><br>' +
                '<b>Land:</b> 6 Dutch COROP regions (Kop van Noord-Holland, Noord-Friesland, Zuidwest-Friesland, Oost-Groningen, Delfzijl en omgeving, Overig Groningen), the same 18 German Kreise and 4 Danish municipalities. <b>Sea:</b> up to 12 nautical miles.<br><br>' +
                'COROP regions and Kreise are both NUTS 3 regions, so the Dutch and German parts are built at the same statistical level. The default definition is relevant for the regional economy and regional governance.' +
                '<div class="wad-stats"><div><b>47,667</b>km² in total</div><div><b>24,875</b>km² land</div><div><b>22,792</b>km² sea</div></div>'
        }),
        chapter({
            id: 'broad', legend: 'broad', location: { center: [5.05, 52.85], zoom: 7.6, pitch: 0, bearing: 0 },
            layers: [['units-broader-fill', 0.85], ['units-broader-line', 1], ['nm24-fill', 0.3], ['nm12-fill', 0.15], ['ses-broader', 1]],
            title: 'Broad: the regional scale',
            html: '<span class="wad-tag" style="color:#CC79A7">Definition 3 of 3</span><br>' +
                '<b>Land:</b> 4 Dutch provinces (Groningen, Fryslân, Noord-Holland, Flevoland), 18 German Kreise and 4 Danish municipalities. <b>Sea:</b> up to 24 nautical miles.<br><br>' +
                'The broad definition takes in whole provinces and Kreise, including Groningen, Bremen, Hamburg and, through the province of Noord-Holland, Amsterdam. It is particularly relevant for decision making on sea-level rise and climate change, and for exploring their impacts and governance, which reach far inland.' +
                '<div class="wad-stats"><div><b>65,304</b>km² in total</div><div><b>29,010</b>km² land</div><div><b>36,294</b>km² sea</div></div>'
        }),
        chapter({
            id: 'compare', legend: 'compare', location: { center: [7.1, 53.85], zoom: 6.1, pitch: 0, bearing: 0 },
            layers: [['ses-broader-wide', 1], ['ses-default', 1], ['ses-narrow', 1], ['wsr-fill', 0.15]],
            title: 'From narrow to broad',
            html: '<span class="wad-tag">6 · Side by side</span><br>' +
                'From narrow to broad, the SES grows from 23,614 to 65,304 km². Most of the difference lies at sea, from the Wadden Sea itself to 24 nautical miles, and in the Dutch hinterland, from coastal municipalities to provinces.' +
                '<table><tr><th>Definition</th><th>Land units (NL / DE / DK)</th><th>Sea</th><th>km²</th></tr>' +
                '<tr><td style="color:#D55E00"><b>Narrow</b></td><td>Coastal municipalities in all three</td><td>Wadden Sea</td><td>23,614</td></tr>' +
                '<tr><td style="color:#0072B2"><b>Default</b></td><td>COROP regions / Kreise / Municipalities</td><td>12 NM</td><td>47,667</td></tr>' +
                '<tr><td style="color:#CC79A7"><b>Broad</b></td><td>Provinces / Kreise / Municipalities</td><td>24 NM</td><td>65,304</td></tr></table>'
        })
    ]
};

// Every chapter fits the map to the full extent of what it shows (layers.js pads the view beside the text box and legend).
// Photo pages use the extent of the chapter after them, so the map does not jump.
var BOUNDS = {
    wadden: [[4.716, 52.888], [9.459, 55.613]],
    wsr: [[4.569, 52.691], [9.854, 55.663]],
    units: [[4.646, 52.595], [10.326, 55.849]],
    sea: [[3.879, 52.325], [8.573, 55.898]],
    narrow: [[4.649, 52.691], [10.326, 55.849]],
    'default': [[4.303, 52.595], [10.326, 55.897]],
    broad: [[3.879, 52.166], [10.326, 55.897]]
};
var CHAPTER_BOUNDS = { why: 'wadden', 'part-landscape': 'wsr', height: 'wsr', quality: 'wsr', 'part-lines': 'units', units: 'units', sea: 'sea',
    'part-people': 'broad', why3: 'broad', narrow: 'narrow', 'default': 'default', broad: 'broad', compare: 'broad' };
config.chapters.forEach(function (c) { if (CHAPTER_BOUNDS[c.id]) c.location = Object.assign({}, c.location, { bounds: BOUNDS[CHAPTER_BOUNDS[c.id]] }); });
