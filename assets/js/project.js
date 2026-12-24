/* project.js: halaman proyek, dirender dari window.PROJECTS (?p=slug). */
(function () {
  var D = document, esc = S.esc, P = window.PROJECTS, app = D.getElementById("app"), pm;
  var slug = new URLSearchParams(location.search).get("p");
  var idx = -1;
  function locate() { S.sortProjects(); idx = -1; P.forEach(function (p, i) { if (p.slug === slug) idx = i; }); }

  function ent(n, title, body, cls) { return '<section class="ent' + (cls ? " " + cls : "") + '" aria-labelledby="e' + n + '"><div class="n">' + S.pad(n) + '</div><h2 id="e' + n + '">' + esc(title) + "</h2>" + body + "</section>"; }
  function para(t) { return t ? "<p>" + esc(t) + "</p>" : ""; }

  /* tabel parameter tanpa baris judul kolom */
  function table(t) {
    if (!t || !t.rows) return "";
    return '<div class="tw"><table class="dt"><caption>' + esc(t.caption) + "</caption>" +
      (t.head && t.head.length > 2 ? "<thead><tr>" + t.head.map(function (h) { return '<th scope="col">' + esc(h) + "</th>"; }).join("") + "</tr></thead>" : "") + "<tbody>" +
      t.rows.map(function (r) { return "<tr>" + r.map(function (c, i) { return i === 0 ? "<th scope='row'>" + esc(c) + "</th>" : "<td>" + esc(c) + "</td>"; }).join("") + "</tr>"; }).join("") +
      "</tbody></table></div>";
  }

  function photos(p) {
    var ph = p.photos || [], h = "";
    if (ph.length) {
      h = ph.map(function (f, i) {
        var cap = S.pick(f.caption), src = S.safeUrl(f.src);
        return '<figure><a class="pi" href="' + esc(src) + '" data-lb="' + i + '" aria-label="' + esc(S.t("lbOpen") + ": " + cap) + '"><img src="' + esc(src) + '" alt="' + esc(cap) + '" loading="lazy" data-fb="1" data-fb-cls="pi" data-src="' + esc(f.src) + '"></a><figcaption>' +
          esc((S.lang === "en" ? "Fig. " : "Gbr. ") + (i + 1) + ": " + cap) + "</figcaption></figure>";
      }).join("");
    } else {
      h = (S.t("docSlots") || []).map(function (s) {
        return '<figure><div class="pi ph">' + esc(s.label) + "</div><figcaption>" + esc(s.caption) + "</figcaption></figure>";
      }).join("");
    }
    return '<div class="photos">' + h + "</div>";
  }

  function compare(p) {
    var c = p.compare;
    if (!c || !c.a || !c.b || !c.a.src || !c.b.src) return "";
    return '<h3 class="lbl" style="margin-top:20px">' + esc(S.t("cmpTitle")) + ": " + esc(S.t("cmpHint")) + '</h3><div class="cmp" id="cmp">' +
      '<img src="' + esc(S.safeUrl(c.b.src)) + '" alt="' + esc(S.pick(c.b.label)) + '">' +
      '<img class="top" src="' + esc(S.safeUrl(c.a.src)) + '" alt="' + esc(S.pick(c.a.label)) + '">' +
      '<span class="tg a lbl">' + esc(S.pick(c.a.label)) + '</span><span class="tg b lbl">' + esc(S.pick(c.b.label)) + "</span>" +
      '<input type="range" min="0" max="100" value="50" aria-label="' + esc(S.t("cmpRange")) + '"><span class="ln"></span></div>';
  }

  function render() {
    locate();
    if (pm) { pm.map.remove(); pm = null; }
    if (idx < 0) {
      D.title = S.t("notFound") + " | Jariyan Arifudin";
      app.innerHTML = '<div class="nf"><h1 class="mono">' + esc(S.t("notFound")) + '</h1><p style="margin-top:16px"><a class="btn" href="index.html#projects">' + esc(S.t("backAll")) + "</a></p></div>";
      return;
    }
    var p = P[idx], d = S.pr(p);
    D.title = d.title + " | Jariyan Arifudin";
    var md = D.querySelector('meta[name="description"]'); if (md) md.setAttribute("content", d.summary);
    [["og:title", d.title], ["og:description", d.summary]].forEach(function (x) { var el = D.querySelector('meta[property="' + x[0] + '"]'); if (el) el.setAttribute("content", x[1]); });

    var meta = (d.meta || []).map(function (m) { return "<div><b>" + esc(m[0]) + '</b><span class="lbl mono">' + esc(m[1]) + "</span></div>"; }).join("");
    /* Context, Location, Tools dalam satu sel */
    var info = '<div class="wide kv">' +
      '<div><dt class="lbl mono">' + esc(S.t("cellCtx")) + "</dt><dd>" + esc(d.context) + "</dd></div>" +
      '<div><dt class="lbl mono">' + esc(S.t("cellLoc")) + "</dt><dd>" + esc(d.place) + "</dd></div>" +
      '<div><dt class="lbl mono">' + esc(S.t("cellTools")) + "</dt><dd>" + esc((p.tools || []).join(", ")) + "</dd></div></div>" +
      '<div class="wide"><dt class="lbl mono">' + esc(S.t("cellRole")) + "</dt><dd>" + esc(d.role) + "</dd></div>";
    var capTxt = S.t("figLoc").replace("{place}", d.place).replace("{approx}", "");

    var result = para(d.result) + table(d.rtable) +
      ((d.points && d.points.length) ? '<ul class="pts">' + d.points.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "") +
      (d.limits ? '<div class="note"><span class="lbl mono">' + esc(S.t("limitsLabel")) + "</span>" + esc(d.limits) + "</div>" : "");

    var links = (p.links || []).map(function (l) {
      return '<a class="btn" href="' + esc(S.safeUrl(l.url)) + '" target="_blank" rel="noopener noreferrer">' + esc(S.pick(l.label)) + " &nearr;</a>";
    }).join("");

    /* pager ringkas: satu baris, judul dipotong */
    var prev = P[idx - 1], next = P[idx + 1];
    var pager = '<nav class="pager" aria-label="' + esc(S.t("projPrefix")) + '">' +
      (prev ? '<a href="project.html?p=' + encodeURIComponent(prev.slug) + '" title="' + esc(S.t("pagerPrev")) + '"><span class="ar">&larr;</span><span class="t">' + esc(S.pr(prev).title) + "</span></a>" : "<span></span>") +
      (next ? '<a href="project.html?p=' + encodeURIComponent(next.slug) + '" title="' + esc(S.t("pagerNext")) + '"><span class="t">' + esc(S.pr(next).title) + '</span><span class="ar">&rarr;</span></a>' : "<span></span>") + "</nav>";

    app.innerHTML =
      '<div class="pbar"><a href="index.html#projects">' + esc(S.t("backAll")) + '</a><span class="mono">' + S.pad(idx + 1) + " / " + S.pad(P.length) + "</span></div>" +
      '<div class="ph1"><h1>' + esc(d.title) + '</h1><p class="sum">' + esc(d.summary) + "</p></div>" +
      '<div class="ptop"><figure class="pmapbox"><div id="pmap" role="region" aria-label="' + esc(capTxt) + '"></div><figcaption class="cap">' + esc(capTxt) + "</figcaption></figure>" +
      '<div class="pinfo"><dl class="cells">' + info + "</dl>" + (meta ? '<div class="keys" aria-label="' + esc(S.t("keyNumbers")) + '">' + meta + "</div>" : "") + "</div></div>" +
      '<div class="pz">' +
      ent(1, S.t("secProblem"), para(d.problem)) +
      ent(3, S.t("secMethod"), para(d.method)) +
      ent(2, S.t("secData"), para(d.data) + table(d.table)) +
      ent(4, S.t("secResult"), result + compare(p)) +
      ent(5, p.docLabel ? S.pick(p.docLabel) : S.t("secPhotos"), photos(p), "full") + "</div>" +
      (links ? '<div class="links">' + links + "</div>" : "") + pager;

    bind(p);
    initMap(p);
  }

  function bind(p) {
    S.imgFallback(app);
    app.querySelectorAll("a[data-lb]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        var im = a.querySelector("img");
        if (!im || !im.complete || !im.naturalWidth) return;
        e.preventDefault();
        var items = (p.photos || []).map(function (f) { return { src: f.src, caption: S.pick(f.caption), title: "" }; });
        S.lightbox(items, parseInt(a.getAttribute("data-lb"), 10), a);
      });
    });
    var cmp = D.getElementById("cmp");
    if (cmp) cmp.querySelector("input").addEventListener("input", function (e) { cmp.style.setProperty("--pos", e.target.value + "%"); });
  }

  function initMap(p) {
    var el = D.getElementById("pmap");
    if (!el || typeof L === "undefined") return;
    var home = function () { pm.map.setView([p.lat, p.lng], 9, { animate: !S.reduced() }); };
    pm = S.createMap(el, { onReset: home });
    pm.map.setView([p.lat, p.lng], 9);
    L.marker([p.lat, p.lng], { icon: S.pinIcon(), keyboard: false, interactive: false }).addTo(pm.map);
  }

  render();
  D.addEventListener("sheetchange", function (e) {
    if (e.detail.what === "lang") { S.closeLightbox(true); render(); }
  });
})();
