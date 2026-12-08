// Dredging Holwert – Ameland: a complex story. StoryMap draft after the storyboard by Wander Jager (WADCouple).
// Built on the MapLibre storytelling template (opengeos/maplibre-gl-storymaps), like the Wadden Sea SES StoryMap.
// Placeholders (dashed boxes) mark the pictures, videos, map data and sources still to come from the author.
var WADDEN_THEME = 'light', WADDEN_DARK = false;
var ALL_LAYERS = ['ecotopes', 'ferry-route', 'ferry-casing', 'ferry-route-omt', 'ferry-casing-omt'];

function ph(kind, what) {   // a placeholder for material still to come
    return '<div class="ph"><b>' + kind + ' to come</b>' + what + '</div>';
}
function note(t) { return '<div class="wad-note">' + t + '</div>'; }
function chapter(o) {
    var on = {}; (o.layers || []).forEach(function (l) { on[l[0]] = l[1]; if (/^ferry/.test(l[0])) on[l[0] + '-omt'] = l[1]; });
    return {
        id: o.id, alignment: 'left', hidden: false, title: o.title, image: '', description: o.html,
        label: o.label || '', labelColor: '',
        location: { center: [6, 53.5], zoom: 7, pitch: 0, bearing: 0, bounds: o.bounds },
        mapAnimation: 'flyTo', rotateAnimation: false, callback: 'chapter_' + o.id.replace(/-/g, '_'),
        onChapterEnter: ALL_LAYERS.map(function (id) { return { layer: id, opacity: on[id] || 0, duration: 800 }; }),
        onChapterExit: []
    };
}
var B = {
    wadden: [[4.6, 52.85], [9.1, 55.25]],
    sylt: [[8.22, 54.72], [8.82, 55.06]],
    dam: [[8.38, 54.83], [8.74, 54.92]],
    ameland: [[5.55, 53.33], [6.08, 53.50]],
    fairway: [[5.74, 53.37], [5.93, 53.45]]
};

