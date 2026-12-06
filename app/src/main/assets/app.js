/* Fatah TV — UI logic: profiles, pages, remote (D-pad) navigation, player. */
(function () {
  "use strict";

  // ---------- Bridge (falls back to a mock when opened in a normal browser) ----------
  var B = window.Fatah || {
    isInstalled: function () { return true; },
    launch: function (p) { console.log("launch", p); return true; },
    openYouTube: function (u) { console.log("yt", u); return true; },
    keepAwake: function () {}, exitApp: function () {}
  };

  var $ = function (s) { return document.querySelector(s); };

  // Scale the 1920x1080 design to whatever size the TV's browser engine reports.
  function fit() {
    var z = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    document.body.style.zoom = z;
  }
  fit(); window.addEventListener("resize", fit);
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  var PROFILES = [
    { id: "fateh", n: "Fateh", c: "#d4af37", kids: false },
    { id: "family", n: "Family", c: "#5dade2", kids: false },
    { id: "kids", n: "Kids", c: "#f5b041", kids: true }
  ];
  var profile = null;

  function toast(t) {
    var el = $("#toast"); el.textContent = t; el.style.display = "block";
    clearTimeout(toast._t); toast._t = setTimeout(function () { el.style.display = "none"; }, 3000);
  }

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  // ---------- Apps ----------
  function installedApps() {
    var list = (window.APPS || []).filter(function (a) {
      try { return B.isInstalled(a.p); } catch (e) { return false; }
    });
    if (profile && profile.kids) {
      list = list.filter(function (a) { return ["YouTube", "Disney+", "Shahid"].indexOf(a.n) >= 0; });
    }
    return list;
  }

  function appTile(a) {
    var b = el("button", "app f", a.n + "<small>Open</small>");
    b.style.background = "linear-gradient(135deg," + a.c + ", #000000aa)";
    b.onclick = function () { if (!B.launch(a.p)) toast(a.n + " is not installed"); };
    return b;
  }

  // ---------- Live TV ----------
  function ytUrl(ch) {
    if (ch.yt) return "https://www.youtube.com/channel/" + ch.yt + "/live";
    return "https://www.youtube.com/results?search_query=" + encodeURIComponent(ch.q || ch.n + " live");
  }

  function openChannel(ch) {
    if (ch.hls) {
      play({ title: ch.n, sub: "Live · " + ch.a, url: ch.hls, live: true, fallback: ytUrl(ch) });
    } else {
      toast("Opening " + ch.n + " in YouTube…");
      B.openYouTube(ytUrl(ch));
    }
  }

  function chTile(ch) {
    var how = ch.hls ? '<span class="live">LIVE</span>Plays in Fateh' : "Opens in YouTube";
    var b = el("button", "ch f",
      '<div><div class="nm">' + ch.n + '</div><div class="ar">' + ch.a + '</div></div><div class="tag">' + how + "</div>");
    b.style.setProperty("--c", ch.c);
    b.onclick = function () { openChannel(ch); };
    return b;
  }

  function channelsFor() {
    var all = window.CHANNELS || [];
    if (profile && profile.kids) return all.filter(function (c) { return /Kids|Quran/.test(c.n); });
    return all;
  }

  // ---------- Movies ----------
  function moviesFor() {
    var all = window.MOVIES || [];
    if (profile && profile.kids) return all.filter(function (m) { return m.cat.indexOf("Animation") >= 0; });
    return all;
  }

  function posterBg(m) {
    var g = "linear-gradient(135deg," + (m.c1 || "#1e7a55") + " 0%," + (m.c2 || "#0b1a14") + " 100%)";
    return (m.img ? "url('" + m.img + "') center/cover no-repeat, " : "") + g;
  }

  function progressKey() { return "cw_" + (profile ? profile.id : "x"); }

  function mvCard(m) {
    var b = el("button", "mv f", '<div class="big">' + m.t + '</div><div class="cap"><small>" + m.y + " · " + m.d + "</small></div>");
    b.style.background = posterBg(m);
    var cw = store.get(progressKey(), {})[m.id];
    if (cw && cw.dur) {
      var bar = el("div", "bar"); bar.style.width = Math.min(100, (cw.t / cw.dur) * 100) + "%"; b.appendChild(bar);
    }
    b.onclick = function () { openDetail(m); };
    return b;
  }

  // ---------- Render ----------
  function render() {
    var apps = installedApps();
    var ha = $("#homeApps"); ha.innerHTML = ""; apps.slice(0, 8).forEach(function (a) { ha.appendChild(appTile(a)); });
    var aa = $("#allApps"); aa.innerHTML = ""; apps.forEach(function (a) { var t = appTile(a); t.style.flex = "none"; t.style.width = "100%"; aa.appendChild(t); });

    var chs = channelsFor();
    var hl = $("#homeLive"); hl.innerHTML = "";
    chs.slice(0, 6).forEach(function (c) { var t = chTile(c); t.style.flex = "0 0 360px"; hl.appendChild(t); });
    var ln = $("#liveNews"); ln.innerHTML = ""; var ly = $("#liveYT"); ly.innerHTML = "";
    chs.forEach(function (c) { (c.g === "news" ? ln : ly).appendChild(chTile(c)); });

    var mv = moviesFor();
    var hm = $("#homeMovies"); hm.innerHTML = ""; mv.slice(0, 6).forEach(function (m) { hm.appendChild(mvCard(m)); });

    var cw = store.get(progressKey(), {});
    var cwList = mv.filter(function (m) { var p = cw[m.id]; return p && p.t > 20 && p.t < p.dur - 20; });
    var hc = $("#homeCW"); hc.innerHTML = ""; cwList.forEach(function (m) { hc.appendChild(mvCard(m)); });
    $("#cwTitle").style.display = cwList.length ? "block" : "none";

    var rows = $("#movieRows"); rows.innerHTML = "";
    (window.MOVIE_ROWS || []).forEach(function (cat) {
      var items = mv.filter(function (m) { return m.cat.indexOf(cat) >= 0; });
      if (!items.length) return;
      rows.appendChild(el("h2", null, cat));
      var r = el("div", "row"); items.forEach(function (m) { r.appendChild(mvCard(m)); }); rows.appendChild(r);
    });
  }

  // ---------- Pages ----------
  var currentPage = "home";
  function showPage(id) {
    currentPage = id;
    document.querySelectorAll(".page").forEach(function (p) { p.classList.toggle("on", p.id === id); });
    document.querySelectorAll("#nav button").forEach(function (b) { b.classList.toggle("on", b.dataset.p === id); });
    $("#" + id).scrollTop = 0;
  }
  document.querySelectorAll("#nav button").forEach(function (b) {
    b.onclick = function () { showPage(b.dataset.p); var first = firstIn("#" + b.dataset.p); if (first) focusEl(first); };
  });

  // ---------- Detail ----------
  var detailMovie = null;
  function openDetail(m) {
    detailMovie = m;
    $("#detail").style.background = posterBg(m);
    $("#dTitle").textContent = m.t;
    $("#dMeta").textContent = m.y + "  ·  " + m.d + "  ·  " + m.cat.join(", ");
    $("#dDesc").textContent = m.s;
    $("#dLic").textContent = m.lic;
    var cw = store.get(progressKey(), {})[m.id];
    $("#dPlay").textContent = cw && cw.t > 20 && cw.t < cw.dur - 20 ? "▶ Resume" : "▶ Play";
    $("#detail").classList.add("on");
    focusEl($("#dPlay"));
  }
  function closeDetail() { $("#detail").classList.remove("on"); detailMovie = null; render(); focusEl(firstIn("#" + currentPage)); }
  $("#dBack").onclick = closeDetail;
  $("#dPlay").onclick = function () {
    var m = detailMovie; if (!m) return;
    var cw = store.get(progressKey(), {})[m.id];
    play({ title: m.t, sub: m.y + " · " + m.d, url: m.u, id: m.id, start: cw && cw.t < cw.dur - 20 ? cw.t : 0 });
  };

  // ---------- Player ----------
  var V = $("#video"), hls = null, cur = null, osdT = null, watchdog = null;

  function showOsd() {
    var o = $("#osd"); o.style.opacity = 1; clearTimeout(osdT);
    osdT = setTimeout(function () { if (!V.paused) o.style.opacity = 0; }, 4000);
  }
  function msg(t) { var m = $("#msg"); if (t) { m.textContent = t; m.style.display = "block"; } else m.style.display = "none"; }

  function fail() {
    if (!cur) return;
    if (cur.fallback) {
      var fb = cur.fallback; closePlayer();
      toast("Live stream unavailable — opening the official YouTube channel");
      B.openYouTube(fb);
    } else { msg("This video can't be played right now."); }
  }

  function play(item) {
    cur = item; msg("Loading…");
    $("#pTitle").textContent = item.title; $("#pSub").textContent = item.sub || "";
    $("#prog").style.display = item.live ? "none" : "block";
    $("#player").classList.add("on"); B.keepAwake(true); showOsd();
    if (hls) { hls.destroy(); hls = null; }
    var isHls = /\.m3u8(\?|$)/.test(item.url);
    if (isHls && window.Hls && Hls.isSupported()) {
      hls = new Hls({ lowLatencyMode: !!item.live });
      hls.on(Hls.Events.ERROR, function (e, d) { if (d.fatal) fail(); });
      hls.loadSource(item.url); hls.attachMedia(V);
    } else {
      V.src = item.url;
    }
    V.onloadedmetadata = function () { if (item.start) V.currentTime = item.start; };
    V.onplaying = function () { msg(null); clearTimeout(watchdog); };
    V.onerror = fail;
    V.play().catch(function () {});
    clearTimeout(watchdog);
    watchdog = setTimeout(function () { if (cur && V.readyState < 3) fail(); }, 15000);
  }

  function saveProgress() {
    if (!cur || cur.live || !cur.id || !V.duration) return;
    var all = store.get(progressKey(), {});
    all[cur.id] = { t: V.currentTime, dur: V.duration };
    store.set(progressKey(), all);
  }
  V.ontimeupdate = function () {
    if (cur && !cur.live && V.duration) $("#prog i").style.width = (V.currentTime / V.duration * 100) + "%";
    if (!V._s || Date.now() - V._s > 5000) { V._s = Date.now(); saveProgress(); }
  };
  V.onended = function () { saveProgress(); closePlayer(); };

  function closePlayer() {
    saveProgress();
    clearTimeout(watchdog);
    if (hls) { hls.destroy(); hls = null; }
    V.pause(); V.removeAttribute("src"); V.load();
    $("#player").classList.remove("on"); msg(null); B.keepAwake(false);
    var wasMovie = cur && !cur.live; cur = null;
    if (wasMovie && detailMovie) { focusEl($("#dPlay")); } else { render(); focusEl(firstIn("#" + currentPage)); }
  }

  function playerKey(k) {
    showOsd();
    if (k === "Enter" || k === "playpause") { V.paused ? V.play() : V.pause(); }
    else if (k === "play") V.play();
    else if (k === "pause") V.pause();
    else if (!cur.live && (k === "ArrowRight" || k === "ff")) V.currentTime = Math.min(V.duration || 0, V.currentTime + 10);
    else if (!cur.live && (k === "ArrowLeft" || k === "rw")) V.currentTime = Math.max(0, V.currentTime - 10);
  }
  window.fatahMedia = function (k) { if (cur) playerKey(k); };

  // ---------- Remote / D-pad navigation ----------
  function visible(e) {
    if (!e.offsetParent && getComputedStyle(e).position !== "fixed") return false;
    var r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0;
  }
  function scope() {
    if ($("#login").style.display !== "none") return [$("#login")];
    if ($("#detail").classList.contains("on")) return [$("#detail")];
    return [$("header"), $("#" + currentPage)];
  }
  function focusables() {
    var out = [];
    scope().forEach(function (s) { s.querySelectorAll(".f").forEach(function (e) { if (visible(e)) out.push(e); }); });
    return out;
  }
  function firstIn(sel) { var s = $(sel); if (!s) return null; var l = s.querySelectorAll(".f"); for (var i = 0; i < l.length; i++) if (visible(l[i])) return l[i]; return null; }
  function focusEl(e) {
    if (!e) return;
    e.focus({ preventScroll: true });
    var row = e.parentElement;
    if (row && row.classList.contains("row")) {
      var rl = row.getBoundingClientRect(), r = e.getBoundingClientRect();
      if (r.right > rl.right - 40) row.scrollLeft += r.right - rl.right + 80;
      if (r.left < rl.left + 40) row.scrollLeft -= rl.left - r.left + 80;
    }
    var page = e.closest(".page, #detail");
    if (page && page.classList.contains("page")) {
      var pr = page.getBoundingClientRect(), er = e.getBoundingClientRect();
      if (er.bottom > pr.bottom - 40) page.scrollTop += er.bottom - pr.bottom + 120;
      if (er.top < pr.top + 20) page.scrollTop -= pr.top - er.top + 120;
    }
  }
  function move(dir) {
    var els = focusables(); if (!els.length) return;
    var c = document.activeElement;
    if (els.indexOf(c) < 0) { focusEl(els[0]); return; }
    var r = c.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var best = null, bs = Infinity;
    els.forEach(function (e) {
      if (e === c) return;
      var q = e.getBoundingClientRect(), ex = q.left + q.width / 2, ey = q.top + q.height / 2;
      var dx = ex - cx, dy = ey - cy, s;
      if (dir === "ArrowRight") { if (q.left < r.right - 5) return; s = dx + Math.abs(dy) * 3; }
      else if (dir === "ArrowLeft") { if (q.right > r.left + 5) return; s = -dx + Math.abs(dy) * 3; }
      else if (dir === "ArrowDown") { if (q.top < r.bottom - 5) return; s = dy + Math.abs(q.left - r.left) * 0.4; }
      else { if (q.bottom > r.top + 5) return; s = -dy + Math.abs(q.left - r.left) * 0.4; }
      if (s < bs) { bs = s; best = e; }
    });
    // Moving up from the page into the top menu lands on the current tab.
    if (best && dir === "ArrowUp" && best.parentElement && best.parentElement.id === "nav" && !c.closest("header")) {
      best = document.querySelector("#nav button.on") || best;
    }
    if (best) focusEl(best);
  }

  document.addEventListener("keydown", function (ev) {
    var k = ev.key;
    if (k === "Unidentified" && ev.keyCode === 23) k = "Enter";
    if (cur) {
      if (["Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " "].indexOf(k) >= 0) {
        ev.preventDefault(); playerKey(k === " " ? "Enter" : k);
      }
      return;
    }
    if (/^Arrow/.test(k)) { ev.preventDefault(); move(k); }
    else if (k === "Enter") {
      var a = document.activeElement;
      if (a && a.classList.contains("f")) { ev.preventDefault(); a.click(); }
    }
  });

  // Back button (called from Android). Return true when handled inside Fateh.
  window.fatahBack = function () {
    if (cur) { closePlayer(); return true; }
    if ($("#detail").classList.contains("on")) { closeDetail(); return true; }
    if ($("#login").style.display === "none" && currentPage !== "home") {
      showPage("home"); focusEl($("#nav button")); return true;
    }
    if ($("#login").style.display === "none") { showLogin(); return true; }
    return false;
  };
  window.fatahResume = function () { if (!cur) render(); };

  // ---------- Profiles ----------
  function showLogin() {
    var box = $("#profiles"); box.innerHTML = "";
    PROFILES.forEach(function (p) {
      var b = el("button", "prof f", '<div class="av" style="background:' + p.c + '">' + p.n[0] + "</div>" + p.n);
      b.onclick = function () { choose(p); };
      box.appendChild(b);
    });
    $("#login").style.display = "flex";
    var last = store.get("profile", "fateh"), idx = 0;
    PROFILES.forEach(function (p, i) { if (p.id === last) idx = i; });
    focusEl(box.children[idx]);
  }
  function choose(p) {
    profile = p; store.set("profile", p.id);
    $("#login").style.display = "none";
    $("#hello").textContent = p.n;
    var h = new Date().getHours();
    var g = h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
    $("#greet").innerHTML = g + ", <b>" + p.n + "</b>";
    render(); showPage("home");
    focusEl(firstIn("#homeApps") || $("#nav button"));
  }

  // ---------- Clock & weather (Amman) ----------
  function tick() {
    var d = new Date();
    $("#clock").textContent = ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2);
  }
  var WX = { 0: "Clear", 1: "Mostly clear", 2: "Partly cloudy", 3: "Cloudy", 45: "Fog", 48: "Fog", 51: "Drizzle", 53: "Drizzle", 55: "Drizzle",
    61: "Rain", 63: "Rain", 65: "Heavy rain", 71: "Snow", 73: "Snow", 75: "Snow", 80: "Showers", 81: "Showers", 82: "Showers", 95: "Storm" };
  function weather() {
    fetch("https://api.open-meteo.com/v1/forecast?latitude=31.95&longitude=35.93&current=temperature_2m,weather_code&timezone=auto")
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var c = j.current; $("#wx").textContent = "Amman · " + Math.round(c.temperature_2m) + "°C · " + (WX[c.weather_code] || "");
      }).catch(function () {});
  }

  tick(); setInterval(tick, 10000);
  weather(); setInterval(weather, 30 * 60 * 1000);
  showLogin();
})();
