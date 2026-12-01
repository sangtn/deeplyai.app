// GirlMaps pack share page (PRD F5 "Receiving without the app").
// The pack is in location.hash: compact JSON → deflate (Apple's NSData .zlib = raw DEFLATE) → base64url.
// Everything happens in this browser. No analytics, and no request ever contains the pack:
// the only network requests are the map engine (cdnjs), OpenFreeMap tiles/fonts, GirlMaps' own map fonts on this site
// (/girlmaps/fonts/, SIL OFL, the same glyphs as the app) and, if needed, pako (cdnjs).
(function () {
  'use strict';

  var MAX_FRAGMENT = 8 * 1024;            // PackCodec.maxFragmentBytes
  var MAX_JSON = 10 * 1024 * 1024;        // PackCodec.maxFileBytes
  var PAYLOAD_VERSION = 1;
  var SCHEMA = 2;                         // StyleSpec.currentSchema
  var PAKO = { src: 'https://cdnjs.cloudflare.com/ajax/libs/pako/2.1.0/pako_inflate.min.js',
               integrity: 'sha384-taEjHL+GUvC8IhXeCaTNUxz3O8ItsajGFLDFj4v/VJvM24HU36qP/6sRpuAGGfeT' };
  var TILES = 'https://tiles.openfreemap.org/planet';
  var GLYPHS = 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf';
  var SRC = 'openmaptiles';
  // GirlMaps' own map fonts, as in the app (MapFont.glyphStack): bundled ranges come from this site,
  // other scripts fall back to OpenFreeMap's Noto Sans of the same weight.
  var FONT_NAMES = { nunito: 'Nunito', quicksand: 'Quicksand', fredoka: 'Fredoka', baloo2: 'Baloo 2', varelaRound: 'Varela Round',
                     comfortaa: 'Comfortaa', poppins: 'Poppins', fraunces: 'Fraunces', playfair: 'Playfair', pacifico: 'Pacifico', caveat: 'Caveat' };
  var ONE_WEIGHT = { varelaRound: true, pacifico: true };
  var OWN_RANGES = { '0-255': true, '256-511': true, '512-767': true, '7680-7935': true, '8192-8447': true };
  var OWN_FONTS = '/girlmaps/fonts/';
  var VIBES = { animals: '🐾 Animals', flowers: '🌸 Flowers', sweet: '🧁 Sweet', dreamy: '✨ Dreamy', bold: '💋 Bold', calm: '🕊️ Calm' };

  // A short demo trip through Paris along real streets (OpenMapTiles geometry):
  // Bastille → Rue Saint-Antoine → Rue de Rivoli → Louvre.
  var ROUTE = [[2.36872, 48.85312], [2.36829, 48.85324], [2.36651, 48.85347], [2.36562, 48.85368], [2.36472, 48.85393],
               [2.36370, 48.85425], [2.36290, 48.85454], [2.36232, 48.85477], [2.36165, 48.85506], [2.36008, 48.85546],
               [2.35799, 48.85599], [2.35387, 48.85696], [2.35356, 48.85704], [2.35239, 48.85732], [2.35142, 48.85753],
               [2.35082, 48.85763], [2.34967, 48.85808], [2.34823, 48.85854], [2.34744, 48.85881], [2.34660, 48.85907],
               [2.34484, 48.85964], [2.34229, 48.86048], [2.34121, 48.86082], [2.34084, 48.86096]];

  var $ = function (id) { return document.getElementById(id); };
  var state = { pack: null, map: null, night: false, fragment: '' };

  // ---------- Decoding ----------

  function base64urlToBytes(s) {
    if (!/^[A-Za-z0-9_-]+$/.test(s)) throw new Error('corrupt');
    s = s.replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    var bin = atob(s), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function streamInflate(bytes, format) {
    var ds = new DecompressionStream(format);
    var stream = new Blob([bytes]).stream().pipeThrough(ds);
    return new Response(stream).arrayBuffer().then(function (buf) { return new Uint8Array(buf); });
  }

  function loadPako() {
    if (window.pako) return Promise.resolve(window.pako);
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = PAKO.src; s.integrity = PAKO.integrity; s.crossOrigin = 'anonymous'; s.referrerPolicy = 'no-referrer';
      s.onload = function () { window.pako ? resolve(window.pako) : reject(new Error('pako')); };
      s.onerror = function () { reject(new Error('pako')); };
      document.head.appendChild(s);
    });
  }

  function inflate(bytes) {
    var formats = ['deflate-raw', 'deflate'];
    var native = typeof DecompressionStream === 'function';
    function tryNative(i) {
      if (!native || i >= formats.length) return Promise.reject(new Error('native'));
      var p;
      try { p = streamInflate(bytes, formats[i]); } catch (e) { return tryNative(i + 1); }
      return p.catch(function () { return tryNative(i + 1); });
    }
    return tryNative(0).catch(function () {
      return loadPako().then(function (pako) {
        try { return pako.inflateRaw(bytes); } catch (e) { return pako.inflate(bytes); }
      });
    });
  }

  function decodeFragment(fragment) {
    if (!fragment) return Promise.reject(new Error('missing'));
    if (fragment.length > MAX_FRAGMENT) return Promise.reject(new Error('tooLarge'));
    var bytes;
    try { bytes = base64urlToBytes(fragment); } catch (e) { return Promise.reject(new Error('corrupt')); }
    return inflate(bytes).then(function (out) {
      if (!out || out.length === 0 || out.length > MAX_JSON) throw new Error('corrupt');
      var payload = JSON.parse(new TextDecoder().decode(out));
      return validate(payload);
    }).catch(function (e) {
      throw new Error(e && (e.message === 'tooLarge' || e.message === 'pako') ? e.message : 'corrupt');
    });
  }

  // Swift's JSONEncoder writes [Enum: Value] dictionaries as [key, value, key, value…]; accept objects too.
  function dict(x) {
    if (Array.isArray(x)) { var o = {}; for (var i = 0; i + 1 < x.length; i += 2) o[x[i]] = x[i + 1]; return o; }
    return x && typeof x === 'object' ? x : {};
  }
  function hex(c, fallback) { return typeof c === 'string' && /^#[0-9A-Fa-f]{6}$/.test(c) ? c.toUpperCase() : fallback; }

  // Paint is {"solid":{"_0":"#RRGGBB"}} or {"gradient":{"_0":{kind, stops:[{color, location}], angle}}}.
  function paint(p, fallback) {
    if (typeof p === 'string') return { solid: hex(p, fallback) };
    if (p && p.solid) { var c = p.solid._0 !== undefined ? p.solid._0 : p.solid; return { solid: hex(c, fallback) }; }
    if (p && p.gradient) {
      var g = p.gradient._0 || p.gradient;
      var stops = (Array.isArray(g.stops) ? g.stops : []).map(function (s) {
        return { color: hex(s && s.color, null), location: Math.min(1, Math.max(0, Number(s && s.location) || 0)) };
      }).filter(function (s) { return s.color; }).sort(function (a, b) { return a.location - b.location; });
      if (stops.length) return { gradient: { kind: String(g.kind || ''), stops: stops } };
    }
    return { solid: fallback };
  }
  function primary(p) { return p.solid || p.gradient.stops[0].color; }

  // Same rules as PackCodec.clean: no web addresses, no control characters, trimmed, limited length.
  function clean(text, limit) {
    if (typeof text !== 'string') return null;
    text = text.replace(/\b(?:https?:\/\/|www\.)\S+/gi, '')
               .replace(/\b\S+\.(?:com|net|org|io|app|ly|me|co)\b\S*/gi, '')
               .replace(/[\u0000-\u001F\u007F-\u009F]/g, '')
               .replace(/\s+/g, ' ').trim();
    var cut = Array.from(text).slice(0, limit).join('').trim();
    return cut || null;
  }

  function tokens(raw) {
    raw = raw || {};
    var paints = dict(raw.paints), labels = dict(raw.labels), out = { paints: {}, labels: {} };
    Object.keys(paints).forEach(function (k) { out.paints[k] = paint(paints[k], '#FF00FF'); });
    Object.keys(labels).forEach(function (k) {
      var s = labels[k] || {};
      out.labels[k] = {
        font: String(s.font || 'notoSans'), bold: !!s.bold,
        sizeScale: clampNum(s.sizeScale, 0.5, 2, 1), color: hex(s.color, '#2E0B26'), halo: hex(s.halo, '#FFFFFF'),
        haloWidth: clampNum(s.haloWidth, 0, 6, 1.5), letterCase: s.letterCase, letterSpacing: clampNum(s.letterSpacing, -0.2, 1, 0),
        visible: s.visible !== false
      };
    });
    return out;
  }
  function clampNum(v, lo, hi, d) { v = Number(v); return isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d; }

  function validate(p) {
    if (!p || typeof p !== 'object' || !p.spec || typeof p.spec !== 'object' || !p.spec.day) throw new Error('corrupt');
    var spec = p.spec, route = spec.route || {}, chrome = spec.chrome || {}, puck = spec.puck || {}, icons = spec.icons || {};
    var day = tokens(spec.day);
    return {
      name: clean(p.name, 40) || 'Shared pack',
      vibe: VIBES[p.vibe] ? p.vibe : null,
      by: clean(p.by, 24),
      lineage: (Array.isArray(p.lineage) ? p.lineage : []).map(function (x) { return clean(x, 40); }).filter(Boolean).slice(-3),
      newer: (Number(p.v) || 0) > PAYLOAD_VERSION || (Number(spec.schema) || 0) > SCHEMA,
      day: day,
      night: spec.night ? tokens(spec.night) : day,
      buildings3D: spec.buildings3D !== false,
      route: { paint: paint(route.paint, hex(chrome.accent, '#C21E66')), width: clampNum(route.width, 3, 16, 8) },
      puck: hex(puck.color, hex(chrome.accent, '#C21E66')),
      accent: hex(chrome.accent, '#C21E66'),
      icons: { density: icons.density, showLabels: icons.showLabels !== false, sizeScale: clampNum(icons.sizeScale, 0.5, 2, 1) }
    };
  }

  // ---------- Style (a port of StyleCompiler.swift) ----------

  function color(t, e) { return t.paints[e] ? primary(t.paints[e]) : '#FF00FF'; }

  function zoomRamp(stops) { return ['interpolate', ['exponential', 1.5], ['zoom']].concat(stops); }

  function colorExpr(p, input, range) {
    range = range || [10, 17];
    if (!p) return '#FF00FF';
    var g = p.gradient;
    if (!g || g.stops.length < 2 || (g.kind !== 'byZoom' && g.kind !== 'byHeight')) return primary(p);
    var e = ['interpolate', ['linear'], g.kind === 'byZoom' ? ['zoom'] : (input || ['zoom'])];
    g.stops.forEach(function (s) { e.push(range[0] + (range[1] - range[0]) * s.location, s.color); });
    return e;
  }

  function fill(e, t, sourceLayer, filter, minzoom) {
    var l = { id: 'fill-' + e, type: 'fill', source: SRC, 'source-layer': sourceLayer, paint: { 'fill-color': colorExpr(t.paints[e]) } };
    if (filter) l.filter = filter;
    if (minzoom != null) l.minzoom = minzoom;
    return l;
  }

  function line(e, t, sourceLayer, filter, width, dash, minzoom) {
    var p = { 'line-color': colorExpr(t.paints[e]), 'line-width': zoomRamp(width) };
    if (dash) p['line-dasharray'] = dash;
    var l = { id: 'line-' + e, type: 'line', source: SRC, 'source-layer': sourceLayer, layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: p };
    if (filter) l.filter = filter;
    if (minzoom != null) l.minzoom = minzoom;
    return l;
  }

  function glyphStack(font, bold) {
    var name = FONT_NAMES[font];
    if (!name) return [bold ? 'Noto Sans Bold' : 'Noto Sans Regular'];
    return ['GM ' + name + (ONE_WEIGHT[font] || !bold ? ' Regular' : ' Bold')];
  }

  // Glyph requests for "GM …" stacks: this site's files for the bundled ranges, Noto Sans for the rest.
  function glyphRequest(url, type) {
    if (type !== 'Glyphs') return undefined;
    var m = /\/fonts\/(GM(?:%20| )[^/]+)\/(\d+-\d+)\.pbf/.exec(url);
    if (!m) return undefined;
    var stack = decodeURIComponent(m[1]);
    if (OWN_RANGES[m[2]]) {
      var slug = stack.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      return { url: location.origin + OWN_FONTS + slug + '/' + m[2] + '.pbf' };
    }
    var noto = /Bold$/.test(stack) ? 'Noto Sans Bold' : 'Noto Sans Regular';
    return { url: 'https://tiles.openfreemap.org/fonts/' + encodeURIComponent(noto) + '/' + m[2] + '.pbf' };
  }

  function textField(field, s) {
    if (s.letterCase === 'upper') return ['upcase', field];
    if (s.letterCase === 'lower') return ['downcase', field];
    return field;
  }

  function label(id, s, sourceLayer, filter, size, field, opts) {
    if (!s) return null;
    opts = opts || {};
    var layout = {
      'text-field': textField(field, s), 'text-font': glyphStack(s.font, s.bold),
      'text-size': zoomRamp([10, size * s.sizeScale * 0.85, 16, size * s.sizeScale * 1.15]),
      'text-letter-spacing': s.letterSpacing, visibility: s.visible ? 'visible' : 'none'
    };
    if (opts.line) { layout['symbol-placement'] = 'line'; layout['text-max-angle'] = 30; }
    var l = { id: id, type: 'symbol', source: SRC, 'source-layer': sourceLayer, layout: layout,
              paint: { 'text-color': s.color, 'text-halo-color': s.halo, 'text-halo-width': s.haloWidth } };
    if (filter) l.filter = filter;
    if (opts.minzoom != null) l.minzoom = opts.minzoom;
    return l;
  }

  function style(pack, night) {
    var t = night ? pack.night : pack.day, L = [];
    L.push({ id: 'fill-land', type: 'background', paint: { 'background-color': color(t, 'land') } });
    [['residential', ['residential', 'suburb', 'neighbourhood']], ['commercial', ['commercial', 'retail']],
     ['industrial', ['industrial', 'railway', 'garages']], ['school', ['school', 'university', 'college', 'kindergarten']],
     ['hospital', ['hospital']], ['cemetery', ['cemetery']]].forEach(function (x) {
      L.push(fill(x[0], t, 'landuse', ['in', ['get', 'class'], ['literal', x[1]]], 9));
    });
    [['wood', ['wood', 'forest']], ['grass', ['grass', 'farmland', 'wetland', 'meadow', 'scrub']], ['sand', ['sand', 'beach']]].forEach(function (x) {
      L.push(fill(x[0], t, 'landcover', ['in', ['get', 'class'], ['literal', x[1]]]));
    });
    L.push(fill('park', t, 'park'));
    L.push(fill('water', t, 'water'));
    L.push(line('waterway', t, 'waterway', null, [10, 0.6, 16, 3]));
    L.push(fill('building', t, 'building', null, 13));
    L.push(line('buildingOutline', t, 'building', null, [14, 0.3, 18, 1], null, 14));

    [['path', ['path', 'track', 'pedestrian', 'footway', 'cycleway', 'bridleway', 'steps'], [14, 0.8, 18, 3]],
     ['service', ['service'], [13, 0.8, 18, 6]],
     ['street', ['minor', 'tertiary', 'residential', 'unclassified', 'living_street'], [11, 0.8, 18, 14]],
     ['secondary', ['secondary'], [9, 1, 18, 18]],
     ['primary', ['primary', 'trunk'], [8, 1.2, 18, 22]],
     ['motorway', ['motorway'], [6, 1.2, 18, 26]]].forEach(function (r) {
      var e = r[0], width = r[2];
      var filter = ['all', ['==', ['geometry-type'], 'LineString'], ['in', ['get', 'class'], ['literal', r[1]]]];
      if (e !== 'path' && e !== 'service') {
        L.push({ id: 'road-' + e + '-casing', type: 'line', source: SRC, 'source-layer': 'transportation', filter: filter,
                 layout: { 'line-cap': 'round', 'line-join': 'round' },
                 paint: { 'line-color': color(t, 'roadCasing'), 'line-width': zoomRamp(width.map(function (v, i) { return i % 2 ? v + 2 : v; })) } });
      }
      var l = line(e, t, 'transportation', filter, width);
      if (e === 'path') l.paint['line-dasharray'] = [1.5, 1.5];
      L.push(l);
    });
    L.push(line('rail', t, 'transportation', ['in', ['get', 'class'], ['literal', ['rail', 'transit']]], [10, 0.5, 18, 2]));
    L.push(line('boundary', t, 'boundary', ['<=', ['get', 'admin_level'], 4], [3, 0.6, 10, 1.6], [2, 2]));

    if (pack.buildings3D) {
      L.push({ id: 'building-3d', type: 'fill-extrusion', source: SRC, 'source-layer': 'building', minzoom: 14,
               paint: { 'fill-extrusion-color': colorExpr(t.paints.building3D, ['coalesce', ['get', 'render_height'], 0], [0, 80]),
                        'fill-extrusion-height': ['coalesce', ['get', 'render_height'], 6],
                        'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0],
                        'fill-extrusion-opacity': 0.9, 'fill-extrusion-vertical-gradient': false } });
    }

    // Demo route under the labels, like the app's route layer.
    var rp = pack.route.paint;
    L.push({ id: 'route-casing', type: 'line', source: 'route', layout: { 'line-cap': 'round', 'line-join': 'round' },
             paint: { 'line-color': '#FFFFFF', 'line-width': pack.route.width + 4, 'line-opacity': 0.95 } });
    var routePaint = { 'line-width': pack.route.width };
    if (rp.gradient && rp.gradient.stops.length >= 2) {
      var g = ['interpolate', ['linear'], ['line-progress']];
      var last = -1;
      rp.gradient.stops.forEach(function (s) { var at = Math.max(s.location, last + 1e-4); if (at <= 1) { g.push(at, s.color); last = at; } });
      if (g.length < 7) { g = null; }
      if (g) routePaint['line-gradient'] = g; else routePaint['line-color'] = primary(rp);
    } else {
      routePaint['line-color'] = primary(rp);
    }
    L.push({ id: 'route', type: 'line', source: 'route', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: routePaint });

    var name = ['coalesce', ['get', 'name:en'], ['get', 'name:latin'], ['get', 'name']];
    L.push(label('label-water', t.labels.water, 'water_name', null, 13, name));
    L.push(label('label-street', t.labels.streets, 'transportation_name', null, 12, name, { line: true }));
    L.push(label('label-park', t.labels.parks, 'park', null, 12, name, { minzoom: 13 }));
    // Place icons are drawn in the app; here a dot in the pack's accent marks each place.
    var places = t.labels.places || { font: 'notoSans', bold: false, sizeScale: 1, color: '#2E0B26', halo: '#FFFFFF', haloWidth: 1.5, letterSpacing: 0, visible: true };
    var maxRank = pack.icons.density === 'fewer' ? 8 : pack.icons.density === 'more' ? 40 : 18;
    var poiFilter = ['<=', ['coalesce', ['get', 'rank'], 99], maxRank];
    L.push({ id: 'poi-dots', type: 'circle', source: SRC, 'source-layer': 'poi', minzoom: 15, filter: poiFilter,
             layout: { visibility: places.visible ? 'visible' : 'none' },
             paint: { 'circle-radius': 5 * pack.icons.sizeScale, 'circle-color': pack.accent, 'circle-stroke-color': '#FFFFFF', 'circle-stroke-width': 2 } });
    var poi = label('poi-labels', places, 'poi', poiFilter, 11, name, { minzoom: 15 });
    poi.layout['text-size'] = 11 * places.sizeScale;
    poi.layout['text-anchor'] = 'top';
    poi.layout['text-offset'] = [0, 0.8];
    poi.layout['text-optional'] = true;
    poi.layout['text-max-width'] = 8;
    if (!pack.icons.showLabels) poi.layout.visibility = 'none';
    L.push(poi);
    L.push(label('label-neighbourhood', t.labels.neighbourhoods, 'place',
                 ['in', ['get', 'class'], ['literal', ['suburb', 'neighbourhood', 'quarter', 'village', 'hamlet']]], 12, name));
    L.push(label('label-city', t.labels.cities, 'place', ['in', ['get', 'class'], ['literal', ['city', 'town']]], 17, name));

    // You are here, and where you are going.
    L.push({ id: 'ends-halo', type: 'circle', source: 'ends', paint: { 'circle-radius': 15, 'circle-color': pack.puck, 'circle-opacity': 0.22 } });
    L.push({ id: 'ends', type: 'circle', source: 'ends',
             paint: { 'circle-radius': 8, 'circle-color': ['match', ['get', 'kind'], 'puck', pack.puck, primary(rp)], 'circle-stroke-color': '#FFFFFF', 'circle-stroke-width': 3 } });

    return {
      version: 8, name: 'GirlMaps', glyphs: GLYPHS,
      sources: {
        openmaptiles: { type: 'vector', url: TILES },
        route: { type: 'geojson', lineMetrics: true, data: { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: ROUTE } } },
        ends: { type: 'geojson', data: { type: 'FeatureCollection', features: [
          { type: 'Feature', properties: { kind: 'puck' }, geometry: { type: 'Point', coordinates: ROUTE[0] } },
          { type: 'Feature', properties: { kind: 'end' }, geometry: { type: 'Point', coordinates: ROUTE[ROUTE.length - 1] } }] } }
      },
      layers: L.filter(Boolean)
    };
  }

  // ---------- Page ----------

  function swatches(pack) {
    var t = pack.day, list = [
      ['Land', color(t, 'land')], ['Park', color(t, 'park')], ['Water', color(t, 'water')],
      ['Roads', color(t, 'street')], ['Edges', color(t, 'roadCasing')], ['Route', primary(pack.route.paint)], ['Accent', pack.accent]
    ];
    var g = pack.route.paint.gradient;
    if (g && g.stops.length > 1) list.splice(6, 0, ['Route end', g.stops[g.stops.length - 1].color]);
    var seen = {};
    return list.filter(function (x) { var k = x[1]; if (seen[k]) return false; seen[k] = true; return true; });
  }

  function render(pack) {
    $('pack-name').textContent = pack.name;
    document.title = pack.name + ' · a GirlMaps pack';
    if (pack.by) { $('pack-by').textContent = 'by @' + pack.by; $('pack-by').hidden = false; }
    if (pack.lineage.length) { $('pack-lineage').textContent = 'Remixed from ' + pack.lineage.map(function (n) { return '@' + n; }).join(' → '); $('pack-lineage').hidden = false; }
    var chips = $('pack-chips');
    chips.textContent = '';
    if (pack.vibe) addChip(chips, VIBES[pack.vibe]);
    addChip(chips, '🆓 Free to try on');
    var pal = $('pack-palette');
    pal.textContent = '';
    swatches(pack).forEach(function (s) {
      var li = document.createElement('li'), i = document.createElement('i'), span = document.createElement('span');
      i.style.background = s[1]; i.title = s[1]; span.textContent = s[0];
      li.setAttribute('aria-label', s[0] + ' ' + s[1]);
      li.appendChild(i); li.appendChild(span); pal.appendChild(li);
    });
    $('pack-newer').hidden = !pack.newer;
    $('open-app').href = 'girlmaps://pack#' + state.fragment;
    $('loading').hidden = true;
    $('oops').hidden = true;
    $('pack').hidden = false;
    drawMap(pack);
  }

  function addChip(ul, text) {
    var li = document.createElement('li'), parts = text.split(' '), em = document.createElement('span');
    li.className = 'chip'; em.className = 'em'; em.setAttribute('aria-hidden', 'true'); em.textContent = parts.shift();
    li.appendChild(em); li.appendChild(document.createTextNode(parts.join(' '))); ul.appendChild(li);
  }

  function drawMap(pack) {
    var el = $('map');
    if (!window.maplibregl) { el.innerHTML = '<div class="map-fallback">The live map could not load here. Your pack is fine: open it in GirlMaps to see it.</div>'; return; }
    var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (state.map) { state.map.setStyle(style(pack, state.night)); return; }
    try {
      state.map = new maplibregl.Map({
        container: el, style: style(pack, state.night), bounds: [[2.3395, 48.8525], [2.3700, 48.8620]], fitBoundsOptions: { padding: 40 },
        pitch: pack.buildings3D ? 40 : 0, bearing: -14,
        attributionControl: { compact: true }, cooperativeGestures: true, transformRequest: glyphRequest, maxZoom: 18.5, minZoom: 3, fadeDuration: reduced ? 0 : 300
      });
      state.map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'bottom-right');
    } catch (e) {
      el.innerHTML = '<div class="map-fallback">The live map needs WebGL, which this browser has turned off. Open the pack in GirlMaps to see it.</div>';
    }
  }

  function setLook(night) {
    state.night = night;
    $('look-day').setAttribute('aria-pressed', String(!night));
    $('look-night').setAttribute('aria-pressed', String(night));
    if (state.pack && state.map) state.map.setStyle(style(state.pack, night));
  }

  function fail(reason) {
    var msg = {
      missing: 'This link has no pack in it. Ask your friend to share the pack again from GirlMaps: open the pack, tap Share, then Link.',
      tooLarge: 'This pack is too big for a link. Ask your friend to send it as a .girlmaps file or a QR code instead.',
      pako: 'Your browser could not unpack this link. Try opening it in Safari or Chrome, or paste the link into GirlMaps.',
      corrupt: 'The link looks incomplete or was changed on the way. Ask your friend to send it again, or to share the pack as a QR code or a .girlmaps file.'
    }[reason] || null;
    $('oops-msg').textContent = msg || 'Something went wrong while opening this pack. Ask your friend to send it again.';
    $('oops-h').textContent = reason === 'missing' ? 'No pack in this link' : "This pack didn't arrive";
    $('loading').hidden = true;
    $('pack').hidden = true;
    $('oops').hidden = false;
    document.title = 'GirlMaps pack link';
  }

  function load() {
    var fragment = (location.hash || '').replace(/^#/, '').trim();
    try { fragment = decodeURIComponent(fragment); } catch (e) { /* keep as is */ }
    state.fragment = fragment;
    decodeFragment(fragment).then(function (pack) { state.pack = pack; render(pack); })
      .catch(function (e) { fail(e && e.message); });
  }

  function copyLink() {
    var link = 'https://deeplyai.app/girlmaps/s/#' + state.fragment;
    var done = function () { $('copy-status').textContent = 'Copied! Open GirlMaps and paste the link to try this pack on.'; };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(link).then(done, function () { fallbackCopy(link, done); });
    } else fallbackCopy(link, done);
  }
  function fallbackCopy(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { $('copy-status').textContent = 'Copy the address from your browser bar, then paste it in GirlMaps.'; }
    document.body.removeChild(ta);
  }

  function start() {
    $('look-day').addEventListener('click', function () { setLook(false); });
    $('look-night').addEventListener('click', function () { setLook(true); });
    $('copy-link').addEventListener('click', copyLink);
    window.addEventListener('hashchange', load);
    load();
  }

  // Exposed for the local test page only; harmless in production.
  window.GirlMapsShare = { decodeFragment: decodeFragment, style: style };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
