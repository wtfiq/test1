(() => {
  "use strict";
  const S = window.SITE, $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const mobile = matchMedia("(max-width:1023px)"), calm = matchMedia("(prefers-reduced-motion:reduce)");
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
  const pad = n => String(n).padStart(2, "0");
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const rng = seed => () => { seed = seed + 0x6d2b79f5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">${d}</svg>`;
  const ICON = {
    person: svg('<circle cx="12" cy="8" r="4"/><path d="M4 20c1-4 4-5.500 8-5.500s7 1.500 8 5.500"/>'),
    chat: svg('<path d="M4 20l1.300-4A8 8 0 1 1 8 18.900z"/>'),
    dots: svg([6, 12, 18].flatMap(x => [6, 12, 18].map(y => `<circle cx="${x}" cy="${y}" r=".7" fill="currentColor"/>`)).join("")),
    close: svg('<path d="M6 6l12 12M18 6L6 18"/>'), next: svg('<path d="M4 12h16M13 5l7 7-7 7"/>'), back: svg('<path d="M20 12H4M11 5l-7 7 7 7"/>'),
    mail: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 8l9 6 9-6"/>'),
    github: svg('<path d="M8 6l-6 6 6 6M16 6l6 6-6 6"/>'),
    linkedin: svg('<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v6M8 7.500v.1M12 17v-6M12 14c0-4 4.500-4 4.500 0v3"/>'),
    instagram: svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7v.1"/>'),
    link: svg('<path d="M6 18L18 6M8 6h10v10"/>'),
  };
  const ARROW = '<svg class="arrow" viewBox="0 0 10 10" fill="none" stroke="currentColor" aria-hidden="true"><path d="M1 9L9 1M2 1h7v7"/></svg>';
  const ext = (url, label, cls = "") => `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}${ARROW}</a>`;

  // Generated artwork, used wherever content.js has no image.
  const art = seed => {
    const r = rng(seed * 7919 + 13), h = 165 + Math.floor(r() * 110), kind = seed % 4, W = 1200, H = 900;
    const c = (l, s = 55) => `hsl(${h} ${s}% ${l}%)`, line = (x1, y1, x2, y2, l, w = 2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c(l)}" stroke-width="${w}"/>`;
    const node = (x, y, s, l) => `<rect x="${x - s}" y="${y - s}" width="${s * 2}" height="${s * 2}" fill="${c(8)}" stroke="${c(l)}" stroke-width="3"/><rect x="${x - s / 3}" y="${y - s / 3}" width="${s / 1.5}" height="${s / 1.5}" fill="${c(l)}"/>`;
    let m = "";
    if (kind === 0) { // spine and leaf
      const top = 2 + Math.floor(r() * 3), low = 5 + Math.floor(r() * 3), at = (i, n) => W * (i + 1) / (n + 1);
      for (let i = 0; i < top; i++) for (let k = 0; k < low; k++) m += line(at(i, top), 260, at(k, low), 600, 22 + r() * 40);
      for (let k = 0; k < low; k++) { for (const o of [-28, 0, 28]) m += line(at(k, low), 600, at(k, low) + o, 740, 28) + `<circle cx="${at(k, low) + o}" cy="740" r="8" fill="${c(48)}"/>`; m += node(at(k, low), 600, 30, 55); }
      for (let i = 0; i < top; i++) m += node(at(i, top), 260, 44, 72);
    } else if (kind === 1) { // security zones
      for (let k = 6; k > 0; k--) { const R = k * 66, a = r() * 6.28; m += `<circle cx="600" cy="450" r="${R}" fill="${c(5 + (6 - k) * 3)}" stroke="${c(24 + (6 - k) * 9)}" stroke-width="3" ${k % 2 ? 'stroke-dasharray="16 12"' : ""}/><circle cx="${600 + Math.cos(a) * R}" cy="${450 + Math.sin(a) * R}" r="11" fill="${c(75)}"/>`; }
    } else if (kind === 2) { // equipment rack with port lights
      for (let y = 0; y < 9; y++) { m += `<rect x="230" y="${110 + y * 76}" width="740" height="62" fill="${c(11)}" stroke="${c(24)}" stroke-width="2"/>`; for (let x = 0; x < 24; x++) m += `<rect x="${254 + x * 29}" y="${131 + y * 76}" width="18" height="20" fill="${c(r() < .45 ? 62 : 20)}"/>`; }
    } else { // mesh
      const n = Array.from({ length: 22 }, (_, i) => [140 + (i % 6) * 184 + (r() - .5) * 120, 130 + Math.floor(i / 6) * 210 + (r() - .5) * 120]);
      n.forEach((p, i) => n.forEach((q, k) => { if (k > i && Math.hypot(p[0] - q[0], p[1] - q[1]) < 300) m += line(...p, ...q, 20 + r() * 30); }));
      n.forEach(p => { m += r() < .25 ? node(...p, 26, 70) : `<circle cx="${p[0]}" cy="${p[1]}" r="10" fill="${c(55)}"/>`; });
    }
    return "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900"><rect width="1200" height="900" fill="${c(6, 35)}"/>${m}</svg>`);
  };
  const img = (src, seed, alt) => `<img src="${esc(src || art(seed))}" alt="${esc(alt)}" loading="lazy">`;

  const used = {};
  S.projects.forEach((p, i) => {
    const base = p.name.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "project";
    p.slug = used[base] ? base + "-" + (i + 1) : base; used[base] = 1;
  });

  /* ---------- Static markup ---------- */
  $("#header").innerHTML = `<a class="c2" href="#/">${esc(S.name)}</a><a class="c1" href="mailto:${esc(S.email)}">Email${ARROW}</a><a class="c2" href="#/explorations">Explorations</a><a class="c2" href="#/information">Information</a>`;
  $("#footer").innerHTML = S.socials.map((s, i) => ext(s.url, s.label, i === 1 ? "c3" : "c2")).join("");
  $("#home").innerHTML = `
    <div class="table"><div class="rows head"><div class="row-h dim" style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));column-gap:20px"><span class="c2">Name</span><span class="c1">Client</span><span class="c2">Role</span><span class="c2">Industry</span></div></div>
    <div class="rows">${S.projects.map(p => `<a class="row" href="#/work/${encodeURIComponent(p.slug)}"><span class="c2">${esc(p.name)}</span><span class="c1">${esc(p.client)}</span><span class="c2">${esc(p.role)}</span><span class="c2">${esc(p.industry)}</span></a>`).join("")}</div></div>
    <div class="intro"><h1>${esc(S.title)}</h1><p class="dim">${esc(S.tagline)}</p></div>
    <div class="carousel"><div class="ctop"><div><p class="who">${esc(S.name)}</p><p>${esc(S.title)}</p></div><span id="count"></span></div><div class="track">${S.projects.map((p, i) => `<a class="card" href="#/work/${encodeURIComponent(p.slug)}"><div class="in"><div class="pic">${img(p.image, i + 1, "")}</div><div class="cap"><span>${esc(p.name)}</span><span class="dim">${p.client ? esc(p.client) + " / " : ""}View</span></div></div></a>`).join("")}</div></div>`;
  $("#information").innerHTML = `
    <div class="toc"><p class="dim">Contents</p><nav>${S.information.map(s => `<button>${esc(s.title)}</button>`).join("")}<span class="bar"></span></nav></div>
    <div class="prose">${S.information.map(s => `<section class="${s.compact ? "compact" : ""}"><h2>${esc(s.title)}</h2>${s.items.map((t, i) => {
      const o = typeof t === "string" ? { text: t } : t;
      return `<p>${s.numbered ? `<span class="dim">${pad(i + 1)}</span> ` : ""}${o.url ? ext(o.url, o.text) : esc(o.text)}</p>`; }).join("")}</section>`).join("")}</div>
    <div class="portrait"><canvas role="img" aria-label="Portrait made of dots"></canvas></div>`;
  $("#explorations").innerHTML = `<div class="xbar"><div><button data-mode="space">Space</button><button data-mode="grid">Grid</button></div><a class="back" href="#/">Back</a></div>
    <canvas id="tunnel" role="img" aria-label="Explorations floating in space. Choose Grid for a list."></canvas><p class="caption" aria-live="polite"></p>
    <div class="xgrid">${S.explorations.map((x, i) => `<button data-i="${i}"><div class="pic">${img(x.image, i + 40, "")}</div><p class="dim">${pad(i + 1)}</p><p>${esc(x.name)}</p></button>`).join("")}</div>`;

  /* ---------- Work table: highlight slides in from the side the cursor came from ---------- */
  $$(".row").forEach(a => ["mouseenter", "mouseleave"].forEach(ev => a.addEventListener(ev, e => {
    const b = a.getBoundingClientRect(), from = e.clientY < b.top + b.height / 2 ? "-101%" : "101%";
    if (ev === "mouseenter" && !a.classList.contains("on")) { a.style.transition = "none"; a.style.setProperty("--from", from); a.offsetHeight; }
    else a.style.setProperty("--from", from);
  })));

  /* ---------- Scroll driven parts ---------- */
  const cards = $$(".card"), bar = $(".toc .bar"), secs = $$(".prose section");
  let view = "home", homeY = 0;
  const onScroll = () => {
    if (view === "home" && mobile.matches) {
      const mid = innerHeight / 2; let best = 0, bd = 1e9;
      const ds = cards.map(c => { const b = c.getBoundingClientRect(); return (b.top + b.height / 2 - mid) / (b.height + 76); });
      ds.forEach((d, i) => {
        if (Math.abs(d) < bd) { bd = Math.abs(d); best = i; }
        const k = clamp(d, -1.5, 1.5);
        cards[i].firstElementChild.style.cssText = calm.matches ? "" : `transform:perspective(900px) rotateX(${-k * 48}deg) scale(${1 - Math.abs(k) * .06});opacity:${clamp(1 - Math.abs(k) * .75, 0, 1)}`;
      });
      $("#count").textContent = `${pad(best + 1)}/${pad(cards.length)}`;
      if ($("#panel").hidden) homeY = scrollY;
    }
    if (view === "information" && !mobile.matches) {
      const tops = secs.map(s => s.getBoundingClientRect().top - 72); let p = 0;
      tops.forEach((t, i) => { if (t <= 0) { const n = tops[i + 1]; p = n === undefined ? i : i + clamp(1 - n / 120, 0, 1); } });
      bar.style.transform = `translateY(${p * 16}px)`;
    }
  };
  addEventListener("scroll", onScroll, { passive: true });
  $$(".toc button").forEach((b, i) => b.addEventListener("click", () => scrollTo({ top: scrollY + secs[i].getBoundingClientRect().top - 72, behavior: calm.matches ? "auto" : "smooth" })));

  /* ---------- Case study panel ---------- */
  const panel = $("#panel"); let current = -1, lastFocus = null;
  const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { root: panel, threshold: .08 });
  const openCase = i => {
    const p = S.projects[i], n = S.projects[(i + 1) % S.projects.length];
    if (current < 0) lastFocus = document.activeElement;
    current = i;
    const meta = [["Client", esc(p.client)], ["Role", esc(p.role)], ["Site", p.site ? ext(p.site, "View Live") : ""], ["Industry", esc(p.industry)]].filter(m => m[1]);
    panel.innerHTML = `<button class="handle" aria-label="Close case study"></button><div class="phead"><span>${esc(p.name)}</span><span>Case Study</span></div>
      <div class="pintro"><h1>${esc(p.name)}</h1><div class="pbody">${p.text.map(t => `<p>${esc(t)}</p>`).join("")}<dl class="meta">${meta.map(m => `<div><dt>${m[0]}</dt><dd>${m[1]}</dd></div>`).join("")}</dl></div></div>
      ${[p.image, ...p.gallery].map((g, k) => `<div class="shot">${img(g, k ? (i + 1) * 100 + k : i + 1, `${p.name}, image ${k + 1}`)}</div>`).join("")}
      <a class="next" href="#/work/${encodeURIComponent(n.slug)}"><span class="dim">Next</span><span>${esc(n.name)}</span></a>`;
    panel.hidden = false; panel.scrollTop = 0; panel.focus({ preventScroll: true });
    if (mobile.matches) document.body.style.overflow = "hidden";
    $$(".shot", panel).forEach(s => seen.observe(s));
    const h = $(".handle", panel); let y0 = null, dy = 0;
    h.onpointerdown = e => { y0 = e.clientY; dy = 0; h.setPointerCapture(e.pointerId); };
    h.onpointermove = e => { if (y0 !== null) { dy = Math.max(0, e.clientY - y0); panel.style.transform = `translateY(${dy}px)`; } };
    h.onpointerup = h.onpointercancel = () => { y0 = null; panel.style.transform = ""; if (dy > 110) location.hash = "#/"; };
    h.onclick = () => { if (dy < 5) location.hash = "#/"; };
  };
  const closeCase = () => {
    document.body.style.overflow = "";
    if (current < 0) return;
    current = -1; panel.hidden = true; panel.innerHTML = "";
    if (lastFocus?.isConnected) lastFocus.focus({ preventScroll: true });
  };
  // On desktop the list stays still, so scrolling anywhere moves the case study.
  addEventListener("wheel", e => { if (current >= 0 && !mobile.matches && !panel.contains(e.target)) panel.scrollTop += e.deltaY; }, { passive: true });

  /* ---------- Dot portrait ---------- */
  const portrait = (() => {
    const cv = $(".portrait canvas"), cx = cv.getContext("2d"), r = rng(5); let pts = [], raf = 0, mx = 0, my = 0, yaw = 0, pitch = 0, px = -1e4, py = -1e4, w = 0, h = 0;
    const height = (x, y) => { // front surface of a simple bust; y points down
      let z = -9;
      const e = (cx, cy, rx, ry, rz, z0 = 0) => { const q = 1 - ((x - cx) / rx) ** 2 - ((y - cy) / ry) ** 2; if (q > 0) z = Math.max(z, z0 + rz * Math.sqrt(q)); };
      e(0, -.42, .27, .36, .3); e(0, -.53, .3, .29, .27);
      if (y > -.2 && y < .3) e(0, y, .13 + Math.max(0, y) * .3, 1, .14);
      const top = .16 + Math.abs(x) ** 2 * .42; if (y > top) { const q = 1 - (x / (.62 + Math.min(.1, (y - top) * .3))) ** 2; if (q > 0) z = Math.max(z, .3 * Math.sqrt(q) * Math.min(1, Math.sqrt((y - top) * 3.5))); }
      if (z > 0 && y > -.5 && y < -.27) z += .07 * Math.exp(-((x / .035) ** 2)) * clamp((y + .5) / .2, 0, 1);
      [-.1, .1].forEach(ex => { z -= .035 * Math.exp(-(((x - ex) / .05) ** 2) - (((y + .46) / .03) ** 2)); });
      if (z > 0) z -= .02 * Math.exp(-((x / .09) ** 2) - (((y + .21) / .012) ** 2));
      return z;
    };
    const bust = () => {
      const st = .0125, out = [];
      for (let y = -.85; y < .95; y += st) for (let x = -.75; x < .75; x += st) {
        const z = height(x, y); if (z < -1) continue;
        const zx = height(x + .008, y), zy = height(x, y + .008), nx = zx < -1 ? -2 : (z - zx) / .008, ny = zy < -1 ? 0 : (z - zy) / .008, l = Math.hypot(nx, ny, 1);
        let s = clamp((nx * -.35 + ny * -.4 + .85) / l, .12, 1);
        const line = -.62 + .05 * Math.cos(x * 22) + Math.abs(x) * .55; if (y < line) s *= .4 + .2 * Math.abs(Math.sin(x * 60 + y * 25));
        const fade = clamp((.95 - y) / .3, 0, 1); if (r() > fade) continue;
        out.push([x, y, z, s]);
      }
      return out;
    };
    const fromImage = im => {
      const n = 120, c = document.createElement("canvas"), k = Math.min(1.5 / im.width, 1.8 / im.height); c.width = n; c.height = Math.round(n * im.height / im.width);
      const g = c.getContext("2d"); g.drawImage(im, 0, 0, c.width, c.height); const d = g.getImageData(0, 0, c.width, c.height).data, out = [], u = im.width * k / n;
      for (let j = 0; j < c.height; j++) for (let i = 0; i < n; i++) { const o = (j * n + i) * 4, s = (d[o] * .3 + d[o + 1] * .59 + d[o + 2] * .11) / 255 * d[o + 3] / 255; if (s > .07) out.push([(i - n / 2) * u, (j - c.height / 2) * u, s * .25, s]); }
      return out;
    };
    pts = bust();
    if (S.portrait) { const im = new Image(); im.onload = () => { try { pts = fromImage(im); draw(); } catch { /* opened as a local file: keep the default portrait */ } }; im.src = S.portrait; }
    const size = () => { const d = Math.min(devicePixelRatio || 1, 2); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * d; cv.height = h * d; cx.setTransform(d, 0, 0, d, 0, 0); };
    const draw = () => {
      cx.clearRect(0, 0, w, h); cx.fillStyle = "#e9e9e9";
      const k = Math.min(w / 1.5, h / 1.85), cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), dot = k * .0125;
      for (const [x, y, z, s] of pts) {
        const X = x * cy + z * sy, Z = z * cy - x * sy, Y = y * cp - Z * sp, f = 1 + Z * .15;
        let u = w / 2 + X * k * f, v = h - k * .95 + Y * k * f; const dx = u - px, dy = v - py, q = dx * dx + dy * dy;
        if (q < 4900) { const a = (1 - Math.sqrt(q) / 70) * .35; u += dx * a; v += dy * a; }
        const z2 = dot * (.2 + s * .72); cx.globalAlpha = .3 + s * .7; cx.fillRect(u - z2 / 2, v - z2 / 2, z2, z2);
      }
      cx.globalAlpha = 1;
    };
    const tick = t => { yaw += (mx * .45 + Math.sin(t / 2600) * .06 - yaw) * .06; pitch += (my * .2 - pitch) * .06; draw(); raf = requestAnimationFrame(tick); };
    addEventListener("pointermove", e => { if (!raf) return; const b = cv.getBoundingClientRect(); px = e.clientX - b.left; py = e.clientY - b.top; mx = clamp((px - w / 2) / innerWidth * 1.6, -1, 1); my = clamp((py - h / 2) / innerHeight * 1.6, -1, 1); });
    return { start() { size(); if (calm.matches) draw(); else if (!raf) raf = requestAnimationFrame(tick); }, stop() { cancelAnimationFrame(raf); raf = 0; }, resize() { size(); draw(); } };
  })();

  /* ---------- Explorations: fly through a field of crosses and pictures ---------- */
  const tunnel = (() => {
    const cv = $("#tunnel"), cx = cv.getContext("2d"), low = document.createElement("canvas"), lx = low.getContext("2d"), cap = $(".caption"), r = rng(21);
    const GAP = 1.6, DEPTH = Math.max(16, S.explorations.length) * GAP, FAR = 20;
    let raf = 0, w = 0, h = 0, z = 0, vel = 0, mx = 0, my = 0, ox = 0, oy = 0, born = 0, focus = -1, hits = [], down = null, last = 0;
    const items = S.explorations.map((x, i) => {
      const a = i * 2.4, rad = 1.7 + r() * 1.3, it = { x: Math.cos(a) * rad * 1.25, y: Math.sin(a) * rad * .8, z: i / S.explorations.length * DEPTH, name: x.name, tex: null, ar: 4 / 3 };
      const im = new Image(); im.onload = () => { const c = document.createElement("canvas"); it.ar = im.width / im.height || 4 / 3; c.width = 640; c.height = Math.round(640 / it.ar); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); it.tex = c; if (calm.matches && view === "explorations") frame(performance.now(), true); }; im.src = x.image || art(i + 40);
      return it;
    });
    const mod = v => ((v % DEPTH) + DEPTH) % DEPTH;
    const size = () => { const d = Math.min(devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight; cv.width = w * d; cv.height = h * d; };
    const scene = (g, W, H) => {
      const F = Math.min(W, H * 1.4) * .72, X = W / 2, Y = H / 2; g.fillStyle = "#060606"; g.fillRect(0, 0, W, H); hits = [];
      const list = [];
      for (let k = Math.ceil(z / GAP); k * GAP < z + FAR; k++) list.push([k * GAP - z, null]);
      items.forEach((it, i) => list.push([i === focus ? mod(it.z - z + 1) - 1 : mod(it.z - z), it, i]));
      list.sort((a, b) => b[0] - a[0]);
      for (const [d, it, i] of list) {
        if (d < .25 || d > FAR) continue;
        const f = F / d, fog = clamp(1 - d / FAR, 0, 1) ** 1.5 * clamp((d - .25) * 2, 0, 1);
        if (!it) {
          g.strokeStyle = "#e9e9e9"; g.globalAlpha = fog * (focus < 0 ? .5 : .15); g.lineWidth = Math.max(.5, W / 1400); g.beginPath(); const s = .07 * f;
          for (let a = -4; a <= 4; a++) for (let b = -3; b <= 3; b++) { if (Math.abs(a) < 1 && Math.abs(b) < 2) continue; const u = X + (a * 1.3 - ox) * f, v = Y + (b * 1.1 - oy) * f; if (u < -s || u > W + s || v < -s || v > H + s) continue; g.moveTo(u - s, v); g.lineTo(u + s, v); g.moveTo(u, v - s); g.lineTo(u, v + s); }
          g.stroke();
        } else {
          const iw = 1.3 * f, ih = iw / it.ar, u = X + (it.x - ox) * f - iw / 2, v = Y + (it.y - oy) * f - ih / 2;
          g.globalAlpha = focus < 0 ? Math.min(1, fog * 2.2) : i === focus ? 1 : fog * .15;
          if (it.tex) g.drawImage(it.tex, u, v, iw, ih); else { g.fillStyle = "#1c1c1c"; g.fillRect(u, v, iw, ih); }
          hits.push([u / W, v / H, iw / W, ih / H, i]);
        }
      }
      g.globalAlpha = 1;
    };
    const pick = (x, y) => { for (let k = hits.length - 1; k >= 0; k--) { const [a, b, c, d, i] = hits[k]; if (x / w >= a && x / w <= a + c && y / h >= b && y / h <= b + d) return i; } return -1; };
    const frame = (t, once) => {
      const dt = clamp((t - last) / 16.7, 0, 3); last = t; let tx = mx * .7, ty = my * .5;
      if (focus >= 0) {
        const it = items[focus]; tx = it.x; ty = it.y; const F = Math.min(w, h * 1.4) * .72, want = 1.3 * F / Math.min(w * (mobile.matches ? .85 : .5), h * .62 * it.ar);
        let dz = mod(it.z - z - want); if (dz > DEPTH / 2) dz -= DEPTH; z += dz * (once ? 1 : 1 - .92 ** dt); vel = 0;
      } else { z += (vel + (calm.matches ? 0 : .006)) * dt; vel *= .93 ** dt; }
      const ease = once ? 1 : 1 - .92 ** dt; ox += (tx - ox) * ease; oy += (ty - oy) * ease;
      const p = once ? 1 : clamp((t - born) / 1100, 0, 1);
      if (p < 1) { // opening: blocks resolve into the picture
        const b = Math.max(2, Math.round(40 * (1 - p) ** 2)); low.width = Math.ceil(w / b); low.height = Math.ceil(h / b); scene(lx, low.width, low.height);
        cx.imageSmoothingEnabled = false; cx.globalAlpha = 1; cx.drawImage(low, 0, 0, cv.width, cv.height); cx.imageSmoothingEnabled = true;
      } else scene(cx, cv.width, cv.height);
      if (!once) raf = requestAnimationFrame(frame);
    };
    const poke = () => { if (calm.matches) frame(performance.now(), true); };
    const setFocus = i => { focus = i; cap.textContent = i < 0 ? "" : `${pad(i + 1)}  ${items[i].name}`; poke(); };
    cv.addEventListener("wheel", e => { e.preventDefault(); setFocus(-1); if (calm.matches) z += e.deltaY * .004; else vel = clamp(vel + e.deltaY * .0004, -.5, .5); poke(); }, { passive: false });
    cv.onpointerdown = e => { down = { x: e.clientX, y: e.clientY, py: e.clientY, moved: false }; cv.setPointerCapture(e.pointerId); };
    cv.onpointermove = e => {
      mx = e.clientX / w * 2 - 1; my = e.clientY / h * 2 - 1;
      if (down) { if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) { if (!down.moved && focus >= 0) setFocus(-1); down.moved = true; cv.classList.add("drag"); } if (down.moved) { const dy = down.py - e.clientY; if (calm.matches) z += dy * .02; else vel = clamp(vel + dy * .0018, -.5, .5); poke(); } down.py = e.clientY; }
      else cv.style.cursor = pick(e.clientX, e.clientY) >= 0 ? "pointer" : "";
    };
    cv.onpointerup = e => { cv.classList.remove("drag"); if (down && !down.moved) setFocus(focus >= 0 ? -1 : pick(e.clientX, e.clientY)); down = null; };
    cv.onpointercancel = () => { down = null; cv.classList.remove("drag"); };
    return { start() { size(); if (calm.matches) return poke(); if (!raf) { born = last = performance.now(); raf = requestAnimationFrame(frame); } }, stop() { cancelAnimationFrame(raf); raf = 0; setFocus(-1); }, resize() { size(); poke(); }, setFocus, get focused() { return focus >= 0; } };
  })();
  let mode = "space";
  const setMode = m => {
    mode = m; $$(".xbar [data-mode]").forEach(b => b.setAttribute("aria-pressed", b.dataset.mode === m));
    $("#tunnel").hidden = $(".caption").hidden = m !== "space"; $(".xgrid").hidden = m !== "grid";
    if (view === "explorations" && m === "space") { scrollTo(0, 0); tunnel.start(); } else tunnel.stop();
  };
  $$(".xbar [data-mode]").forEach(b => b.onclick = () => setMode(b.dataset.mode));
  $$(".xgrid button").forEach(b => b.onclick = () => { setMode("space"); tunnel.setFocus(+b.dataset.i); });

  /* ---------- Mobile dock and contact card ---------- */
  const contact = $("#contact");
  contact.innerHTML = `<p class="dim">Get in touch</p><p class="mail">${esc(S.email)}</p><div class="acts"><a href="mailto:${esc(S.email)}">Write email</a><button>Copy address</button></div>`;
  $("button", contact).onclick = async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText(S.email); b.textContent = "Copied"; } catch { b.textContent = "Couldn't copy"; } setTimeout(() => b.textContent = "Copy address", 1600); };
  const A = (href, icon, label, main) => `<a href="${esc(href)}" aria-label="${esc(label)}" ${main ? 'class="main"' : ""} ${/^http/.test(href) ? 'target="_blank" rel="noopener"' : ""}>${ICON[icon] || ICON.link}</a>`;
  const dock = () => {
    $("#dock").innerHTML = current >= 0 ? A("#/", "close", "Close", 1) + A("#/work/" + encodeURIComponent(S.projects[(current + 1) % S.projects.length].slug), "next", "Next project")
      : view === "information" ? A("#/", "back", "Back", 1) + S.socials.map(s => A(s.url, s.icon, s.label)).join("") + A("mailto:" + S.email, "mail", "Email")
      : view === "explorations" ? A("#/", "close", "Close", 1)
      : A("#/information", "person", "Information") + `<button aria-label="Contact" aria-expanded="false">${ICON.chat}</button>` + A("#/explorations", "dots", "Explorations");
    const b = $("#dock button"); if (b) b.onclick = () => { contact.hidden = !contact.hidden; b.setAttribute("aria-expanded", !contact.hidden); b.classList.toggle("main", !contact.hidden); b.innerHTML = contact.hidden ? ICON.chat : ICON.close; };
  };

  /* ---------- Routing ---------- */
  const route = () => {
    let path = location.hash.replace(/^#\/?/, ""); try { path = decodeURIComponent(path); } catch { path = ""; }
    const i = path.startsWith("work/") ? S.projects.findIndex(p => p.slug === path.slice(5)) : -1, nextView = ["information", "explorations"].includes(path) ? path : "home", changed = nextView !== view;
    view = nextView; contact.hidden = true;
    if (i >= 0) openCase(i); else closeCase();
    ["home", "information", "explorations"].forEach(v => $("#" + v).hidden = v !== view);
    $(".intro").hidden = i >= 0;
    $("#header").hidden = $("#footer").hidden = view === "explorations";
    $$("#header a").forEach(a => a.getAttribute("href") === "#/" + view ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    $$(".row").forEach((a, k) => a.classList.toggle("on", k === i));
    document.documentElement.classList.toggle("snap", view === "home");
    document.title = (i >= 0 ? S.projects[i].name + " | " : view !== "home" ? view[0].toUpperCase() + view.slice(1) + " | " : "") + S.name + (view === "home" && i < 0 ? ", " + S.title : "");
    if (changed) scrollTo(0, view === "home" ? homeY : 0);
    view === "information" ? portrait.start() : portrait.stop();
    view === "explorations" ? setMode(mode) : tunnel.stop();
    dock(); onScroll();
  };
  addEventListener("hashchange", route);
  addEventListener("keydown", e => {
    if (e.key === "Escape") { if (!contact.hidden) $("#dock button")?.click(); else if (tunnel.focused) tunnel.setFocus(-1); else if (current >= 0 || view !== "home") location.hash = "#/"; }
    if (current >= 0 && (e.key === "ArrowRight" || e.key === "ArrowLeft")) { const n = S.projects.length; location.hash = "#/work/" + encodeURIComponent(S.projects[(current + (e.key === "ArrowRight" ? 1 : n - 1)) % n].slug); }
  });
  addEventListener("resize", () => { document.body.style.overflow = current >= 0 && mobile.matches ? "hidden" : ""; if (view === "information") portrait.resize(); if (view === "explorations" && mode === "space") tunnel.resize(); onScroll(); });
  route();
})();
