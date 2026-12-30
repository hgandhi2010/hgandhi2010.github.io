{
document.documentElement.classList.add("js");
const D = window.PORTFOLIO;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(pointer:fine)").matches;
const hex = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0).toString(16).padStart(8, "0").slice(0, 7); };

/* ================= content ================= */
const [first, ...rest] = D.name.split(" ");
const ini = D.name.split(" ").map(w => w[0]).join("");
$("logo-ini").textContent = ini;
$("nav-name").textContent = D.name.toLowerCase().replace(/ /g, "-");
$("h1").innerHTML = `${esc(first)}<br><span>${esc(rest.join(" "))}</span>`;
$("role").textContent = D.role;
$("loc").textContent = D.location;
$("tagline").textContent = D.tagline;
$("dwg-date").textContent = "UPDATED " + D.updated;
$("initials").textContent = ini;
const img = $("photo-img"), photo = $("photo");
img.alt = "Photo of " + D.name;
img.onerror = () => { img.style.display = "none"; photo.classList.add("noimg"); };
if (img.getAttribute("src") !== D.photo) img.src = D.photo;
if (img.complete && !img.naturalWidth) img.onerror();

const links = `
  <a class="btn ghost" href="${esc(D.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>
  <a class="btn ghost" href="https://github.com/${esc(D.github)}" target="_blank" rel="noopener">GitHub ↗</a>
  ${D.resume ? `<a class="btn ghost" href="${esc(D.resume)}" target="_blank" rel="noopener">Résumé ↗</a>` : ""}`;
$("hero-cta").innerHTML = `<a class="btn primary" href="#contact">Get in touch</a>` + links;
$("contact-cta").innerHTML = links;

