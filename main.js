{
const D = window.PORTFOLIO;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(pointer:fine)").matches;

/* ---------- content ---------- */
const [first, ...rest] = D.name.split(" ");
const ini = D.name.split(" ").map(w => w[0]).join("");
$("logo-ini").textContent = ini;
$("nav-name").textContent = D.name.toLowerCase().replace(/ /g, "-");
$("h1").innerHTML = `${esc(first)}<br><span>${esc(rest.join(" "))}</span>`;
$("role").textContent = D.role;
$("loc").textContent = D.location;
$("tagline").textContent = D.tagline;
const btns = `
  <a class="btn primary" href="#contact">Get in touch</a>
  <a class="btn ghost" href="${esc(D.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>
  <a class="btn ghost" href="https://github.com/${esc(D.github)}" target="_blank" rel="noopener">GitHub ↗</a>
  ${D.resume ? `<a class="btn ghost" href="${esc(D.resume)}" target="_blank" rel="noopener">Résumé ↗</a>` : ""}`;
$("hero-cta").innerHTML = btns;
$("contact-cta").innerHTML = btns.replace(/<a class="btn primary"[^>]*>Get in touch<\/a>/, "");
/* Contact details are stored encoded and only assembled after a real click,
   so address-harvesting bots that scan the page source never see them. */
const decode = s => atob(s.split("").reverse().join(""));
const contacts = [];
if (D.contact?.email) contacts.push({ kind: "email", label: "email", get: () => decode(D.contact.email), href: v => "mailto:" + v + "?subject=" + encodeURIComponent("Opportunity via your portfolio"), show: v => v });
if (D.contact?.phone) contacts.push({ kind: "phone", label: "phone · text or call", get: () => decode(D.contact.phone), href: v => "tel:" + v, show: v => v.replace(/^\+1(\d{3})(\d{3})(\d{4})$/, "($1) $2-$3") });
$("contact-list").innerHTML = contacts.map((c, i) => `<div id="c${i}"><button class="reveal-btn" data-i="${i}"><small>${esc(c.label)}</small><b>Show ${esc(c.kind)}</b></button></div>`).join("");
$("contact-list").addEventListener("click", e => {
  const btn = e.target.closest(".reveal-btn"); if (btn && e.isTrusted) {
    const c = contacts[+btn.dataset.i], v = c.get();
    const box = btn.parentElement;
    box.innerHTML = `<div class="c-row"><a href="${esc(c.href(v))}"><small>${esc(c.label)}</small><b>${esc(c.show(v))}</b></a><button class="copy" type="button">copy</button></div>`;
    box.querySelector(".copy").onclick = ev => { navigator.clipboard?.writeText(c.show(v)).then(() => ev.target.textContent = "copied", () => ev.target.textContent = "select it"); };
  }
});
if (contacts.length) $("contact-list").insertAdjacentHTML("afterend", `<p class="note">details hidden from bots · click to reveal</p>`);

const img = $("photo-img"), photo = $("photo");
$("initials").textContent = ini;
img.alt = "Photo of " + D.name;
img.onerror = () => { img.style.display = "none"; photo.classList.add("noimg"); };
img.src = D.photo;

$("about-text").innerHTML = D.about.map(p => `<p>${esc(p)}</p>`).join("");
$("stats").innerHTML = D.stats.map(s => `<div class="stat"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("");

$("now-grid").innerHTML = D.current.map((c, i) => `
  <article class="card bx tilt reveal">
    <div class="card-head"><span class="status">${esc(c.status)}</span><span>prj-0${i + 1}</span></div>
    <h3>${esc(c.title)}</h3>
    <p class="sum">${esc(c.summary)}</p>
    <ul class="pts">${c.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
    <div class="tags">${c.tags.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
    ${c.link ? `<a class="more" href="${esc(c.link)}" target="_blank" rel="noopener">view repository ↗</a>` : ""}
  </article>`).join("");

$("timeline").innerHTML = D.experience.map((j, i) => `
  <div class="job reveal${i === 0 ? " now" : ""}">
    <div class="job-head"><div><h3>${esc(j.role)}</h3><div class="org">${esc(j.org)} · ${esc(j.place)}</div></div><div class="dates">${esc(j.dates)}</div></div>
    <ul>${j.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
  </div>`).join("");

$("skills-grid").innerHTML = D.skills.map(g => `
  <div class="card tilt reveal"><h4>// ${esc(g.group.toLowerCase())}</h4><ul>${g.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul></div>`).join("");
$("certs").innerHTML = D.certifications.map(c => `
  <div class="cert reveal"><i>✓</i><div><b>${esc(c.name)}</b><small>${esc(c.issuer)}</small></div></div>`).join("");
$("edu").innerHTML = D.education.map(e => `<b style="color:var(--text);font-weight:500">${esc(e.school)}</b> — ${esc(e.program)} · <span class="mono">${esc(e.dates)}</span>`).join("<br>");

$("gh-link").textContent = "github.com/" + D.github;
$("gh-link").href = "https://github.com/" + D.github;
$("term-title").textContent = `${D.github}@github:~$ git log --oneline`;
$("foot-name").textContent = `© ${new Date().getFullYear()} ${D.name}`;
$("foot-upd").textContent = "last updated " + D.updated;

/* ---------- live GitHub ---------- */
const ago = d => {
  const s = (Date.now() - new Date(d)) / 1000;
  for (const [u, n] of [["y",31536000],["mo",2592000],["d",86400],["h",3600],["m",60]])
    if (s >= n) return Math.floor(s / n) + u + " ago";
  return "now";
};
const api = p => fetch("https://api.github.com/" + p).then(r => r.ok ? r.json() : Promise.reject(r.status));
api(`users/${D.github}/repos?sort=pushed&per_page=8`)
  .then(rs => {
    rs = rs.filter(r => !r.fork && r.name.toLowerCase() !== `${D.github}.github.io`.toLowerCase()).slice(0, 6);
    $("repos").innerHTML = rs.length ? rs.map(r => `
      <a class="repo" href="${esc(r.html_url)}" target="_blank" rel="noopener">
        <b>${esc(r.name)}</b>
        <p>${esc(r.description || "No description yet.")}</p>
        <div class="meta">${r.language ? `<span>● ${esc(r.language)}</span>` : ""}<span>★ ${r.stargazers_count}</span><span>pushed ${ago(r.pushed_at)}</span></div>
      </a>`).join("") : `<p class="muted">No public repositories yet.</p>`;
    return Promise.all(rs.slice(0, 3).map(r =>
      api(`repos/${r.full_name}/commits?per_page=8`).then(cs => cs.map(c => ({
        sha: c.sha.slice(0, 7), msg: c.commit.message.split("\n")[0], repo: r.name, at: c.commit.author.date, url: c.html_url
      }))).catch(() => [])));
  })
  .then(lists => {
    const items = lists.flat().sort((a, b) => new Date(b.at) - new Date(a.at)).slice(0, 8);
    $("feed").innerHTML = items.length ? items.map(i =>
      `<li><a href="${esc(i.url)}" target="_blank" rel="noopener"><span class="h">${esc(i.sha)}</span> ${esc(i.msg)}</a><br><span class="when">${esc(i.repo)} · ${ago(i.at)}</span></li>`).join("")
      : `<li class="muted">no recent public commits</li>`;
  })
  .catch(() => {
    // GitHub unreachable: hide the live panel and show the projects that link to GitHub instead
    document.querySelector(".term").remove();
    $("repos").parentElement.style.gridTemplateColumns = "minmax(0,1fr)";
    const linked = D.current.filter(c => c.link);
    $("repos").innerHTML = linked.map(c => `
      <a class="repo" href="${esc(c.link)}" target="_blank" rel="noopener">
        <b>${esc(c.link.split("/").pop())}</b>
        <p>${esc(c.summary)}</p>
        <div class="meta"><span>view on GitHub ↗</span></div>
      </a>`).join("") + `<a class="repo" href="https://github.com/${esc(D.github)}" target="_blank" rel="noopener"><b>github.com/${esc(D.github)}</b><p>All repositories and recent work.</p><div class="meta"><span>open profile ↗</span></div></a>`;
  });

/* ---------- interactions ---------- */
addEventListener("scroll", () => $("nav").classList.toggle("scrolled", scrollY > 20), { passive: true });
$("menu-btn").onclick = () => $("menu").classList.toggle("open");
$("menu").querySelectorAll("a").forEach(a => a.onclick = () => $("menu").classList.remove("open"));
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .1 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

if (!reduce && finePointer) {
  document.querySelectorAll(".tilt").forEach(el => {
    el.addEventListener("mousemove", e => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.transform = `perspective(900px) rotateX(${(.5 - y) * 4}deg) rotateY(${(x - .5) * 5}deg)`;
    });
    el.addEventListener("mouseleave", () => el.style.transform = "");
  });
  $("hero").addEventListener("mousemove", e => {
    const r = photo.getBoundingClientRect(), x = (e.clientX - r.left - r.width / 2) / innerWidth, y = (e.clientY - r.top - r.height / 2) / innerHeight;
    photo.style.transform = `rotateY(${x * 22}deg) rotateX(${-y * 18}deg)`;
  });
  $("hero").addEventListener("mouseleave", () => photo.style.transform = "");
}

/* ---------- the cable: one connected route through the page ---------- */
const NS = "http://www.w3.org/2000/svg";
const svg = $("wire"), base = $("w-base"), dots = $("w-dots"), lit = $("w-lit"), stubsG = $("w-stubs"), packG = $("w-packets");
const nodes = [...document.querySelectorAll(".rn")];
let pathLen = 0, table = [], packets = [];

function docRect(el) { const r = el.getBoundingClientRect(); return { l: r.left + scrollX, t: r.top + scrollY, w: r.width, h: r.height, cx: r.left + scrollX + r.width / 2, cy: r.top + scrollY + r.height / 2, b: r.bottom + scrollY, r: r.right + scrollX }; }
function roundedPath(pts, rad) {
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
    const a = Math.min(rad, Math.hypot(x1 - x0, y1 - y0) / 2), b = Math.min(rad, Math.hypot(x2 - x1, y2 - y1) / 2);
    const ux = Math.sign(x1 - x0), uy = Math.sign(y1 - y0), vx = Math.sign(x2 - x1), vy = Math.sign(y2 - y1);
    d += ` L${x1 - ux * a},${y1 - uy * a} Q${x1},${y1} ${x1 + vx * b},${y1 + vy * b}`;
  }
  const L = pts[pts.length - 1]; return d + ` L${L[0]},${L[1]}`;
}
function layoutWire() {
  const W = document.documentElement.scrollWidth, H = document.documentElement.scrollHeight;
  svg.setAttribute("width", W); svg.setAttribute("height", H); svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  const s = docRect($("srv").parentElement), heroB = docRect($("hero")).b;
  const ns = nodes.map(docRect);
  const railX = ns[0].cx;
  const turnY = Math.max(s.b + 40, heroB - 30);
  const pts = [[s.cx, s.b], [s.cx, turnY], [railX, turnY]];
  ns.forEach(n => pts.push([railX, n.cy]));
  const d = roundedPath(pts, 22);
  [base, dots, lit].forEach(p => p.setAttribute("d", d));
  pathLen = lit.getTotalLength();
  lit.style.strokeDasharray = pathLen;
  table = []; for (let l = 0; l <= pathLen; l += 20) table.push([l, lit.getPointAtLength(l).y]);
  // branch stubs: node -> section label
  stubsG.innerHTML = "";
  nodes.forEach((el, i) => {
    const lab = el.parentElement.querySelector(".label"); if (!lab) return;
    const n = ns[i], lr = docRect(lab), y = lr.cy, x2 = lr.l - 12;
    const g = document.createElementNS(NS, "g");
    g.innerHTML = `<path d="M${n.r + 4},${n.cy} L${n.r + 14},${n.cy} Q${n.r + 22},${n.cy} ${n.r + 22},${(n.cy + y) / 2} Q${n.r + 22},${y} ${n.r + 30},${y} L${x2},${y}" fill="none" stroke="rgba(79,195,247,.5)" stroke-width="2" stroke-linecap="round" stroke-dasharray="0 7" class="flow"/>
      <circle cx="${x2 + 3}" cy="${y}" r="3.2" fill="#4fc3f7"/>
      <circle cx="${n.cx}" cy="${n.cy}" r="${n.w / 2 + 8}" fill="rgba(8,11,16,.85)" stroke="rgba(79,195,247,.28)" stroke-dasharray="2 5"/>`;
    stubsG.appendChild(g);
  });
  // also ring behind the hero server port
  const port = document.createElementNS(NS, "circle");
  port.setAttribute("cx", s.cx); port.setAttribute("cy", s.b); port.setAttribute("r", 4); port.setAttribute("fill", "#4fc3f7");
  stubsG.appendChild(port);
  packG.innerHTML = "";
  const count = Math.max(6, Math.round(pathLen / 260));
  packets = Array.from({ length: count }, (_, i) => {
    const c = document.createElementNS(NS, "circle");
    c.setAttribute("r", i % 3 ? 2.6 : 3.6); c.setAttribute("fill", i % 3 ? "#bdeeff" : "#ffffff");
    packG.appendChild(c); return { c, t: i / count, s: 70 + Math.random() * 60 };
  });
  updateLit();
}
function updateLit() {
  if (!pathLen) return;
  const y = scrollY + innerHeight * .62;
  let l = 0; for (const [len, py] of table) { if (py <= y) l = len; else break; }
  lit.style.strokeDashoffset = pathLen - l;
}
addEventListener("scroll", updateLit, { passive: true });
let lt;
new ResizeObserver(() => { clearTimeout(lt); lt = setTimeout(layoutWire, 60); }).observe(document.body);
addEventListener("load", layoutWire);
layoutWire();
let lastP = performance.now();
(function movePackets(now) {
  const dt = Math.min((now - lastP) / 1000, .05); lastP = now;
  if (pathLen && !reduce) packets.forEach(p => {
    p.t = (p.t + dt * p.s / pathLen) % 1;
    const pt = lit.getPointAtLength(p.t * pathLen);
    p.c.setAttribute("cx", pt.x); p.c.setAttribute("cy", pt.y);
  });
  requestAnimationFrame(movePackets);
})(lastP);

/* ---------- 3D hardware along the cable (one WebGL canvas, many viewports) ---------- */
if (window.THREE) {
  const canvas = $("gl");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  const sizeR = () => renderer.setSize(innerWidth, innerHeight, false);
  addEventListener("resize", sizeR); sizeR();

  const CY = 0x4fc3f7, FILL = 0x0d1621;
  const edge = (o = .9) => new THREE.LineBasicMaterial({ color: CY, transparent: true, opacity: o });
  function solid(geo, x, y, z, eo = .9, fill = FILL, parent) {
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: fill, transparent: true, opacity: .95 }));
    m.position.set(x, y, z); m.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25), edge(eo)));
    parent.add(m); return m;
  }
  const B = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  function leds(parent, list, x0, y, z, n, gap) {
    for (let k = 0; k < n; k++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(.07, .07), new THREE.MeshBasicMaterial({ color: Math.random() < .12 ? 0xf5b54a : 0x3ddc97, transparent: true }));
      m.position.set(x0 + k * gap, y, z); parent.add(m); list.push({ m, ph: Math.random() * 6, sp: 1 + Math.random() * 4 });
    }
  }
  function rack(g, L, x, w, h, units) {
    solid(B(w, h, w * .75), x, h / 2, 0, .9, FILL, g);
    for (let u = 0; u < units; u++) {
      const y = .3 + u * (h - .45) / units;
      solid(B(w * .86, (h / units) * .62, .04), x, y, w * .375 + .02, .4, 0x0f1b28, g);
      leds(g, L, x + w * .22, y, w * .375 + .045, 3, .1);
    }
    solid(B(w * 1.12, .06, w * .9), x, .03, 0, .4, 0x0a121b, g);
  }
  const build = {
    server(g, L) { rack(g, L, 0, 1.6, 3.4, 9); },
    monitor(g, L) {
      solid(B(2.4, 1.5, .12), 0, 1.55, 0, .9, FILL, g);
      for (let i = 0; i < 5; i++) {
        const w = .5 + Math.random() * 1.2, ln = new THREE.Mesh(new THREE.PlaneGeometry(w, .07), new THREE.MeshBasicMaterial({ color: i % 2 ? 0x4fc3f7 : 0x3ddc97, transparent: true, opacity: .7 }));
        ln.position.set(-1 + w / 2, 2.05 - i * .22, .065); g.add(ln); L.push({ m: ln, ph: i, sp: .8 });
      }
      solid(new THREE.CylinderGeometry(.07, .07, .7, 12), 0, .5, 0, .6, FILL, g);
      solid(B(1.1, .08, .6), 0, .12, 0, .7, FILL, g);
    },
    cluster(g, L) { rack(g, L, -.75, 1.1, 2.6, 6); rack(g, L, .75, 1.1, 2.6, 6); },
    switch(g, L) {
      solid(B(3, .45, 1.2), 0, .6, 0, .9, FILL, g);
      for (let k = 0; k < 10; k++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(.18, .12), new THREE.MeshBasicMaterial({ color: CY, transparent: true, opacity: .5 })); p.position.set(-1.2 + k * .25, .6, .605); g.add(p); }
      leds(g, L, -1.2, .76, .605, 10, .25);
      solid(B(2.4, .45, 1), 0, 1.25, 0, .5, FILL, g);
    },
    chip(g, L) {
      solid(B(2, .25, 2), 0, .5, 0, .9, FILL, g);
      solid(B(1, .12, 1), 0, .69, 0, .9, 0x122233, g);
      for (let k = 0; k < 7; k++) {
        const o = -.9 + k * .3;
        [[o, 1.08], [o, -1.08], [1.08, o], [-1.08, o]].forEach(([x, z]) => solid(B(.12, .08, .12), x, .4, z, .5, FILL, g));
      }
      leds(g, L, -.1, .76, .51, 3, .1);
    },
    db(g, L) { for (let i = 0; i < 3; i++) solid(new THREE.CylinderGeometry(1, 1, .55, 40), 0, .35 + i * .68, 0, .9, FILL, g); leds(g, L, -.15, 1.03, 1.0, 3, .15); },
    antenna(g, L) {
      solid(B(1.6, .5, 1), 0, .35, 0, .9, FILL, g);
      leds(g, L, -.5, .35, .51, 4, .2);
      solid(new THREE.CylinderGeometry(.05, .05, 1.8, 10), 0, 1.5, 0, .7, FILL, g);
      for (let i = 0; i < 3; i++) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(.3 + i * .3, .012, 6, 48), new THREE.MeshBasicMaterial({ color: CY, transparent: true, opacity: .6 }));
        ring.position.y = 2.4; ring.rotation.x = Math.PI / 2; g.add(ring); L.push({ m: ring, ph: i * 1.2, sp: 2, ring: true });
      }
    }
  };

  const views = [...document.querySelectorAll(".v3")].map((el, i) => {
    const scene = new THREE.Scene(), g = new THREE.Group(), L = [];
    build[el.dataset.kind](g, L);
    const box = new THREE.Box3().setFromObject(g), c = box.getCenter(new THREE.Vector3()), sz = box.getSize(new THREE.Vector3());
    g.position.sub(c); const holder = new THREE.Group(); holder.add(g); scene.add(holder);
    if (el.dataset.kind === "server") {
      const grid = new THREE.GridHelper(8, 16, 0x1f3347, 0x15222f); grid.position.y = -sz.y / 2; scene.add(grid);
    }
    const cam = new THREE.PerspectiveCamera(30, 1, .1, 100);
    const radius = sz.length() / 2;
    const dist = radius / Math.sin(THREE.MathUtils.degToRad(15)) * (el.dataset.kind === "server" ? .95 : 1.02);
    cam.position.set(0, dist * .38, dist * .93); cam.lookAt(0, 0, 0);
    return { el, scene, cam, holder, L, ph: i * 1.3, spin: el.dataset.kind === "server" ? .25 : .45 };
  });

  let last = performance.now(), clock = 0;
  (function frame(now) {
    const dt = Math.min((now - last) / 1000, .05); last = now; clock += dt;
    renderer.setScissorTest(false); renderer.clear(); renderer.setScissorTest(true);
    const H = innerHeight;
    for (const v of views) {
      const r = v.el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > H || r.width === 0) continue;
      if (!reduce) {
        v.holder.rotation.y = Math.sin(clock * v.spin * .5 + v.ph) * .7 + clock * .05;
        v.L.forEach(l => {
          if (l.ring) { const k = (clock * .6 + l.ph / 3.6) % 1; l.m.scale.setScalar(.6 + k * .8); l.m.material.opacity = .8 * (1 - k); }
          else l.m.material.opacity = Math.sin(clock * l.sp + l.ph) > .2 ? 1 : .25;
        });
      }
      const top = Math.max(r.top, 64);           // keep under the nav bar
      if (r.bottom <= top) continue;
      renderer.setViewport(r.left, H - r.bottom, r.width, r.height);
      renderer.setScissor(r.left, H - r.bottom, r.width, r.bottom - top);
      v.cam.aspect = r.width / r.height; v.cam.updateProjectionMatrix();
      renderer.render(v.scene, v.cam);
    }
    requestAnimationFrame(frame);
  })(last);
}
}