var config = {
    style: 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json',
    showMarkers: false, markerColor: '#0072B2', inset: false,
    theme: 'light',
    use3dTerrain: false, auto: false,
    title: 'Dredging Holwert – Ameland: a complex story',
    subtitle: 'How to keep an island in the Wadden Sea connected to the mainland',
    byline: 'Storyboard: Wander Jager\nWADCouple · Draft, December 2026: pictures, videos and sources still to be added',
    footer: 'Story and storyboard: Wander Jager (WADCouple). Draft StoryMap: Monzer H. Sarker, University of Groningen.<br>' +
        'Wadden Sea ecotopes: trilateral ecotope map of Baptist et al. (2019), Mendeley Data. ' +
        'Basemap © OpenStreetMap contributors © CARTO. Built with the <a href="https://github.com/opengeos/maplibre-gl-storymaps" target="_blank">MapLibre storytelling template</a>.<br>' +
        'Pictures, videos and sources for the figures will be added; credits will follow here.',
    chapters: [
        chapter({ id: 'intro', label: 'Intro', title: 'Different ways to the islands', bounds: B.wadden,
            html: ph('Video', 'Walking on the seafloor, with the ferry in the distance (Groene Strand or Holwerd).') +
                'There are different ways to travel to the islands. When the tide is low, some of them can even be reached by foot. Mind you need a local guide.' }),
        chapter({ id: 'sylt', label: 'A dam to the island', title: 'Sylt', bounds: B.sylt,
            html: 'Some islands, like Sylt here, are connected to the mainland with a dam.' +
                ph('Image', 'Satellite image of Sylt and the Hindenburgdamm (source and licence to confirm).') }),
        chapter({ id: 'hindenburg', label: 'A dam to the island', title: 'The Hindenburgdamm', bounds: B.dam,
            html: 'The Hindenburg dam connecting Sylt to the mainland is operational since 1927, and currently more than 100 trains pass each day. Each year, the railway ferries more than 450,000 vehicles over the causeway.' +
                ph('Image', 'Historical picture of a train on the Hindenburgdamm (licence to confirm, or a free alternative).') +
                note('Source for the figures to be added.') }),
        chapter({ id: 'ameland-dam', label: 'Ameland', title: 'A dam to Ameland', bounds: B.ameland,
            html: 'Even the island of Ameland, being difficult to reach by boat due to the shallow waters, was connected to the mainland by a dam constructed in 1878, but due to storm damage it went out of order as of 1882.' +
                ph('Image', 'Historical map with the dam between Holwerd and Ameland (licence to confirm).') +
                note('The route of the dam will be drawn on the map once the map data are in. Source for the dates to be added.') }),
        chapter({ id: 'remains', label: 'Ameland', title: 'What is left of the dam', bounds: B.ameland,
            html: 'When the tide is low, the remains can still be seen.' +
                ph('Photo', 'The remains of the dam at low tide (Wander Jager).') }),
        chapter({ id: 'ferry', label: 'The ferry', title: 'A ferry through a moving landscape', bounds: B.ameland,
            layers: [['ecotopes', 0.9], ['ferry-casing', 1], ['ferry-route', 1]],
            html: ph('Video', 'The ferry leaving the port, or filmed on board.') +
                'Most transportation is done by ferry, and in a shallow and highly dynamic wetland, this can be a real challenge.' +
                ph('Image', 'Wagenborg ferry between the sandbanks (licence to confirm).') +
                note('The map shows the Wadden Sea ecotopes: tidal flats in sand colours, gullies and channels in blue. The red line is the ferry route as mapped in OpenStreetMap.') }),
        chapter({ id: 'fairway', label: 'The ferry', title: 'Finding the way between the sandbanks', bounds: B.fairway,
            layers: [['ecotopes', 0.9], ['ferry-casing', 1], ['ferry-route', 1]],
            html: 'For example, the ferry connecting Ameland with the mainland has to find its way between the sandbanks.' +
                ph('Map', 'The fairway Holwerd–Ameland (the nautical chart in the storyboard cannot be published; the fairway can be drawn on this map from open data instead).') }),
        chapter({ id: 'dredging', label: 'Dredging', title: 'Two cubic metres per traveller', bounds: B.fairway,
            layers: [['ecotopes', 0.9], ['ferry-casing', 1], ['ferry-route', 1]],
            html: 'And because of the vast sedimentation, dredging is needed to keep the waterway accessible for the large ferryboats, even with low tide.<br><br>' +
                'It is said that for every single person travelling to Ameland, two cubic metres of sediment has to be dredged. This dredging operation continues 5 days a week, all year long. Not only does this intense dredging operation cost a lot of energy and money, but it also causes the water to become turbid, having an impact on the ecosystem.' +
                ph('Video', 'Dredging ship in the fairway (Wander Jager).') +
                note('Source for the figures to be added.') }),
        chapter({ id: 'alternatives', label: 'Alternatives', title: 'What is the alternative?', bounds: B.ameland,
            layers: [['ecotopes', 0.6], ['ferry-casing', 1], ['ferry-route', 1]],
            html: ph('Video', 'Leaving the port, or on board the ferry.') +
                'Increasingly experts say that such intensive dredging operations cannot be sustained, but what is the alternative?' +
                '<ul><li>Following the example of several German islands, the ferries could sail only with high tide. But this might be inconvenient for many people.</li>' +
                '<li>Hence some people suggested to relocate the ferry pier.</li>' +
                '<li>Others suggest to use smaller ferries with less draught. The larger ferries, carrying delivery trucks and private cars, could then sail during high tide.</li>' +
                '<li>Or one could think of a more fundamental change of logistics, strongly reducing trucks and private cars on the ferry.</li></ul>' }),
        chapter({ id: 'closing', label: 'Closing', title: 'A main artery for the islands', bounds: B.wadden,
            html: 'Building a dam is fortunately not an option under consideration, but keeping a good connection with the mainland is a main artery for the liveability of the islands.' +
                ph('Text and map', 'A closing text and map, as planned in the storyboard.') })
    ]
};