$("hud").innerHTML = D.stats.map(s => `<div class="m"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("")
  + `<div class="m live"><b id="hud-live">github.com/${esc(D.github)}</b><span id="hud-live-l">source</span></div>`;

$("about-text").innerHTML = D.about.map(p => `<p>${esc(p)}</p>`).join("");
$("spec").innerHTML = D.spec.map(([k, v]) => `<dt>${esc(k)}</dt><dd${k === "status" ? ' class="ok"' : ""}>${esc(v)}</dd>`).join("");

const schematic = `
  <div class="schem">
    <h5><span>SCHEMATIC · access path</span><span>NV-SYS-01</span></h5>
    <ol class="chain">
      <li><b>Windows host</b>OpenSSH client<br>key: <em>ed25519</em></li>
      <li><b>NAT · 127.0.0.1</b><em>:2222</em> → main<br><em>:2223</em> → sandbox</li>
      <li><b>2 × Ubuntu 26.04</b>main + sandbox clone<br>snapshot baselines</li>
      <li><b>sshd</b><em>00-hardening.conf</em><br>keys only · no root</li>
      <li><b>Git</b>log.md · decisions<br>incident register</li>
    </ol>
  </div>`;
$("now-grid").innerHTML = D.current.map(c => `
  <article class="card bx reveal">
    <div class="card-head"><span class="status">${esc(c.status)}</span><span>${esc(c.id)}</span></div>
    <h3>${esc(c.title)}</h3>
    <p class="sum">${esc(c.summary)}</p>
    ${c.diagram ? schematic : ""}
    <ul class="pts">${c.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
    <div class="tags">${c.tags.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
    ${c.link ? `<a class="more" href="${esc(c.link)}" target="_blank" rel="noopener">view repository ↗</a>` : ""}
  </article>`).join("");

let headDone = false;
$("graph").innerHTML = D.experience.map(o => {
  const ft = o.type.toLowerCase().startsWith("full");
  return o.roles.map((r, i) => {
    const head = !headDone && ft; if (head) headDone = true;
    const promo = ft && i === 0 && o.roles.length > 1 ? `<div class="promo">↑ promoted · ${esc(r.dates.split("—")[0].trim())}</div>` : "";
    return `
    <div class="commit reveal${head ? " head" : ""}${ft ? "" : " br"}">
      <div class="lane"><span class="nd"></span></div>
      <div>
        <div class="job">
          <div class="job-head">
            <div><h3><span class="sha">${hex(o.org + r.role)}</span>${esc(r.role)}</h3>
              <div class="org">${esc(o.org)} · ${esc(o.place)} <span class="badge ${ft ? "ft" : "in"}">${esc(o.type.toLowerCase())}</span></div></div>
            <div class="dates">${esc(r.dates)}</div>
          </div>
          <ul>${r.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
        </div>
        ${promo}
      </div>
    </div>`;
  }).join("");
}).join("");

$("skills-grid").innerHTML = D.skills.map((g, gi) => `
  <div class="card bx reveal"><h4><span>// ${esc(g.group.toLowerCase())}</span><i>0${gi + 1}</i></h4>
  <ul>${g.items.map((it, i) => `<li data-n="${String(i + 1).padStart(2, "0")}">${esc(it)}</li>`).join("")}</ul></div>`).join("");
$("edu").innerHTML = D.education.map(e => `
  <article class="card bx edu-card reveal">
    <div class="top"><div><h4>${esc(e.program)}</h4><div class="school">${esc(e.school)}</div></div><div class="dates">${esc(e.dates)}</div></div>
    ${e.summary ? `<p>${esc(e.summary)}</p>` : ""}
    ${e.points?.length ? `<ul>${e.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
  </article>`).join("");
$("certs").innerHTML = D.certifications.map((c, i) => `
  <div class="cert reveal">
    <div class="cert-h"><i>C${String(i + 1).padStart(2, "0")}</i><div><b>${esc(c.name)}</b><small>${esc(c.issuer)}</small></div></div>
    ${c.summary ? `<p>${esc(c.summary)}</p>` : ""}
    ${c.points?.length ? `<ul>${c.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
  </div>`).join("");

$("gh-link").textContent = "github.com/" + D.github;
$("gh-link").href = "https://github.com/" + D.github;
$("shell-title").textContent = `${D.github}@github:~$ git log --oneline`;
$("tblock").innerHTML = [
  ["drawn by", D.name], ["dwg no.", "HG-001"], ["rev", "3.0"], ["date", D.updated], ["sheet", "1 of 1"]
].map(([k, v]) => `<div><small>${esc(k.toUpperCase())}</small><b>${esc(v)}</b></div>`).join("");

/* ================= contact (encoded until a real click) ================= */
const decode = s => atob(s.split("").reverse().join(""));
const contacts = [];
if (D.contact?.email) contacts.push({ kind: "email", label: "email", get: () => decode(D.contact.email), href: v => "mailto:" + v + "?subject=" + encodeURIComponent("Opportunity via your portfolio"), show: v => v });
if (D.contact?.phone) contacts.push({ kind: "phone", label: "phone · text or call", get: () => decode(D.contact.phone), href: v => "tel:" + v, show: v => v.replace(/^\+1(\d{3})(\d{3})(\d{4})$/, "($1) $2-$3") });
$("contact-list").innerHTML = contacts.map((c, i) => `<div><button class="reveal-btn" type="button" data-i="${i}"><small>${esc(c.label)}</small><b>Show ${esc(c.kind)}</b></button></div>`).join("");
$("contact-list").addEventListener("click", e => {
  const btn = e.target.closest(".reveal-btn");
  if (!btn || !e.isTrusted) return;
  const c = contacts[+btn.dataset.i], v = c.get(), box = btn.parentElement;
  box.innerHTML = `<div class="c-row"><a href="${esc(c.href(v))}"><small>${esc(c.label)}</small><b>${esc(c.show(v))}</b></a><button class="copy" type="button">copy</button></div>`;
  box.querySelector(".copy").onclick = ev => {
    const done = t => ev.target.textContent = t;
    navigator.clipboard?.writeText(c.show(v)).then(() => done("copied"), () => done("select it")) ?? done("select it");
  };
});
if (contacts.length) $("contact-list").insertAdjacentHTML("afterend", `<p class="note">details hidden from bots · click to reveal</p>`);

/* ================= live GitHub ================= */
const ago = d => {
  const s = (Date.now() - new Date(d)) / 1000;
  for (const [u, n] of [["y",31536000],["mo",2592000],["d",86400],["h",3600],["m",60]]) if (s >= n) return Math.floor(s / n) + u + " ago";
  return "just now";
};
const api = p => fetch("https://api.github.com/" + p, { headers: { Accept: "application/vnd.github+json" } }).then(r => r.ok ? r.json() : Promise.reject(r.status));
const ghFallback = () => {
  $("shell")?.remove();
  $("gh-grid").style.gridTemplateColumns = "minmax(0,1fr)";
  $("repos").innerHTML = D.current.filter(c => c.link).map(c => `
    <a class="repo" href="${esc(c.link)}" target="_blank" rel="noopener"><b>${esc(c.link.split("/").pop())}</b><p>${esc(c.summary)}</p><div class="meta"><span>view on GitHub ↗</span></div></a>`).join("")
    + `<a class="repo" href="https://github.com/${esc(D.github)}" target="_blank" rel="noopener"><b>github.com/${esc(D.github)}</b><p>All repositories and recent work.</p><div class="meta"><span>open profile ↗</span></div></a>`;
};
api(`users/${D.github}/repos?sort=pushed&per_page=8`)
  .then(rs => {
    rs = rs.filter(r => !r.fork && r.name.toLowerCase() !== `${D.github}.github.io`.toLowerCase()).slice(0, 6);
    if (!rs.length) throw 0;
    $("repos").innerHTML = rs.map(r => `
      <a class="repo" href="${esc(r.html_url)}" target="_blank" rel="noopener">
        <b>${esc(r.name)}</b><p>${esc(r.description || "No description yet.")}</p>
        <div class="meta">${r.language ? `<span>● ${esc(r.language)}</span>` : ""}<span>★ ${Number(r.stargazers_count) || 0}</span><span>pushed ${ago(r.pushed_at)}</span></div>
      </a>`).join("");
    return Promise.all(rs.slice(0, 3).map(r => api(`repos/${r.full_name}/commits?per_page=30`).then(cs => cs.map(c => ({
      sha: String(c.sha).slice(0, 7), msg: String(c.commit.message).split("\n")[0], repo: r.name, at: c.commit.author.date, url: c.html_url
    }))).catch(() => [])));
  })
  .then(lists => {
    const items = lists.flat().sort((a, b) => new Date(b.at) - new Date(a.at)).slice(0, 40);
    if (!items.length) { $("feed").innerHTML = `<li class="muted">no recent public commits</li>`; return; }
    $("feed").innerHTML = items.map(i => `<li><a href="${esc(i.url)}" target="_blank" rel="noopener"><span class="h">${esc(i.sha)}</span> ${esc(i.msg)}</a><br><span class="w">${esc(i.repo)} · ${ago(i.at)}</span></li>`).join("");
    $("shell-count").textContent = items.length + " commits · scroll"; $("hud-live").textContent = items[0].msg; $("hud-live-l").textContent = "last commit · " + ago(items[0].at);
  })
  .catch(ghFallback);

/* ================= UI ================= */
const nav = $("nav"), menu = $("menu"), mb = $("menu-btn");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 20), { passive: true });
mb.onclick = () => { const o = menu.classList.toggle("open"); mb.setAttribute("aria-expanded", o); };
menu.querySelectorAll("a").forEach(a => a.onclick = () => { menu.classList.remove("open"); mb.setAttribute("aria-expanded", false); });

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .08, rootMargin: "0px 0px -5% 0px" });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* ================= CSS 3D hardware ================= */
function part(w, h, d, x, y, z, front = "", top = "") {
  const W = `width:${w}px;height:${h}px`;
  return `<div class="part" style="transform:translate3d(${x - w / 2}px,${y - h / 2}px,${z}px)">
    <i style="${W};transform:translateZ(${d / 2}px)">${front}</i>
    <i class="s" style="${W};transform:rotateY(180deg) translateZ(${d / 2}px)"></i>
    <i class="s" style="width:${d}px;height:${h}px;left:${(w - d) / 2}px;transform:rotateY(90deg) translateZ(${w / 2}px)"></i>
    <i class="s" style="width:${d}px;height:${h}px;left:${(w - d) / 2}px;transform:rotateY(-90deg) translateZ(${w / 2}px)"></i>
    <i class="t" style="width:${w}px;height:${d}px;top:${(h - d) / 2}px;transform:rotateX(90deg) translateZ(${h / 2}px)">${top}</i>
    <i class="s" style="width:${w}px;height:${d}px;top:${(h - d) / 2}px;transform:rotateX(-90deg) translateZ(${h / 2}px)"></i>
  </div>`;
}
const rnd = (a, b) => a + Math.random() * (b - a);
const leds = n => Array.from({ length: n }, () => `<span class="led${Math.random() < .12 ? " w" : ""}" style="animation-delay:${rnd(-2, 0).toFixed(2)}s;animation-duration:${rnd(.9, 2.6).toFixed(2)}s"></span>`).join("");
const blades = (n, k = 3) => Array.from({ length: n }, (_, i) => {
  const top = 6 + i * (86 / n);
  return i % 4 === 3 ? `<span class="vent" style="top:${top + 1}%"></span>` : `<span class="blade" style="top:${top}%">${leds(k)}</span>`;
}).join("");
const shadow = (w, y) => `<div class="shadow" style="width:${w}px;height:${w * .6}px;left:${-w / 2}px;top:${y - w * .3}px"></div>`;
const KINDS = {
  server: () => part(120, 230, 90, 0, 0, 0, blades(12, 4)) + part(140, 8, 110, 0, 119, 0) + shadow(220, 125),
  monitor: () => part(70, 44, 5, 0, -12, 0, `<div class="scr">${"<span></span>".repeat(5)}</div>`) + part(5, 14, 5, 0, 17, 0) + part(30, 3, 16, 0, 25.5, 0) + shadow(70, 28),
  cluster: () => part(30, 60, 26, -18, 0, 0, blades(7, 2)) + part(30, 60, 26, 18, 0, 0, blades(7, 2)) + shadow(90, 31),
  switch: () => part(72, 12, 34, 0, -7, 0, `<div class="ports">${"<b></b>".repeat(8)}</div>`) + part(64, 12, 30, 0, 6, 0, `<span class="blade" style="top:30%;height:40%">${leds(5)}</span>`) + shadow(90, 13),
  chip: () => part(58, 6, 58, 0, 4, 0, "", `<div class="pins"></div><div class="die"></div>`) + part(24, 5, 24, 0, -2, 0, "", `<div class="die" style="inset:20%"></div>`) + shadow(90, 8),
  storage: () => [-15, 0, 15].map(y => part(66, 12, 38, 0, y, 0, `<div class="bays">${"<b></b>".repeat(6)}</div>`)).join("") + shadow(90, 22),
  antenna: () => part(46, 14, 28, 0, 16, 0, `<span class="blade" style="top:30%;height:40%">${leds(4)}</span>`) + part(3, 34, 3, 0, -8, 0)
    + [0, .8, 1.6].map(dl => `<div class="ring" style="width:34px;height:34px;left:-17px;top:-42px;transform:rotateX(90deg);animation-delay:-${dl}s"></div>`).join("") + shadow(80, 23)
};
const stages = [...document.querySelectorAll(".stage")];
stages.forEach(st => {
  const rig = st.querySelector(".rig"), kind = rig.dataset.kind;
  rig.innerHTML = KINDS[kind]();
  if (kind === "chip") rig.style.animationName = "spinChip";
  const scaler = document.createElement("div");
  scaler.className = "scaler"; scaler.style.cssText = "transform-style:preserve-3d;position:relative;width:0;height:0";
  rig.replaceWith(scaler); scaler.appendChild(rig);
  rig.style.animationDelay = `-${rnd(0, 20).toFixed(1)}s`;
});
const sheet = document.createElement("style");
sheet.textContent = "@keyframes spinChip{from{transform:rotateX(-48deg) rotateY(0)}to{transform:rotateX(-48deg) rotateY(360deg)}}";
document.head.appendChild(sheet);
function fit() {
  stages.forEach(st => {
    const box = st.getBoundingClientRect(), sc = st.firstElementChild;
    const base = st.id === "hero-stage" ? 360 : 96;
    sc.style.transform = `scale(${Math.min(box.width, box.height) / base})`;
  });
}
fit();
// pause 3D animation when off screen (saves battery on phones)
const vis = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("paused", !e.isIntersecting)), { rootMargin: "100px" });
stages.forEach(s => vis.observe(s));

if (!reduce && finePointer) {
  const hero = $("top"), heroSc = $("hero-stage").firstElementChild;
  hero.addEventListener("mousemove", e => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    photo.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 14}deg)`;
    heroSc.style.transform = heroSc.style.transform.replace(/ rotate.*$/, "") + ` rotateX(${-y * 10}deg) rotateY(${x * 16}deg)`;
  });
  hero.addEventListener("mouseleave", () => { photo.style.transform = ""; fit(); });
}

/* ================= the cable ================= */
const NS = "http://www.w3.org/2000/svg";
const svg = $("wire"), base = $("w-base"), dots = $("w-dots"), lit = $("w-lit"), stubsG = $("w-stubs"), packG = $("w-packets");
const nodes = [...document.querySelectorAll(".rn")];
let pathLen = 0, table = [];
const docRect = el => { const r = el.getBoundingClientRect(); return { l: r.left + scrollX, t: r.top + scrollY, w: r.width, cx: r.left + scrollX + r.width / 2, cy: r.top + scrollY + r.height / 2, b: r.bottom + scrollY, r: r.right + scrollX }; };
function rounded(pts, rad) {
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
    const a = Math.min(rad, Math.hypot(x1 - x0, y1 - y0) / 2), b = Math.min(rad, Math.hypot(x2 - x1, y2 - y1) / 2);
    d += ` L${x1 - Math.sign(x1 - x0) * a},${y1 - Math.sign(y1 - y0) * a} Q${x1},${y1} ${x1 + Math.sign(x2 - x1) * b},${y1 + Math.sign(y2 - y1) * b}`;
  }
  const L = pts[pts.length - 1]; return d + ` L${L[0]},${L[1]}`;
}
function layout() {
  fit();
  const W = document.documentElement.clientWidth, H = document.documentElement.scrollHeight;
  svg.setAttribute("width", W); svg.setAttribute("height", H); svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  const s = docRect(document.querySelector(".srv")), heroB = docRect($("top")).b;
  const ns = nodes.map(docRect), railX = ns[0].cx;
  const turnY = Math.max(s.b + 36, heroB - 28);
  const pts = [[s.cx, s.b], [s.cx, turnY], [railX, turnY], ...ns.map(n => [railX, n.cy])];
  const d = rounded(pts, 22);
  [base, dots, lit].forEach(p => p.setAttribute("d", d));
  pathLen = lit.getTotalLength();
  lit.style.strokeDasharray = pathLen;
  table = []; for (let l = 0; l <= pathLen; l += 24) table.push([l, lit.getPointAtLength(l).y]);
  stubsG.innerHTML = nodes.map((el, i) => {
    const lab = el.parentElement.querySelector(".label"), n = ns[i];
    if (!lab) return "";
    const y = docRect(lab).cy, x2 = docRect(lab).l - (n.w < 70 ? 6 : 10), k = n.r + (n.w < 70 ? 8 : 18);
    return `<path d="M${n.r + 2},${n.cy} L${k - 8},${n.cy} Q${k},${n.cy} ${k},${(n.cy + y) / 2} Q${k},${y} ${k + 8},${y} L${x2},${y}" fill="none" stroke="rgba(255,107,44,.55)" stroke-width="2" stroke-linecap="round" stroke-dasharray="0 7" class="flow"/>
      <circle cx="${x2 + 3}" cy="${y}" r="3.2" fill="#ff6b2c"/>
      <circle cx="${n.cx}" cy="${n.cy}" r="${n.w / 2 + (n.w < 70 ? 3 : 8)}" fill="rgba(14, 15, 17,.88)" stroke="rgba(255,107,44,.3)" stroke-dasharray="2 5"/>`;
  }).join("") + `<circle cx="${s.cx}" cy="${s.b}" r="4" fill="#ff6b2c"/>`;
  if (!reduce && !packG.childElementCount) {
    // packets ride the cable with native SVG animation — no per-frame JavaScript
    const count = 9;
    packG.innerHTML = Array.from({ length: count }, (_, i) =>
      `<circle r="${i % 3 ? 2.4 : 3.4}" fill="${i % 3 ? "#ffd9c7" : "#ffffff"}" filter="url(#glow)"><animateMotion dur="${Math.max(18, pathLen / 140).toFixed(1)}s" begin="-${(i * Math.max(18, pathLen / 140) / count).toFixed(1)}s" repeatCount="indefinite" calcMode="linear"><mpath href="#w-base" xlink:href="#w-base"/></animateMotion></circle>`).join("");
  }
  light();
}
let ticking = false;
function light() {
  ticking = false;
  if (!pathLen) return;
  const y = scrollY + innerHeight * .62;
  let l = 0; for (const [len, py] of table) { if (py <= y) l = len; else break; }
  lit.style.strokeDashoffset = pathLen - l;
}
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(light); } }, { passive: true });
let lt, lastW = 0, lastH = 0;
const relayout = () => {
  const w = document.documentElement.clientWidth, h = document.documentElement.scrollHeight;
  if (w === lastW && Math.abs(h - lastH) < 2) return;   // ignore phone toolbar show/hide
  lastW = w; lastH = h; layout();
};
new ResizeObserver(() => { clearTimeout(lt); lt = setTimeout(relayout, 120); }).observe(document.body);
addEventListener("load", () => { lastW = 0; relayout(); });
document.fonts?.ready.then(() => { lastW = 0; relayout(); });
relayout();
}
