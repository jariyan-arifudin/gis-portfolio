/* main.js: beranda. Tentang, atlas proyek (+arsip peta), rekam jejak, kredensial, kontak. */
(function () {
  var D = document, esc = S.esc, P = window.PROJECTS;
  var $ = function (id) { return D.getElementById(id); };
  var canFly = function () { return window.matchMedia("(hover: hover) and (min-width: 961px)").matches; };
  function ct(n) { return ' <span class="ct">' + n + "</span>"; }
  function flyOpts() { return { animate: !S.reduced(), duration: 1.4 }; }

  /* =============== SPESIFIKASI =============== */
  function renderSpec() {
    $("spec").innerHTML =
      "<div><dt class='lbl mono'>" + esc(S.t("specFieldDt")) + "</dt><dd>" + esc(S.t("specFieldDd")) + "</dd></div>" +
      "<div><dt class='lbl mono'>" + esc(S.t("specBgDt")) + "</dt><dd>" + esc(S.t("specBgDd")) + "</dd></div>";
  }

  /* =============== TENTANG =============== */
  function rich(t) { return esc(t).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"); }
  function renderAbout() {
    var pf = (window.CONFIG.profile || {}).img;
    var box = $("portrait");
    box.setAttribute("href", S.safeUrl(pf || "#"));
    box.setAttribute("aria-label", S.t("lbOpen") + ": " + S.t("profileAlt"));
    box.innerHTML = pf
      ? '<img src="' + esc(S.safeUrl(pf)) + '" alt="' + esc(S.t("profileAlt")) + '" data-fb="1" data-fb-cls="pimg" data-src="' + esc(pf) + '" data-expected-src="' + esc(pf) + '" width="320" height="400">'
      : '<div class="pimg ph">' + esc(S.t("profilePh")) + "</div>";
    S.imgFallback(box, "profilePh");
    box.onclick = function (e) {
      e.preventDefault();
      var im = box.querySelector("img"); if (!im || !im.naturalWidth) return;
      S.lightbox([{ src: pf, title: "Jariyan Arifudin", caption: S.t("aboutRole") + ", " + S.t("aboutLocCap") }], 0, box);
    };
    $("ploc").textContent = S.t("aboutLocCap");
    $("bio").innerHTML = "<p>" + rich(S.t("aboutBio1")) + "</p><p>" + rich(S.t("aboutBio2")) + "</p>";
    $("stats").innerHTML = (S.t("stats") || []).map(function (s) { return "<div><b>" + esc(s.val) + '</b><span class="lbl">' + esc(s.label) + "</span></div>"; }).join("");
    $("skills").innerHTML = (window.SKILLS || []).map(function (col) {
      return '<div class="sk-col">' + col.map(function (g) {
        return '<div class="sk-grp"><h3 class="lbl">' + esc(S.pick(g.t)) + '</h3><ul class="sk-list">' + g.items.map(function (x) { return "<li>" + esc(S.pick(x)) + "</li>"; }).join("") + "</ul></div>";
      }).join("") + "</div>";
    }).join("");
  }

  /* =============== ATLAS PROYEK =============== */
  var filter = "all", atlas, markers = [];
  function cats() {
    var seen = {}, out = [];
    P.forEach(function (p) { if (!seen[p.catKey]) { seen[p.catKey] = 1; out.push({ key: p.catKey, label: S.pr(p).category, n: 0 }); } });
    out.forEach(function (c) { c.n = P.filter(function (p) { return p.catKey === c.key; }).length; });
    return out;
  }
  function visible() { return P.filter(function (p) { return filter === "all" || p.catKey === filter; }); }

  function renderFilters() {
    var h = '<button type="button" data-f="all" aria-pressed="' + (filter === "all") + '">' + esc(S.t("allFilter")) + ct(P.length) + "</button>";
    cats().forEach(function (c) { h += '<button type="button" data-f="' + esc(c.key) + '" aria-pressed="' + (filter === c.key) + '">' + esc(c.label) + ct(c.n) + "</button>"; });
    $("filters").innerHTML = h;
    $("filters").querySelectorAll("button").forEach(function (b) {
      b.addEventListener("click", function () { filter = b.getAttribute("data-f"); renderFilters(); renderTable(); syncMarkers(); resetCap(); fit(); });
    });
  }
  function renderTable() {
    var list = visible(), html = "";
    list.forEach(function (p) {
      var d = S.pr(p), n = P.indexOf(p) + 1;
      html += '<a class="row" href="project.html?p=' + encodeURIComponent(p.slug) + '" data-slug="' + esc(p.slug) + '">' +
        '<span class="no">' + S.pad(n) + "</span><div>" +
        '<div class="cat lbl">' + esc(d.category) + "</div><h3>" + esc(d.title) + "</h3><p>" + esc(d.summary) + "</p>" +
        '<div class="tl">' + esc((p.tools || []).join(", ")) + "</div>" +
        '<div class="lc">' + esc(d.place) + "</div></div>" +
        '<span class="yr">' + esc(p.year) + "</span></a>";
    });
    $("table").innerHTML = html;
    $("count").textContent = (filter === "all" ? S.pad(P.length) : S.pad(list.length) + " " + S.t("ofWord") + " " + S.pad(P.length)) + " " + S.t("projUnit");
    $("table").querySelectorAll(".row").forEach(function (r) {
      var go = function () { if (canFly()) focusProject(r.getAttribute("data-slug")); };
      r.addEventListener("mouseenter", go);
      r.addEventListener("focus", go);
      r.addEventListener("mouseleave", function () { if (canFly()) { clearHot(); resetCap(); fit(); } });
    });
  }
  function popupHtml(p) {
    var d = S.pr(p);
    return "<b>" + esc(d.title) + "</b>" + esc(d.place) + '<br><a href="project.html?p=' + encodeURIComponent(p.slug) + '">' + esc(S.t("openPopup")) + "</a>";
  }
  function initAtlas() {
    if (typeof L === "undefined") { $("map").textContent = "Leaflet tidak termuat."; return; }
    atlas = S.createMap("map", { onReset: function () { clearHot(); resetCap(); fit(); } });
    P.forEach(function (p) {
      var m = L.marker([p.lat, p.lng], { icon: S.pinIcon(), title: S.pr(p).title, keyboard: true });
      m.bindPopup(function () { return popupHtml(p); });
      m.on("mouseover", function () { if (canFly()) { setHot(p.slug); setCap(p); } });
      m.on("mouseout", function () { if (canFly()) { clearHot(); resetCap(); } });
      markers.push({ slug: p.slug, cat: p.catKey, m: m });
    });
    syncMarkers(); fit(true);
  }
  function syncMarkers() {
    if (!atlas) return;
    markers.forEach(function (x) {
      var show = filter === "all" || x.cat === filter;
      if (show && !atlas.map.hasLayer(x.m)) x.m.addTo(atlas.map);
      if (!show && atlas.map.hasLayer(x.m)) atlas.map.removeLayer(x.m);
    });
  }
  function fit(instant) {
    if (!atlas) return;
    var pts = visible().map(function (p) { return [p.lat, p.lng]; });
    if (!pts.length) return;
    var an = !instant && !S.reduced();
    if (pts.length === 1) atlas.map.setView(pts[0], 8, { animate: an });
    else atlas.map.fitBounds(pts, { padding: [30, 30], maxZoom: 8, animate: an });
  }
  function pinEl(slug) { var x = markers.filter(function (m) { return m.slug === slug; })[0]; return x && x.m.getElement() && x.m.getElement().querySelector(".pin"); }
  function setHot(slug) { clearHot(); var e = pinEl(slug); if (e) e.classList.add("on"); }
  function clearHot() { D.querySelectorAll("#map .pin.on").forEach(function (e) { e.classList.remove("on"); }); }
  function setCap(p) {
    var d = S.pr(p);
    $("mapcap").innerHTML = "<b>" + S.pad(P.indexOf(p) + 1) + " " + esc(d.title) + "</b><span>" + esc(d.place) + "</span>";
  }
  function resetCap() { $("mapcap").innerHTML = "<b>" + esc(S.t("figSpread")) + "</b>"; }
  function focusProject(slug) {
    var p = P.filter(function (x) { return x.slug === slug; })[0];
    if (!p || !atlas) return;
    if (!markers.some(function (x) { return x.slug === slug && atlas.map.hasLayer(x.m); })) return;
    atlas.map.flyTo([p.lat, p.lng], 10, flyOpts());
    setHot(slug); setCap(p);
  }

  /* arsip peta (peta kuliah dan praktikum) */
  var archKey = "all";
  function catName(cats, key) { var c = cats.filter(function (x) { return x.key === key; })[0]; return c ? S.pick(c) : ""; }
  function catBar(el, cats, items, cur, label, onPick) {
    var n = { all: items.length };
    items.forEach(function (x) { n[x.c] = (n[x.c] || 0) + 1; });
    el.setAttribute("aria-label", label);
    el.innerHTML = [{ key: "all", id: S.t("tabAll"), en: S.t("tabAll") }].concat(cats.slice().sort(function (a, b) { return S.cmp(S.pick(a), S.pick(b)); })).map(function (c) {
      return '<button type="button" data-k="' + esc(c.key) + '" aria-pressed="' + (cur === c.key) + '">' + esc(S.pick(c)) + ct(n[c.key] || 0) + "</button>";
    }).join("");
    el.querySelectorAll("button").forEach(function (b) { b.addEventListener("click", function () { onPick(b.getAttribute("data-k")); }); });
  }
  function archMeta(a) { return S.pick(a.loc) + ", " + a.year + (a.yn ? " (" + S.pick(a.yn) + ")" : ""); }
  function renderArchive() {
    var all = (window.MAP_ARCHIVE || []).slice().sort(function (a, b) { return S.cmp(S.pick(a.title), S.pick(b.title)); }), cats = window.ARCHIVE_CATS || [];
    $("archive-ct").textContent = all.length;
    $("archive-wrap").hidden = !all.length;
    catBar($("archive-filter"), cats, all, archKey, S.t("secArchive"), function (k) { archKey = k; renderArchive(); });
    var list = all.filter(function (x) { return archKey === "all" || x.c === archKey; });
    $("archive").innerHTML = list.map(function (a, i) {
      var title = S.pick(a.title), meta = archMeta(a);
      var im = a.img
        ? '<a class="pi" href="' + esc(S.safeUrl(a.img)) + '" data-lb="' + i + '" aria-label="' + esc(S.t("lbOpen") + ": " + title) + '"><img src="' + esc(S.safeUrl(a.img)) + '" alt="' + esc(title) + '" draggable="false" loading="lazy" data-fb="1" data-fb-cls="pi" data-src="' + esc(a.img) + '" data-expected-src="' + esc(a.img) + '"></a>'
        : '<div class="pi ph">' + esc(S.t("photoMissing")) + "</div>";
      var lab = archKey === "all" && a.c ? '<em class="catl">' + esc(catName(cats, a.c)) + "</em>" : "";
      return '<figure class="acard"><div class="pwrap">' + im + lab + "</div><figcaption><b>" + esc(title) + "</b><span>" + esc(meta) + "</span>" + (a.credit ? "<span>" + esc(S.pick(a.credit)) + "</span>" : "") + "</figcaption></figure>";
    }).join("");
    S.imgFallback($("archive"));
    $("archive").querySelectorAll("a[data-lb]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        var im = a.querySelector("img"); if (!im || !im.naturalWidth) return;
        e.preventDefault();
        var items = list.filter(function (x) { return x.img; }).map(function (x) { return { src: x.img, title: S.pick(x.title), caption: archMeta(x), meta: (x.c ? [[S.t("secArchive"), catName(cats, x.c)]] : []).concat(x.credit ? [[S.lang === "en" ? "Team" : "Tim", S.pick(x.credit)]] : []) }; });
        var cur = list[parseInt(a.getAttribute("data-lb"), 10)];
        S.lightbox(items, Math.max(0, items.map(function (x) { return x.src; }).indexOf(cur.img)), a);
      });
    });
  }

  /* =============== REKAM JEJAK =============== */
  var expKey = "work", wmap, wmarkers = [];
  function expRows(key) {
    var tabs = window.EXPERIENCE.tabs;
    if (key === "all") return tabs.reduce(function (a, t) { return a.concat(t.rows.map(function (r) { return { r: r, k: t.key }; })); }, []);
    return tabs.filter(function (t) { return t.key === key; })[0].rows.map(function (r) { return { r: r, k: key }; });
  }
  function tabList() {
    var tabs = window.EXPERIENCE.tabs;
    return (tabs.map(function (t) { return { key: t.key, label: S.t("tab" + t.key.charAt(0).toUpperCase() + t.key.slice(1)), n: t.rows.length }; }));
  }
  function modeText(m) { return m === "onsite" ? S.t("modeOnsite") : m === "remote" ? S.t("modeRemote") : m === "hybrid" ? S.t("modeHybrid") : ""; }
  function xrCard(o, i) {
    var r = o.r, d = r[S.lang] || r.id;
    var org = d.org + (r.emp ? ", " + S.pick(r.emp) : "");
    var meta = [r.loc ? S.pick(r.loc) : "", modeText(r.mode)].filter(Boolean);
    return '<article class="xr" data-i="' + i + '"><div class="when mono">' + esc(S.pick(r.when)) + "</div><h3>" + esc(d.title) + '</h3><div class="og">' + esc(org) + "</div>" +
      (meta.length ? '<div class="xm mono">' + meta.map(function (m) { return "<span>" + esc(m) + "</span>"; }).join("") + "</div>" : "") +
      '<ul' + ((d.points || []).length > 1 ? ' class="multi"' : "") + ">" + (d.points || []).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></article>";
  }
  function destroyWmap() { if (wmap) { wmap.map.remove(); wmap = null; } wmarkers = []; }
  function renderExp() {
    var tabs = tabList();
    $("exp-tabs").innerHTML = tabs.map(function (t) {
      var on = t.key === expKey;
      return '<button type="button" role="tab" id="tab-' + t.key + '" aria-selected="' + on + '" aria-controls="exp-panel" tabindex="' + (on ? 0 : -1) + '" data-k="' + t.key + '">' + esc(t.label) + ct(t.n) + "</button>";
    }).join("");
    var btns = [].slice.call($("exp-tabs").querySelectorAll("button"));
    btns.forEach(function (b, i) {
      b.addEventListener("click", function () { expKey = b.getAttribute("data-k"); renderExp(); });
      b.addEventListener("keydown", function (e) {
        var j = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : -1;
        if (j < 0) return;
        e.preventDefault(); expKey = btns[(j + btns.length) % btns.length].getAttribute("data-k"); renderExp();
        $("tab-" + expKey).focus();
      });
    });
    $("exp-panel").setAttribute("aria-labelledby", "tab-" + expKey);
    destroyWmap();
    var rows = expRows(expKey), cards = rows.map(xrCard).join("");
    if (expKey === "work") {
      $("exp-panel").innerHTML = '<div class="pj rev"><aside class="mapcol"><div class="mapbox"><div id="wmap" role="region" aria-label="' + esc(S.t("workMapCap")) + '"></div></div><div class="mapcap" id="wcap" aria-live="polite"></div></aside><div class="xgrid" id="xgrid">' + cards + '</div></div>';
      initWork(rows);
    } else {
      $("exp-panel").innerHTML = '<div class="xgrid" id="xgrid">' + cards + "</div>";
    }
  }
  function initWork(rows) {
    $("wcap").innerHTML = "<b>" + esc(S.t("workMapCap")) + "</b>";
    if (typeof L === "undefined") return;
    var groups = {};
    rows.forEach(function (o, i) {
      var r = o.r; if (!r.loc) return;
      var k = r.lat + "," + r.lng; (groups[k] = groups[k] || { lat: r.lat, lng: r.lng, loc: r.loc, items: [] }).items.push(i);
    });
    wmap = S.createMap("wmap", { onReset: wfit });
    Object.keys(groups).forEach(function (k) {
      var g = groups[k];
      var m = L.marker([g.lat, g.lng], { icon: S.pinIcon(), keyboard: true, title: S.pick(g.loc) });
      m.bindPopup(function () {
        return "<b>" + esc(S.pick(g.loc)) + "</b>" + g.items.map(function (i) { var d = rows[i].r[S.lang] || rows[i].r.id; return esc(d.title); }).join("<br>");
      });
      m.addTo(wmap.map); wmarkers.push({ g: g, m: m });
    });
    wfit(true);
    $("xgrid").querySelectorAll(".xr").forEach(function (el) {
      var r = rows[parseInt(el.getAttribute("data-i"), 10)].r;
      var go = function () {
        if (!canFly() || !r.loc || !wmap) return;
        wmap.map.flyTo([r.lat, r.lng], 9, flyOpts());
        wmarkers.forEach(function (w) { var p = w.m.getElement() && w.m.getElement().querySelector(".pin"); if (p) p.classList.toggle("on", w.g.lat === r.lat && w.g.lng === r.lng); });
        $("wcap").innerHTML = "<b>" + esc((r[S.lang] || r.id).title) + "</b><span>" + esc(S.pick(r.loc)) + "</span>";
      };
      var out = function () {
        if (!canFly() || !wmap) return;
        wmarkers.forEach(function (w) { var p = w.m.getElement() && w.m.getElement().querySelector(".pin"); if (p) p.classList.remove("on"); });
        $("wcap").innerHTML = "<b>" + esc(S.t("workMapCap")) + "</b>"; wfit();
      };
      el.addEventListener("mouseenter", go); el.addEventListener("mouseleave", out);
    });
  }
  function wfit(instant) {
    if (!wmap || !wmarkers.length) return;
    var pts = wmarkers.map(function (w) { return [w.g.lat, w.g.lng]; });
    wmap.map.fitBounds(pts, { padding: [30, 30], maxZoom: 7, animate: !instant && !S.reduced() });
  }

  /* =============== KREDENSIAL =============== */
  var trainKey = "all";
  function badge(kind) { return '<span class="badge ' + kind + '"><i></i>' + esc(S.t(kind === "cert" ? "badgeCert" : "badgeTrain")) + "</span>"; }
  function short(s) { return s; }
  function certMeta(c) {
    var m = [[S.t("issued"), S.mon(c.issued)]];
    if (c.expires) m.push([S.t("expires"), S.mon(c.expires)]);
    if (c.expired) m.push([S.t("expired"), S.mon(c.expired)]);
    m.push([S.t("credId"), c.credId]);
    if (c.verify) m.push([S.t("verifyLbl"), c.verify.replace(/^https?:\/\/(www\.)?/, "").split("/")[0], c.verify]);
    return m;
  }
  function renderCerts() {
    var cs = window.CERTS || [];
    $("cert-ct").textContent = cs.length;
    $("cert-grid").innerHTML = cs.map(function (c, i) {
      var im = c.img
        ? '<a class="im" href="' + esc(S.safeUrl(c.img)) + '" data-lb="' + i + '" aria-label="' + esc(S.t("lbOpen") + ": " + S.pick(c.title)) + '"><img src="' + esc(S.safeUrl(c.img)) + '" alt="' + esc(S.pick(c.title)) + '" draggable="false" loading="lazy" data-fb="1" data-fb-cls="im" data-src="' + esc(c.img) + '" data-expected-src="' + esc(c.img) + '">' + "</a>"
        : '<div class="im ph">' + esc(S.t("certMissing")) + "</div>";
      return '<article class="cert">' + im + '<div class="tx"><h4>' + esc(S.pick(c.title)) + "</h4><p>" + esc(S.pick(c.issuer)) + "</p><p>" + esc(S.mon(c.issued)) + (c.expires ? " - " + esc(S.mon(c.expires)) : "") + "</p>" + (c.verify ? '<a class="vf" href="' + esc(S.safeUrl(c.verify)) + '" target="_blank" rel="noopener noreferrer">' + esc(S.t("certVerify")) + "</a>" : "") + "</div></article>";
    }).join("");
    S.imgFallback($("cert-grid"), "certMissing");
    $("cert-grid").querySelectorAll("a[data-lb]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        var im = a.querySelector("img"); if (!im || !im.naturalWidth) return;
        e.preventDefault();
        var items = cs.filter(function (c) { return c.img; }).map(function (c) { return { src: c.img, title: S.pick(c.title), caption: S.pick(c.issuer), meta: certMeta(c) }; });
        var cur = cs[parseInt(a.getAttribute("data-lb"), 10)];
        S.lightbox(items, Math.max(0, items.map(function (x) { return x.src; }).indexOf(cur.img)), a);
      });
    });
  }
  function renderTrain() {
    var cats = window.TRAIN_CATS || [], flat = [];
    (window.TRAININGS || []).forEach(function (g) { g.items.forEach(function (x) { flat.push({ g: g.org, x: x, c: x.c }); }); });
    flat.sort(function (a, b) { return S.cmp(S.pick(a.x.t), S.pick(b.x.t)); });
    $("train-ct").textContent = flat.length;
    catBar($("train-filter"), cats, flat, trainKey, S.t("subTrain"), function (k) { trainKey = k; renderTrain(); });
    var list = flat.filter(function (o) { return trainKey === "all" || o.c === trainKey; });
    var imgs = list.filter(function (o) { return o.x.img; }).map(function (o) { return { src: o.x.img, title: S.pick(o.x.t), caption: o.g, meta: [[S.t("issued"), String(o.x.y)]] }; });
    $("train").innerHTML = list.map(function (o) {
      var x = o.x;
      var im = x.img
        ? '<a class="im" href="' + esc(S.safeUrl(x.img)) + '" data-tl="' + esc(x.img) + '" aria-label="' + esc(S.t("lbOpen") + ": " + S.pick(x.t)) + '"><img src="' + esc(S.safeUrl(x.img)) + '" alt="' + esc(S.pick(x.t)) + '" draggable="false" loading="lazy" data-fb="1" data-fb-cls="im" data-src="' + esc(x.img) + '" data-expected-src="' + esc(x.img) + '">' + "</a>"
        : '<div class="im ph">' + esc(S.t("photoMissing")) + "</div>";
      var lab = trainKey === "all" ? '<em class="catl">' + esc(catName(cats, x.c)) + "</em>" : "";
      return '<article class="cert train"><div class="pwrap">' + im + lab + '</div><div class="tx"><h4>' + esc(S.pick(x.t)) + "</h4><p>" + esc(o.g) + "</p><p>" + x.y + "</p></div></article>";
    }).join("");
    S.imgFallback($("train"));
    $("train").querySelectorAll("a[data-tl]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        var im = a.querySelector("img"); if (!im || !im.naturalWidth) return;
        e.preventDefault();
        S.lightbox(imgs, Math.max(0, imgs.map(function (x) { return x.src; }).indexOf(a.getAttribute("data-tl"))), a);
      });
    });
  }

  /* =============== KONTAK =============== */
  function renderContact() {
    var c = window.CONFIG.contact || {};
    $("pitch").textContent = S.t("ctPitch");
    var rows = [];
    if (c.email) rows.push([S.t("ctEmail"), "mailto:" + c.email, c.email]);
    if (c.whatsapp) rows.push([S.t("ctWa"), c.whatsapp, c.whatsappText || c.whatsapp]);
    if (c.linkedin) rows.push([S.t("ctLinkedin"), c.linkedin, c.linkedin.replace(/^https?:\/\/(www\.)?/, "")]);
    if (c.github) rows.push([S.t("ctGithub"), c.github, c.github.replace(/^https?:\/\/(www\.)?/, "")]);
    rows.push([S.t("ctCv"), S.cvUrl(), S.t("ctDl"), true]);
    rows.push([S.t("ctPortfolio"), S.pfUrl(), S.t("ctDl"), true]);
    function line(r) {
      var ext = /^https?:/.test(r[1]) ? ' target="_blank" rel="noopener noreferrer"' : "";
      return '<a class="crow" href="' + esc(S.safeUrl(r[1])) + '"' + ext + (r[3] ? " download" : "") + '><span class="cl">' + esc(r[0]) + '</span><span class="ca">' + esc(r[2]) + "</span></a>";
    }
    var left = rows.filter(function (r) { return !r[3]; }), right = rows.filter(function (r) { return r[3]; });
    $("contact-rows").innerHTML = '<div class="ccol">' + left.map(line).join("") + '</div><div class="ccol">' + right.map(line).join("") + "</div>";
  }

  function renderAll() {
    S.sortProjects();
    renderSpec(); renderAbout(); renderFilters(); renderTable(); renderArchive(); renderExp(); renderCerts(); renderTrain(); renderContact(); resetCap();
  }
  renderAll(); initAtlas();
  D.addEventListener("sheetchange", function (e) {
    if (e.detail.what === "lang") { S.closeLightbox(true); renderAll(); }
  });
})();
