/* Listing tour template. Reads listing.json (or ?data=other.json) and renders
   overview -> floor plan -> room photos. Nothing about any one listing lives in this file. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var app = $('app');
  var DATA_URL = new URLSearchParams(location.search).get('data') || 'listing.json';
  var D, rooms = [], state = { view: 'overview', room: null, idx: 0 };

  /* ---------------- validation ---------------- */
  // Returns { errors, warnings }. Errors mean the page cannot render; warnings mean it can, but something is off.
  function validate(d) {
    var e = [], w = [];
    var need = function (cond, msg) { if (!cond) e.push(msg); };
    need(d && typeof d === 'object', 'listing.json is not an object');
    if (e.length) return { errors: e, warnings: w };
    need(d.schemaVersion === 1, 'schemaVersion must be 1');
    need(d.agent && d.agent.name, 'agent.name is required');
    var p = d.property || {};
    ['address', 'city', 'state', 'price', 'beds', 'baths', 'sqft'].forEach(function (k) {
      need(p[k] !== undefined && p[k] !== '', 'property.' + k + ' is required');
    });
    if (p.price !== undefined) need(typeof p.price === 'number' && p.price > 0, 'property.price must be a positive number');
    need(d.hero, 'hero image is required');
    need(d.plan && d.plan.image, 'plan.image is required');
    ((d.plan && d.plan.mask) || []).forEach(function (m, i) {
      var ok = ['x', 'y', 'w', 'h'].every(function (k) { return typeof m[k] === 'number' && m[k] >= 0 && m[k] <= 100; });
      if (!ok) e.push('plan.mask[' + i + ']: x, y, w, h must be numbers from 0 to 100');
    });
    need(Array.isArray(d.rooms) && d.rooms.length, 'rooms[] must have at least one room');
    var ids = {};
    (d.rooms || []).forEach(function (r, i) {
      var t = 'rooms[' + i + ']' + (r && r.id ? ' (' + r.id + ')' : '');
      if (!r || !r.id || !r.name) { e.push(t + ': id and name are required'); return; }
      if (ids[r.id]) e.push(t + ': duplicate id "' + r.id + '"');
      ids[r.id] = 1;
      if (!Array.isArray(r.photos) || !r.photos.length) e.push(t + ': needs at least one photo');
      else r.photos.forEach(function (ph, j) { if (!ph || !ph.src) e.push(t + '.photos[' + j + ']: src is required'); });
      if (r.plan === null || r.plan === undefined) return; // rooms off the plan (patio, grounds) are allowed
      var ok = typeof r.plan.x === 'number' && typeof r.plan.y === 'number' &&
        r.plan.x >= 0 && r.plan.x <= 100 && r.plan.y >= 0 && r.plan.y <= 100;
      if (!ok) e.push(t + ': plan.x / plan.y must be numbers from 0 to 100 (percent of the plan image)');
    });
    var t = d.tour || {};
    if (t.type && ['rooms', 'walkthrough', 'embed'].indexOf(t.type) < 0) e.push('tour.type must be rooms, walkthrough or embed');
    if (t.type === 'embed' && !t.embedUrl) e.push('tour.type is "embed" but tour.embedUrl is empty');
    if (!(d.rooms || []).some(function (r) { return r.plan; })) w.push('No room has a plan position, so the floor plan will have no hotspots');
    return { errors: e, warnings: w };
  }

  // Confirms every referenced image actually loads. Returns a promise of the missing paths.
  function checkImages(d) {
    var srcs = [d.hero, d.plan && d.plan.image];
    (d.rooms || []).forEach(function (r) { (r.photos || []).forEach(function (p) { srcs.push(p.src); }); });
    srcs = srcs.filter(Boolean).filter(function (s, i, a) { return a.indexOf(s) === i; });
    return Promise.all(srcs.map(function (s) {
      return new Promise(function (res) {
        var im = new Image(); im.onload = function () { res(null); }; im.onerror = function () { res(s); }; im.src = s;
      });
    })).then(function (r) { return { total: srcs.length, missing: r.filter(Boolean) }; });
  }

  /* ---------------- helpers ---------------- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  var money = function (n) { return '$' + Number(n).toLocaleString('en-US'); };
  var roomById = function (id) { return rooms.filter(function (r) { return r.id === id; })[0]; };

  /* ---------------- render ---------------- */
  function render() {
    var P = D.property, A = D.agent;
    if (D.theme && D.theme.accent) document.documentElement.style.setProperty('--accent', D.theme.accent);
    document.title = P.address + ', ' + P.city + ' · Tour';
    $('brandName').textContent = A.name;
    $('brandSub').textContent = [A.title, A.brokerage].filter(Boolean).join(' · ');

    $('heroImg').src = D.hero; $('heroImg').alt = 'Exterior of ' + P.address;
    $('ovEyebrow').textContent = [P.status, P.type, P.mls && 'MLS #' + P.mls].filter(Boolean).join(' · ');
    $('ovAddress').textContent = P.address;
    $('ovCity').textContent = P.city + ', ' + P.state + ' ' + (P.zip || '');
    $('ovPrice').textContent = money(P.price);
    var specs = $('ovSpecs'); specs.innerHTML = '';
    [[P.beds, 'Bed'], [P.baths, 'Bath'], [Number(P.sqft).toLocaleString(), 'Sq Ft'], P.built && [P.built, 'Built'], P.hoa && [money(P.hoa), 'HOA / mo']]
      .filter(Boolean).forEach(function (s) {
        var d = el('div'); d.appendChild(el('strong', '', s[0])); d.appendChild(el('span', '', s[1])); specs.appendChild(d);
      });
    $('ovBlurb').textContent = P.blurb || '';
    var feats = $('ovFeats'); feats.innerHTML = '';
    (P.features || []).forEach(function (f) { feats.appendChild(el('li', '', f)); });
    if (P.url) { var m = $('ovMls'); m.href = P.url; m.hidden = false; }

    var T = D.tour || {};
    if (T.walkthroughUrl) { var w = $('navWalk'); w.href = T.walkthroughUrl; w.hidden = false; }
    if (T.embedUrl) { $('navEmbed').hidden = false; }

    $('planImg').src = D.plan.image;
    $('planNote').textContent = D.plan.note || '';
    $('plTitle').textContent = P.beds + ' bed · ' + P.baths + ' bath · ' + Number(P.sqft).toLocaleString() + ' sq ft';

    var inner = $('planInner'), list = $('plRooms');
    (D.plan.mask || []).forEach(function (m) {
      var k = el('div', 'mask');
      k.style.left = m.x + '%'; k.style.top = m.y + '%'; k.style.width = m.w + '%'; k.style.height = m.h + '%';
      inner.appendChild(k);
    });
    rooms.forEach(function (r) {
      var row = el('button'); row.type = 'button';
      row.appendChild(el('span', '', r.name)); row.appendChild(el('small', '', r.size || (r.plan ? '' : 'Outdoors') + ' · ' + r.photos.length + ' photos'));
      row.addEventListener('click', function () { openRoom(r); });
      list.appendChild(row);
      if (!r.plan) return;
      var dot = el('button', 'dot'); dot.type = 'button'; dot.setAttribute('aria-label', 'Open ' + r.name);
      dot.style.left = r.plan.x + '%'; dot.style.top = r.plan.y + '%';
      dot.appendChild(el('i')); dot.appendChild(el('span', '', r.name));
      dot.addEventListener('click', function () { openRoom(r); });
      dot.addEventListener('pointerenter', function () { row.classList.add('hot'); });
      dot.addEventListener('pointerleave', function () { row.classList.remove('hot'); });
      row.addEventListener('pointerenter', function () { dot.classList.add('hot'); });
      row.addEventListener('pointerleave', function () { dot.classList.remove('hot'); });
      inner.appendChild(dot);
    });

    $('foot').textContent = A.name + ' · ' + A.brokerage + (A.phone ? ' · ' + A.phone : '');
    app.hidden = false;
  }

  /* ---------------- navigation ---------------- */
  function go(view) { state.view = view; app.dataset.view = view; }

  function openRoom(r, keepIdx) {
    state.room = r; if (!keepIdx) state.idx = 0;
    $('rbName').textContent = r.name + (r.size ? ' · ' + r.size : '');
    var chips = $('rbChips'); chips.innerHTML = '';
    rooms.forEach(function (x) {
      var b = el('button', '', x.name); b.type = 'button';
      if (x === r) b.setAttribute('aria-current', 'true');
      b.addEventListener('click', function () { if (x !== state.room) openRoom(x); });
      chips.appendChild(b);
    });
    var th = $('thumbs'); th.innerHTML = '';
    r.photos.forEach(function (ph, i) {
      var b = el('button'); b.type = 'button'; b.setAttribute('aria-label', 'Photo ' + (i + 1));
      var im = el('img'); im.src = ph.src; im.alt = ''; im.loading = 'lazy'; b.appendChild(im);
      b.addEventListener('click', function () { show(i); });
      th.appendChild(b);
    });
    show(state.idx, true); go('room');
  }

  function show(i, instant) {
    var r = state.room, n = r.photos.length;
    state.idx = (i + n) % n;
    var ph = r.photos[state.idx], im = $('roomImg');
    var apply = function () {
      im.src = ph.src; im.alt = ph.caption || r.name;
      im.onload = function () { im.classList.remove('swap'); };
    };
    if (instant) apply(); else { im.classList.add('swap'); setTimeout(apply, 180); }
    $('rbCount').textContent = (state.idx + 1) + ' / ' + n;
    $('rbCaption').textContent = ph.caption || '';
    [].forEach.call($('thumbs').children, function (b, k) {
      if (k === state.idx) { b.setAttribute('aria-current', 'true'); b.scrollIntoView({ block: 'nearest', inline: 'center' }); }
      else b.removeAttribute('aria-current');
    });
    $('prev').hidden = $('next').hidden = n < 2;
  }

  document.addEventListener('click', function (e) {
    var g = e.target.closest('[data-go]'); if (g) go(g.dataset.go);
  });
  $('prev').addEventListener('click', function () { show(state.idx - 1); });
  $('next').addEventListener('click', function () { show(state.idx + 1); });
  $('navEmbed').addEventListener('click', function () {
    $('embedFrame').src = D.tour.embedUrl; $('embed').hidden = false;
  });
  $('embedClose').addEventListener('click', function () { $('embed').hidden = true; $('embedFrame').src = 'about:blank'; });
  addEventListener('keydown', function (e) {
    if (!$('embed').hidden) { if (e.key === 'Escape') $('embedClose').click(); return; }
    if (state.view === 'room') {
      if (e.key === 'ArrowLeft') show(state.idx - 1);
      else if (e.key === 'ArrowRight') show(state.idx + 1);
      else if (e.key === 'Escape') go('plan');
    } else if (e.key === 'Escape' && state.view === 'plan') go('overview');
  });

  // swipe on the photo
  (function () {
    var x0 = null, st = $('stage');
    st.addEventListener('pointerdown', function (e) { x0 = e.clientX; });
    st.addEventListener('pointerup', function (e) {
      if (x0 === null) return; var dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) show(state.idx + (dx < 0 ? 1 : -1));
    });
  })();

  /* ---------------- boot ---------------- */
  function report(v, imgs) {
    var box = $('issues'), ok = $('valid');
    var lines = v.errors.map(function (m) { return '✗ ' + m; })
      .concat(v.warnings.map(function (m) { return '! ' + m; }))
      .concat(imgs ? imgs.missing.map(function (m) { return '✗ image failed to load: ' + m; }) : []);
    if (lines.length) {
      box.innerHTML = ''; box.appendChild(el('b', '', 'Template validation: ' + lines.length + ' issue(s)'));
      lines.forEach(function (l) { box.appendChild(el('div', '', l)); }); box.hidden = false;
    } else if (imgs) {
      ok.textContent = '✓ listing.json valid · ' + rooms.length + ' rooms · ' + imgs.total + ' images load';
      ok.hidden = false;
    }
  }

  fetch(DATA_URL).then(function (r) {
    if (!r.ok) throw new Error(DATA_URL + ' → HTTP ' + r.status);
    return r.json();
  }).then(function (d) {
    D = d; var v = validate(d);
    if (v.errors.length) { report(v); return; }
    rooms = d.rooms; render();
    checkImages(d).then(function (imgs) { report(v, imgs); window.__templateReady = { errors: v.errors, warnings: v.warnings, missing: imgs.missing, images: imgs.total }; });
  }).catch(function (err) {
    report({ errors: ['Could not load listing data: ' + err.message + '. Serve over http (python3 -m http.server), not file://'], warnings: [] });
  });

  window.__template = { validate: validate };
})();
