/* common.js: bahasa, tema, escape, header/footer, peta (pabrik peta + kontrol), lightbox. Dipakai kedua halaman. */
(function () {
  var W = window, D = document;
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  var S = W.S = { lang: store("lang") === "en" ? "en" : "id", theme: store("theme") === "dark" ? "dark" : "light", store: store };

  S.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  /* hanya http(s), mailto, atau jalur relatif sederhana */
  S.safeUrl = function (u) {
    u = String(u || "").trim();
    if (/^(https?:|mailto:)/i.test(u)) return u;
    if (/^[A-Za-z0-9_\-.\/%]+$/.test(u) && u.indexOf("..") < 0) return u;
    return "#";
  };
  S.t = function (k) {
    var a = W.UI[S.lang] || {}, b = W.UI.id || {};
    return a[k] != null ? a[k] : (b[k] != null ? b[k] : "");
  };
  S.pick = function (o) { return o ? (typeof o === "string" ? o : (o[S.lang] != null ? o[S.lang] : o.id)) : ""; };
  S.pr = function (p) { return p[S.lang] || p.id; };
  /* urutan daftar: judul menurut bahasa aktif, A-Z (angka dibaca sebagai angka) */
  S.cmp = function (a, b) { return String(a).localeCompare(String(b), S.lang, { numeric: true, sensitivity: "base" }); };
  /* Atlas Proyek: tahun terbaru dulu; tahun sama: judul A-Z. Mengurutkan W.PROJECTS di tempat. */
  S.sortProjects = function () {
    W.PROJECTS.sort(function (a, b) { return (parseInt(b.year, 10) - parseInt(a.year, 10)) || S.cmp(S.pr(a).title, S.pr(b).title); });
  };
  /* bulan singkat Inggris -> Indonesia saat mode ID (Mei, Agu, Okt, Des berbeda) */
  S.mon = function (t) { return S.lang === "id" ? String(t).replace(/\b(May|Aug|Oct|Dec)\b/g, function (m) { return { May: "Mei", Aug: "Agu", Oct: "Okt", Dec: "Des" }[m]; }) : String(t); };
  S.pad = function (n) { return n < 10 ? "0" + n : String(n); };
  S.reduced = function () { return W.matchMedia && W.matchMedia("(prefers-reduced-motion: reduce)").matches; };
  S.cvUrl = function () { var c = (W.CONFIG && W.CONFIG.cv) || {}; return S.safeUrl(c[S.lang] || c.id || "assets/CV%20-%20Jariyan%20Arifudin.pdf"); };
  S.pfUrl = function () { var c = (W.CONFIG && W.CONFIG.portfolio) || {}; return S.safeUrl(c[S.lang] || c.id || "assets/Portfolio%20-%20Jariyan%20Arifudin.pdf"); };
  S.fire = function (what) { D.dispatchEvent(new CustomEvent("sheetchange", { detail: { what: what } })); };

  /* ---------- peta dasar: semua gratis, tanpa API key ---------- */
  S.basemaps = function () { return ["minimal", "topo", "sat"]; };
  S.tiles = function (kind) {
    var dark = S.theme === "dark";
    var osm = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
    if (kind === "topo") {
      return L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}", { maxZoom: 18,
        attribution: "Tiles &copy; Esri, HERE, Garmin, FAO, NOAA, USGS, " + osm });
    }
    if (kind === "sat") {
      return L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", { maxZoom: 18,
        attribution: "Tiles &copy; Esri, Maxar, Earthstar Geographics" });
    }
    return L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/" + (dark ? "World_Dark_Gray_Base" : "World_Light_Gray_Base") + "/MapServer/tile/{z}/{y}/{x}", { maxZoom: 16,
      attribution: "Tiles &copy; Esri, DeLorme, NAVTEQ" });
  };
  /* zoom pelan dan halus; durasi transisi diatur di CSS (.leaflet-zoom-anim) */
  S.mapOpts = { scrollWheelZoom: false, zoomSnap: 0.25, zoomDelta: 0.5, wheelPxPerZoomLevel: 320, wheelDebounceTime: 60, zoomAnimationThreshold: 8 };
  S.pinIcon = function () { return L.divIcon({ className: "", html: '<div class="pin"></div>', iconSize: [18, 18], iconAnchor: [9, 9], popupAnchor: [0, -12] }); };

  var RESET_SVG = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="M3 3v4h4M13 13V9H9M3.5 7A5 5 0 0 1 12 4.5M12.5 9A5 5 0 0 1 4 11.5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';

  /* Membuat peta dengan pilihan Simple/Topographic/Satellite + tombol atur ulang (ikon).
     opt.onReset: fungsi untuk menata ulang tampilan peta. Mengembalikan {map}. */
  S.createMap = function (el, opt) {
    opt = opt || {};
    var node = typeof el === "string" ? D.getElementById(el) : el;
    var map = L.map(el, Object.assign({}, S.mapOpts, { zoomControl: true, attributionControl: true }));
    map.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
    var api = { map: map, kind: "minimal", layer: null, box: null };
    api.setBase = function () {
      if (api.layer) map.removeLayer(api.layer);
      api.layer = S.tiles(api.kind).addTo(map);
    };
    api.render = function () {
      if (!api.box) return;
      var names = { minimal: S.t("bmMinimal"), topo: S.t("bmTopo"), sat: S.t("bmSat") };
      api.box.innerHTML = '<span class="seg" role="group" aria-label="' + S.esc(S.t("mapAria")) + '">' +
        S.basemaps().map(function (k) { return '<button type="button" data-bm="' + k + '" aria-pressed="' + (k === api.kind) + '">' + S.esc(names[k]) + "</button>"; }).join("") +
        '</span><button type="button" class="mc-reset" aria-label="' + S.esc(S.t("mapReset")) + '" title="' + S.esc(S.t("mapReset")) + '">' + RESET_SVG + "</button>";
      api.box.querySelectorAll("[data-bm]").forEach(function (b) {
        b.addEventListener("click", function () { api.kind = b.getAttribute("data-bm"); api.setBase(); api.render(); });
      });
      api.box.querySelector(".mc-reset").addEventListener("click", function () { if (opt.onReset) opt.onReset(); });
    };
    var Ctl = L.Control.extend({
      options: { position: "topright" },
      onAdd: function () {
        var box = L.DomUtil.create("div", "mapctl");
        L.DomEvent.disableClickPropagation(box); L.DomEvent.disableScrollPropagation(box);
        api.box = box; api.render(); return box;
      }
    });
    api.setBase(); new Ctl().addTo(map);
    map.on("click", function () { map.scrollWheelZoom.enable(); });
    var h = function (e) {
      if (!D.body.contains(node)) { D.removeEventListener("sheetchange", h); return; }
      if (e.detail.what === "theme") api.setBase();
      if (e.detail.what === "lang") api.render();
    };
    D.addEventListener("sheetchange", h);
    return api;
  };

  /* ---------- lightbox: gambar besar, keterangan di sisi kanan ---------- */
  var lb, lbs;
  S.lightbox = function (items, i, opener) {
    closeLb(true);
    lbs = { list: items, i: i, opener: opener };
    lb = D.createElement("div"); lb.className = "lb"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true");
    lb.innerHTML = '<div class="lb-bar"><span class="mono lb-n"></span><button type="button" class="lb-x">' + S.esc(S.t("lbClose")) + "</button></div>" +
      '<div class="lb-main"><div class="lb-stage"><button type="button" class="lb-a lb-p" aria-label="' + S.esc(S.t("lbPrev")) + '">&larr;</button><img alt=""><button type="button" class="lb-a lb-nx" aria-label="' + S.esc(S.t("lbNext")) + '">&rarr;</button></div>' +
      '<aside class="lb-side"><h3 class="lb-t"></h3><p class="lb-c"></p><dl class="lb-m"></dl></aside></div>';
    D.body.appendChild(lb); D.body.classList.add("noscroll");
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lb-stage") || e.target.classList.contains("lb-main")) closeLb(); });
    lb.querySelector(".lb-x").addEventListener("click", function () { closeLb(); });
    lb.querySelector(".lb-p").addEventListener("click", function () { stepLb(-1); });
    lb.querySelector(".lb-nx").addEventListener("click", function () { stepLb(1); });
    D.addEventListener("keydown", lbKey);
    showLb(); lb.querySelector(".lb-x").focus();
  };
  function showLb() {
    var f = lbs.list[lbs.i], im = lb.querySelector("img");
    im.src = S.safeUrl(f.src); im.alt = f.title || f.caption || "";
    lb.querySelector(".lb-t").textContent = f.title || "";
    lb.querySelector(".lb-t").hidden = !f.title;
    lb.querySelector(".lb-c").textContent = f.caption || "";
    lb.querySelector(".lb-m").innerHTML = (f.meta || []).map(function (m) { return "<div><dt>" + S.esc(m[0]) + "</dt><dd>" + (m[2] ? '<a href="' + S.esc(S.safeUrl(m[2])) + '" target="_blank" rel="noopener noreferrer">' + S.esc(m[1]) + "</a>" : S.esc(m[1])) + "</dd></div>"; }).join("");
    lb.querySelector(".lb-n").textContent = S.pad(lbs.i + 1) + " / " + S.pad(lbs.list.length);
    var many = lbs.list.length > 1;
    lb.querySelector(".lb-p").hidden = !many; lb.querySelector(".lb-nx").hidden = !many;
  }
  function stepLb(d) { var n = lbs.list.length; lbs.i = (lbs.i + d + n) % n; showLb(); }
  function lbKey(e) {
    if (!lb) return;
    if (e.key === "Escape") closeLb();
    else if (e.key === "ArrowLeft") stepLb(-1);
    else if (e.key === "ArrowRight") stepLb(1);
    else if (e.key === "Tab") {
      var f = lb.querySelectorAll("button:not([hidden])"); if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && D.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && D.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }
  function closeLb(quiet) {
    if (!lb) return;
    D.removeEventListener("keydown", lbKey); lb.remove(); lb = null; D.body.classList.remove("noscroll");
    if (!quiet && lbs && lbs.opener && D.body.contains(lbs.opener)) lbs.opener.focus();
  }
  S.closeLightbox = closeLb;

  /* gambar gagal dimuat: ganti dengan kotak placeholder */
  S.imgFallback = function (root, textKey) {
    root.querySelectorAll("img[data-fb]").forEach(function (im) {
      im.addEventListener("error", function () {
        var d = D.createElement("div"); d.className = (im.getAttribute("data-fb-cls") || "") + " ph";
        d.textContent = S.t(textKey || "photoMissing") + "\n" + (im.getAttribute("data-src") || "");
        d.setAttribute("data-expected-src", im.getAttribute("data-src") || "");
        var host = im.closest("a[data-lb]") || im; host.replaceWith(d);
      });
    });
  };

  /* ---------- header ---------- */
  var SUN = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M3.4 12.6l1.4-1.4M11.2 4.8l1.4-1.4" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>';
  var MOON = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="M13 9.6A5.6 5.6 0 0 1 6.4 3 5.6 5.6 0 1 0 13 9.6z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="miter"/></svg>';
  function themeRadios() {
    function opt(v, title, icon) {
      return '<label class="tr" title="' + S.esc(title) + '"><input type="radio" name="theme" value="' + v + '" aria-label="' + S.esc(title) + '" title="' + S.esc(title) + '"' + (S.theme === v ? " checked" : "") + ">" + icon + "</label>";
    }
    return '<span class="theme-rg" role="radiogroup" aria-label="' + S.esc(S.t("themeAria")) + '">' + opt("light", S.t("themeLightTitle"), SUN) + opt("dark", S.t("themeDarkTitle"), MOON) + "</span>";
  }
  function renderHeader() {
    var h = D.getElementById("site-header");
    if (!h) return;
    var wasOpen = h.classList.contains("menu-open");
    var langBtns = ["id", "en"].map(function (l) {
      return '<button type="button" data-lang="' + l + '" aria-pressed="' + (S.lang === l) + '">' + l.toUpperCase() + "</button>";
    }).join("");
    h.className = "hdr" + (D.getElementById("projects") ? " stick" : "") + (wasOpen ? " menu-open" : "");
    h.innerHTML =
      '<a class="brand" href="index.html"><i class="sq"></i><span class="bn-full">Jariyan Arifudin</span><span class="bn-ini">JA</span></a>' +
      '<div class="hdr-r" id="hdr-menu">' +
      '<nav aria-label="Menu">' +
      '<a href="index.html#about">' + S.esc(S.t("navAbout")) + "</a>" +
      '<a href="index.html#projects">' + S.esc(S.t("navProjects")) + "</a>" +
      '<a href="index.html#experience">' + S.esc(S.t("navExperience")) + "</a>" +
      '<a href="index.html#certs">' + S.esc(S.t("navCert")) + "</a></nav>" +
      '<a class="cv" href="' + S.esc(S.cvUrl()) + '" download>' + S.esc(S.t("navCvShort")) + "</a></div>" +
      '<div class="hdr-tools"><span class="seg" role="group" aria-label="' + S.esc(S.t("langAria")) + '">' + langBtns + "</span>" +
      themeRadios() + "</div>" +
      '<a class="hire" href="index.html#contact">' + S.esc(S.t("navHire")) + "</a>" +
      '<button type="button" class="menu-btn" id="menu-btn" aria-label="' + S.esc(S.t("menuAria")) + '" aria-expanded="' + wasOpen + '" aria-controls="hdr-menu"><i></i><i></i><i></i></button>';
    h.querySelectorAll("[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () { S.setLang(b.getAttribute("data-lang")); });
    });
    h.querySelectorAll('input[name="theme"]').forEach(function (r) {
      r.addEventListener("change", function () {
        S.setTheme(r.value);
        var c = D.querySelector('#site-header input[name="theme"]:checked'); if (c) c.focus();
      });
    });
    var mb = h.querySelector("#menu-btn");
    function toggle(open) { h.classList.toggle("menu-open", open); mb.setAttribute("aria-expanded", open); }
    mb.addEventListener("click", function (e) { e.stopPropagation(); toggle(!h.classList.contains("menu-open")); });
    h.querySelectorAll("#hdr-menu a").forEach(function (a) { a.addEventListener("click", function () { toggle(false); }); });
    h.addEventListener("keydown", function (e) { if (e.key === "Escape") { toggle(false); mb.focus(); } });
  }
  /* klik di luar menu menutup menu (dipasang sekali) */
  D.addEventListener("click", function (e) {
    var h = D.getElementById("site-header");
    if (!h || !h.classList.contains("menu-open")) return;
    var menu = D.getElementById("hdr-menu");
    if (menu && menu.contains(e.target)) return;
    h.classList.remove("menu-open");
    var mb = D.getElementById("menu-btn"); if (mb) mb.setAttribute("aria-expanded", "false");
  });

  function renderFooter() {
    var f = D.getElementById("site-footer");
    if (f) f.textContent = S.t("footer").replace("{yr}", new Date().getFullYear());
  }
  S.applyI18n = function () {
    D.documentElement.lang = S.lang;
    D.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = S.t(el.getAttribute("data-i18n")); });
    D.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var kv = pair.split(":"); el.setAttribute(kv[0], S.t(kv[1]));
      });
    });
    var m = D.querySelector('meta[name="description"]');
    if (m && D.body.getAttribute("data-page") !== "project") m.setAttribute("content", S.t("metaDesc"));
    if (D.getElementById("projects")) {
      D.title = S.t("pageTitle");
      [["og:title", S.t("pageTitle")], ["og:description", S.t("metaDesc")]].forEach(function (x) {
        var el = D.querySelector('meta[property="' + x[0] + '"]'); if (el) el.setAttribute("content", x[1]);
      });
    }
  };
  S.setLang = function (l) {
    if (l !== "id" && l !== "en") return;
    S.lang = l; store("lang", l);
    renderHeader(); renderFooter(); S.applyI18n(); S.fire("lang");
  };
  S.setTheme = function (t) {
    S.theme = t === "dark" ? "dark" : "light"; store("theme", S.theme);
    D.documentElement.setAttribute("data-theme", S.theme);
    renderHeader(); S.fire("theme");
  };
  S.init = function () {
    D.documentElement.setAttribute("data-theme", S.theme);
    renderHeader(); renderFooter(); S.applyI18n();
  };
  S.init();
})();
