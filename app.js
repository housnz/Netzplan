// Netzplan: App-Logik. Keine Server, keine Konten. Das Training steckt im Link (#p=...).
"use strict";

const UEB = Object.fromEntries(UEBUNGEN.map(u => [u.id, u]));
const KEY_ENTWURF = "netzplan.entwurf", KEY_ROLLE = "netzplan.rolle";
const FARBE = { 1: "var(--locker)", 2: "var(--mittel)", 3: "var(--hoch)" };
const BELASTUNG = { 1: "locker", 2: "mittel", 3: "hoch" };

// Speicher kann in eingebetteten Ansichten gesperrt sein: dann ohne Speichern weiterarbeiten.
const speicher = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};

const S = {
  entwurf: ladeEntwurf(),
  link: null,          // Training aus einem geteilten Link
  quelle: "entwurf",   // "entwurf" oder "link"
  edit: false,
  screen: "training",  // "training", "bib", "detail"
  detail: null, zurueck: "bib",
  phase: "", thema: "", suche: ""
};
const plan = () => (S.quelle === "link" ? S.link : S.entwurf);

// ---------- Hilfen ----------
function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function heute() {
  const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}
function neuerPlan() { return { d: heute(), s: "20:00", e: "22:00", n: 1, sp: 12, f: [], b: [], c: {} }; }
function zuMin(hhmm) { const [h, m] = String(hhmm).split(":").map(Number); return (h || 0) * 60 + (m || 0); }
function zuZeit(min) { min = ((min % 1440) + 1440) % 1440; return String(Math.floor(min / 60)).padStart(2, "0") + ":" + String(min % 60).padStart(2, "0"); }
function tagLabel(d) {
  const t = new Date(d + "T12:00");
  if (isNaN(t)) return "Training";
  const s = t.toLocaleDateString("de-CH", { weekday: "long", day: "numeric", month: "numeric" });
  return s.charAt(0).toUpperCase() + s.slice(1);
}
function bereich(a, b) { return a === b ? String(a) : a + " bis " + b; }
let toastTimer;
function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("on");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("on"), 2600);
}

// Übung zu einem Block: aus der Bibliothek oder eigene Übung im Plan
function uebung(id, p = plan()) {
  if (UEB[id]) return UEB[id];
  if (p.c && p.c[id]) return { ...p.c[id], id, eigen: true };
  return null;
}
function farbe(u) { return u.p === "mobi" ? "var(--mobi)" : FARBE[u.int] || FARBE[2]; }

// ---------- Speichern und Link ----------
function ladeEntwurf() {
  try { const p = JSON.parse(speicher.get(KEY_ENTWURF)); if (p) return saeubern(p); } catch (e) {}
  return neuerPlan();
}
function speichern() { speicher.set(KEY_ENTWURF, JSON.stringify(S.entwurf)); }

// Daten aus einem fremden Link nur in bekannter Form übernehmen
function saeubern(p) {
  const str = (v, max) => String(v ?? "").slice(0, max);
  const zeit = v => (/^\d\d:\d\d$/.test(v) ? v : "20:00");
  const q = neuerPlan();
  if (/^\d{4}-\d\d-\d\d$/.test(p.d)) q.d = p.d;
  q.s = zeit(p.s); q.e = /^\d\d:\d\d$/.test(p.e) ? p.e : "22:00";
  q.n = p.n == 2 ? 2 : 1;
  q.sp = Math.min(30, Math.max(2, parseInt(p.sp) || 12));
  q.f = (Array.isArray(p.f) ? p.f : []).slice(0, 3).map(f => ({ t: str(f && f.t, 60), w: str(f && f.w, 120) })).filter(f => f.t);
  if (p.c && typeof p.c === "object") {
    for (const [id, u] of Object.entries(p.c).slice(0, 20)) {
      if (!/^c[a-z0-9]{1,12}$/.test(id) || !u) continue;
      q.c[id] = { t: str(u.t, 60) || "Eigene Übung", p: PHASEN[u.p] ? u.p : "schwer", int: [1, 2, 3].includes(+u.int) ? +u.int : 2, kurz: str(u.kurz, 400) };
    }
  }
  q.b = (Array.isArray(p.b) ? p.b : []).slice(0, 40)
    .filter(b => b && (b.x === "pause" || UEB[b.x] || q.c[b.x]))
    .map(b => ({ x: b.x, m: Math.min(120, Math.max(1, parseInt(b.m) || 10)), no: str(b.no, 160) }));
  return q;
}

function b64url(bytes) {
  let s = ""; for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function unb64url(s) {
  const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(bin, c => c.charCodeAt(0));
}
async function kodieren(p) {
  // Nur eigene Übungen mitschicken, die noch im Training vorkommen.
  const c = {};
  for (const b of p.b) if (p.c && p.c[b.x]) c[b.x] = p.c[b.x];
  const json = JSON.stringify({ ...p, c });
  if ("CompressionStream" in window) {
    const st = new Blob([json]).stream().pipeThrough(new CompressionStream("deflate-raw"));
    return "z" + b64url(new Uint8Array(await new Response(st).arrayBuffer()));
  }
  return "j" + b64url(new TextEncoder().encode(json));
}
async function dekodieren(code) {
  const bytes = unb64url(code.slice(1));
  if (code[0] === "z") {
    const st = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return JSON.parse(await new Response(st).text());
  }
  return JSON.parse(new TextDecoder().decode(bytes));
}
async function linkLaden() {
  const m = location.hash.match(/^#p=([zj][A-Za-z0-9_-]+)$/);
  if (!m) return;
  try {
    S.link = saeubern(await dekodieren(m[1]));
    S.quelle = "link"; S.edit = false; S.screen = "training";
  } catch (e) { toast("Der Link ist beschädigt und konnte nicht geöffnet werden."); }
}
function zuEntwurf() {
  S.quelle = "entwurf"; S.link = null;
  try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
}
async function teilenLink() {
  const p = plan();
  return (ONLINE_URL || location.origin + location.pathname) + "#p=" + await kodieren(p);
}
// Basis-Adresse der Online-Version. Leer = Adresse der aktuellen Seite.
const ONLINE_URL = "https://housnz.github.io/Netzplan/";
async function waLinkSetzen() {
  const a = document.getElementById("waLink");
  if (a) a.href = "https://wa.me/?text=" + encodeURIComponent(teilText(plan(), await teilenLink()));
}
function teilText(p, url) {
  const fokus = p.f.map(f => f.t).join(", ");
  return "🏐 Training " + tagLabel(p.d) + ", " + p.s + " bis " + p.e + (fokus ? "\nFokus: " + fokus : "") + "\n" + url;
}

// ---------- Plan ändern ----------
function aendern(fn) {
  if (S.quelle === "link") { S.entwurf = structuredClone(S.link); zuEntwurf(); toast("Training als dein Entwurf übernommen."); }
  fn(S.entwurf); speichern(); render();
}
function einfuegen(id, m) {
  const u = uebung(id, S.quelle === "link" ? S.link : S.entwurf);
  aendern(p => {
    const ord = PHASEN[u.p].ord;
    let pos = 0;
    p.b.forEach((b, i) => { const v = uebung(b.x, p); if (b.x !== "pause" && v && PHASEN[v.p].ord <= ord) pos = i + 1; });
    p.b.splice(pos, 0, { x: id, m, no: "" });
  });
  toast("„" + u.t + "“ eingefügt (" + PHASEN[u.p].gruppe + ", " + m + " Min).");
}
function standardMin(u) { return Math.round((u.min[0] + u.min[1]) / 2); }

// ---------- Kopfzeile ----------
function renderKopf() {
  const p = plan(), info = document.getElementById("hInfo");
  document.getElementById("hTitle").textContent = p.b.length || S.edit ? tagLabel(p.d) : "Netzplan";
  document.getElementById("hSub").textContent = p.s + " bis " + p.e + " · " + p.n + (p.n == 2 ? " Netze" : " Netz") + " · " + p.sp + " Spieler";
  info.classList.toggle("tap", S.edit && S.screen === "training");
  document.querySelectorAll("nav.tabs button").forEach(b => b.classList.toggle("on", b.dataset.go === (S.screen === "detail" ? S.zurueck : S.screen)));
  const trainer = speicher.get(KEY_ROLLE) === "trainer";
  document.body.classList.toggle("trainer", trainer);
  document.querySelectorAll(".role button").forEach(b => b.classList.toggle("on", (b.dataset.role === "trainer") === trainer));
}

// ---------- Training ----------
function renderTraining() {
  const p = plan();
  let h = "";
  if (S.quelle === "link") h += `<div class="banner"><span>Geteiltes Training</span><button data-act="meinEntwurf">Mein Entwurf ›</button></div>`;
  if (!p.b.length) {
    return h + `<div class="card empty"><h2>Noch kein Training</h2><p>Nimm eine Vorlage als Start oder stelle selbst Übungen zusammen.</p>
      <div class="actions"><button class="btn full" data-go="bib">Vorlage oder Übung wählen</button>
      <button class="btn sec full" data-act="eck">Datum, Zeit und Fokus</button></div></div>`;
  }
  if (p.f.length) {
    h += `<div class="card focus"><h2>Fokus heute</h2><ol>` +
      p.f.map(f => `<li><b>${esc(f.t)}.</b> ${f.w ? `<span class="why">${esc(f.w)}</span>` : ""}</li>`).join("") + `</ol></div>`;
  }
  h += `<div class="legend"><span><i style="background:var(--locker)"></i>locker</span><span><i style="background:var(--mobi)"></i>Mobi/Stabi</span><span><i style="background:var(--mittel)"></i>mittel</span><span><i style="background:var(--hoch)"></i>hoch</span></div>`;

  // Abschnitte nach Phase (Erwärmung, Hauptteil, Finish), Pausen gehören zum laufenden Abschnitt
  let t = zuMin(p.s), gruppe = null, schwer = 0, total = 0;
  const sektionen = [];
  p.b.forEach((b, i) => {
    const u = b.x === "pause" ? null : uebung(b.x, p);
    if (u && PHASEN[u.p].gruppe !== gruppe) { gruppe = PHASEN[u.p].gruppe; sektionen.push({ name: gruppe, min: 0, html: "" }); }
    if (!sektionen.length) sektionen.push({ name: "Start", min: 0, html: "" });
    const sek = sektionen[sektionen.length - 1];
    sek.html += blockHtml(b, u, i, t, u && u.p === "schwer" ? ++schwer : 0);
    if (u) sek.min += b.m;
    t += b.m; total += b.m;
  });
  h += sektionen.map(s => `<div class="phase"><span>${esc(s.name)}</span><span>${s.min} Min</span></div>` + s.html).join("");

  const verf = zuMin(p.e) - zuMin(p.s);
  h += `<div class="sum ${total !== verf ? "warn" : ""}">Geplant ${total} Min von ${verf} Min${total > verf ? " · " + (total - verf) + " Min zu viel" : total < verf ? " · " + (verf - total) + " Min frei" : ""}</div>`;

  if (S.edit) {
    h += `<div class="actions">
      <button class="btn" data-go="bib">+ Übung</button>
      <button class="btn sec" data-act="pause">+ Trinkpause</button>
      <button class="btn sec" data-act="eigen">+ Eigene Übung</button>
      <button class="btn sec" data-act="eck">Datum und Fokus</button>
      <button class="btn danger" data-act="leeren">Training leeren</button>
      <button class="btn" data-act="fertig">Fertig</button></div>`;
  } else if (document.body.dataset.einzeldatei && !ONLINE_URL) {
    h += `<div class="actions"><button class="btn full" data-act="bearbeiten">Bearbeiten</button></div>
      <p class="sum">Teilen per Link geht erst in der Online-Version.</p>`;
  } else {
    h += `<div class="actions">
      <a class="btn wa full" id="waLink" href="https://wa.me/" target="_blank" rel="noopener">In WhatsApp teilen</a>
      <button class="btn sec" data-act="kopieren">Link kopieren</button>
      <button class="btn sec" data-act="bearbeiten">Bearbeiten</button></div>`;
  }
  return h;
}

function blockHtml(b, u, i, start, schwerNr) {
  const tools = S.edit ? `<div class="tools">
    <button data-act="hoch" data-i="${i}" aria-label="Nach oben">↑</button><button data-act="runter" data-i="${i}" aria-label="Nach unten">↓</button>
    <button data-act="minus" data-i="${i}" aria-label="Eine Minute weniger">−</button><button class="min" data-act="minuten" data-i="${i}">${b.m} Min</button><button data-act="plus" data-i="${i}" aria-label="Eine Minute mehr">+</button>
    ${u ? `<button data-act="notiz" data-i="${i}" aria-label="Notiz">✎</button>` : ""}<button class="del" data-act="loeschen" data-i="${i}" aria-label="Entfernen">✕</button></div>` : "";
  if (!u) {
    return `<div class="block pause"><div class="bar"></div><div class="time"><b>${zuZeit(start)}</b></div><div class="txt">Trinkpause ${b.m} Min</div>${tools}</div>`;
  }
  const kind = u.p === "schwer" ? "Schwerpunkt " + schwerNr : PHASEN[u.p].name;
  return `<div class="block" data-open="${esc(b.x)}"><div class="bar" style="background:${farbe(u)}"></div>
    <div class="time"><b>${zuZeit(start)}</b><span>${b.m} Min</span></div>
    <div class="txt"><div class="kind">${esc(kind)}${u.eigen ? " · eigene Übung" : ""}</div>
      <div class="title">${esc(u.t)}${u.eigen ? "" : " ›"}</div>
      <div class="short">${esc(u.kurz)}</div>
      ${b.no ? `<div class="note">${esc(b.no)}</div>` : ""}
      ${u.coach ? `<div class="coach">Trainer: ${esc(u.coach)}</div>` : ""}</div>${tools}</div>`;
}

// ---------- Bibliothek ----------
function renderBib() {
  let h = `<h3 class="sec-title">Vorlagen</h3><div class="tpl">` +
    VORLAGEN.map(v => `<button data-vorlage="${v.id}"><b>${esc(v.t)}</b>${esc(v.info)} · ${v.b.reduce((s, b) => s + b[1], 0)} Min</button>`).join("") + `</div>`;
  h += `<h3 class="sec-title">Übungen</h3><button class="btn sec full" data-act="eigen" style="margin-bottom:10px">+ Eigene Übung kurz beschreiben</button><input class="search" id="suche" type="search" placeholder="Suchen, z. B. Annahme, Block, 3 gegen 3" value="${esc(S.suche)}">`;
  h += `<div class="chips" id="chipsPhase"></div><div class="chips" id="chipsThema"></div><div id="liste"></div>`;
  return h;
}
function renderListe() {
  const chip = (key, val, label) => `<button class="chip ${S[key] === val ? "on" : ""}" data-chip="${key}" data-val="${val}">${esc(label)}</button>`;
  document.getElementById("chipsPhase").innerHTML = chip("phase", "", "Alle Phasen") + Object.entries(PHASEN).map(([k, v]) => chip("phase", k, v.name.replace("Mobilisation / Stabilisation", "Mobi/Stabi").replace("Vorbereitende Übung", "Vorbereitend").replace("Abschluss / Cooldown", "Cooldown"))).join("");
  document.getElementById("chipsThema").innerHTML = chip("thema", "", "Alle Themen") + Object.entries(THEMEN).map(([k, v]) => chip("thema", k, v)).join("");
  const q = S.suche.trim().toLowerCase();
  const liste = UEBUNGEN.filter(u =>
    (!S.phase || u.p === S.phase) && (!S.thema || u.th.includes(S.thema)) &&
    (!q || [u.t, u.kurz, u.ziel, u.q ? "Swiss Volley" : "", ...u.th.map(t => THEMEN[t])].join(" ").toLowerCase().includes(q)));
  document.getElementById("liste").innerHTML = `<div class="count">${liste.length} von ${UEBUNGEN.length} Übungen</div>` +
    (liste.length ? liste.map(u => `<div class="lib" data-open="${u.id}"><div class="bar" style="background:${farbe(u)}"></div>
      <div class="t"><b>${esc(u.t)}</b><span>${esc(PHASEN[u.p].name)}${u.q ? " · Swiss Volley" : ""} · ${bereich(u.sp[0], u.sp[1])} Spieler · ${bereich(u.min[0], u.min[1])} Min</span></div>
      <button class="add" data-add="${u.id}" aria-label="Ins Training">+</button></div>`).join("")
      : `<div class="card empty"><p>Keine Übung passt. Filter lockern oder oben eine eigene Übung beschreiben.</p></div>`);
}
async function vorlageAnwenden(id) {
  const v = VORLAGEN.find(x => x.id === id);
  const hatInhalt = S.quelle === "entwurf" && S.entwurf.b.length;
  if (hatInhalt && !(await frage("Vorlage „" + v.t + "“ übernehmen? Die Übungen in deinem Entwurf werden ersetzt. Datum, Zeit und Fokus bleiben."))) return;
  aendern(p => { p.b = v.b.map(([x, m]) => ({ x, m, no: "" })); p.n = v.n; });
  S.screen = "training"; S.edit = false; render(); window.scrollTo(0, 0);
  toast("Vorlage übernommen. Mit „Bearbeiten“ anpassen.");
}

// ---------- Übung im Detail ----------
function renderDetail() {
  const u = uebung(S.detail);
  if (!u) return `<button class="back" data-act="zurueck">‹ Zurück</button><div class="card">Übung nicht gefunden.</div>`;
  let h = `<button class="back" data-act="zurueck">‹ Zurück</button>`;
  if (u.eigen) {
    return h + `<div class="card ex-head"><div class="kind">${esc(PHASEN[u.p].name)} · eigene Übung</div><h2>${esc(u.t)}</h2><div>${esc(u.kurz)}</div></div>`;
  }
  h += `<div class="card ex-head"><div class="kind">${esc(PHASEN[u.p].name)}</div><h2>${esc(u.t)}</h2><div>${esc(u.kurz)}</div>
    <div class="facts"><div><b>${bereich(u.min[0], u.min[1])}</b>Min</div><div><b>${bereich(u.sp[0], u.sp[1])}</b>Spieler</div>
    <div><b>${u.n ? u.n : "kein"}</b>Netz</div><div><b style="color:${u.p === "mobi" ? "#b45309" : farbe(u)}">${BELASTUNG[u.int]}</b>Belastung</div></div>
    <div class="tags">${u.th.map(t => `<span>${esc(THEMEN[t])}</span>`).join("")}</div></div>`;
  if (u.sk) h += `<div class="card"><h3>Aufbau</h3>${skizze(u.sk)}</div>`;
  if (u.st) h += `<div class="card"><h3>Stationen</h3>` + u.st.map(([n, d, hi], i) => `<div class="station"><b>${i + 1}. ${esc(n)}</b><div class="dos">${esc(d)}</div><div class="hint">${esc(hi)}</div></div>`).join("") + `</div>`;
  h += `<div class="card"><h3>Ziel</h3><div>${esc(u.ziel)}</div></div>`;
  h += `<div class="card"><h3>Ablauf</h3><ol class="steps">${u.ablauf.map(s => `<li>${esc(s)}</li>`).join("")}</ol></div>`;
  if (u.wertung) h += `<div class="card"><h3>Wertung</h3><div class="scorebox">${u.wertung.map(([pt, tx]) => `<span class="pl" style="color:${/^[−-]|Gegner/.test(pt) ? "#dc2626" : "#15803d"}">${esc(pt)}</span><span>${esc(tx)}</span>`).join("")}</div></div>`;
  h += `<div class="card"><h3>Worauf achten</h3><ul class="pts">${u.punkte.map(s => `<li>${esc(s)}</li>`).join("")}</ul></div>`;
  if (u.fr) h += `<div class="card"><h3>Fragen an die Spieler</h3><ul class="pts">${u.fr.map(s => `<li>${esc(s)}</li>`).join("")}</ul></div>`;
  h += `<div class="card trainer-only"><h3>${u.fehler.length ? "Für den Trainer: häufige Fehler" : "Für den Trainer"}</h3>${u.fehler.map(([f, k]) => `<div class="fk"><b>${esc(f)}</b><span>→ ${esc(k)}</span></div>`).join("")}
    <div class="fk"><b>Kurz in der Halle</b><span>${esc(u.coach)}</span></div></div>`;
  h += `<div class="hidden-hint">Häufige Fehler und Korrekturen: oben auf „Trainer“ umschalten.</div>`;
  h += `<div class="card"><h3>Varianten</h3><div class="var"><div><b style="color:#15803d">Leichter</b>${esc(u.leichter)}</div><div><b style="color:#dc2626">Schwerer</b>${esc(u.schwerer)}</div></div></div>`;
  h += `<div class="card"><h3>Material</h3><div>${esc(u.material)}</div></div>`;
  if (u.q) h += `<div class="card"><h3>Quelle</h3><div>Swiss Volley, veröffentlicht auf <a href="${esc(u.q)}" target="_blank" rel="noopener">mobilesport.ch</a> (Lizenz CC BY-NC-SA 4.0). Für H1 angepasst: ${esc(u.anp)}</div></div>`;
  h += `<div class="sticky"><button class="btn full" data-add="${u.id}">Ins Training (${standardMin(u)} Min)</button></div>`;
  return h;
}

// ---------- Feldskizze ----------
const PFEIL = {
  auf: ["#dc2626", "6 4", 2.2, "Aufschlag"], pass: ["#2563eb", "", 2.4, "Annahme/Abwehr"], zsp: ["#ea580c", "", 2.4, "Zuspiel"],
  ang: ["#111827", "", 2.6, "Angriff"], lauf: ["#6b7280", "2 4", 1.8, "Laufweg"], wurf: ["#16a34a", "7 4", 2, "Zuwurf / Zuspiel von aussen"]
};
const ROLLE = {
  A: ["#2563eb", "Aussen"], L: ["#2563eb", "Libero"], Z: ["#ea580c", "Zuspiel"], M: ["#0f766e", "Mitte"], D: ["#7c3aed", "Diagonal"],
  S: ["#dc2626", "Aufschlag"], F: ["#dc2626", "Fänger"], B: ["#64748b", "Block Gegner"], G: ["#64748b", "Gegner"], T: ["#111827", "Trainer"], X: ["#334155", "Spieler"]
};
function skizze(sk) {
  const K = 30, x0 = -1.5, B = 12, [y0, y1] = sk.v || [5.5, 19.5], H = (y1 - y0) * K;
  const X = x => ((x - x0) * K).toFixed(1), Y = y => ((y - y0) * K).toFixed(1);
  const el = sk.el || [], arten = new Set(), rollen = new Set();
  let o = `<svg class="court" viewBox="0 0 ${B * K} ${H.toFixed(0)}" role="img" aria-label="Feldskizze"><defs>` +
    Object.entries(PFEIL).map(([k, [c]]) => `<marker id="m-${k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${c}"/></marker>`).join("") + `</defs>`;
  if (sk.f !== 0) {
    o += `<rect x="${X(0)}" y="${Y(0)}" width="${9 * K}" height="${9 * K}" fill="#e9eef7"/><rect x="${X(0)}" y="${Y(9)}" width="${9 * K}" height="${9 * K}" fill="#fdf2e4"/>
      <rect x="${X(0)}" y="${Y(0)}" width="${9 * K}" height="${18 * K}" fill="none" stroke="#475569" stroke-width="2"/>
      <line x1="${X(0)}" y1="${Y(6)}" x2="${X(9)}" y2="${Y(6)}" stroke="#94a3b8" stroke-width="1.2"/><line x1="${X(0)}" y1="${Y(12)}" x2="${X(9)}" y2="${Y(12)}" stroke="#475569" stroke-width="1.2"/>
      <line x1="${X(-0.5)}" y1="${Y(9)}" x2="${X(9.5)}" y2="${Y(9)}" stroke="#111827" stroke-width="4"/>
      <text x="${X(9.6)}" y="${(+Y(9) + 4).toFixed(1)}" font-size="10" fill="#111827">Netz</text>`;
    if (y1 > 12.5) o += `<text x="${X(9.6)}" y="${(+Y(12) + 4).toFixed(1)}" font-size="10" fill="#64748b">3 m</text>`;
  }
  const art = t => el.filter(e => e[0] === t);
  for (const [, x, y, w, h, txt] of art("z")) {
    o += `<rect x="${X(x)}" y="${Y(y)}" width="${w * K}" height="${h * K}" rx="6" fill="#22c55e" fill-opacity=".16" stroke="#16a34a" stroke-dasharray="4 3"/>`;
    if (txt) o += `<text x="${X(x + w / 2)}" y="${(+Y(y + Math.min(h / 2, 0.6)) + 4).toFixed(1)}" font-size="10" fill="#15803d" text-anchor="middle">${esc(txt)}</text>`;
  }
  for (const [, x1, y1_, x2, y2] of art("l")) o += `<line x1="${X(x1)}" y1="${Y(y1_)}" x2="${X(x2)}" y2="${Y(y2)}" stroke="#475569" stroke-width="2" stroke-dasharray="8 5"/>`;
  for (const [, k, x1, y1_, x2, y2, bogen] of art("a")) {
    const [c, dash, w] = PFEIL[k]; arten.add(k);
    let d = `M${X(x1)},${Y(y1_)} `;
    if (bogen) {
      const mx = (x1 + x2) / 2, my = (y1_ + y2) / 2, dx = x2 - x1, dy = y2 - y1_, len = Math.hypot(dx, dy) || 1;
      d += `Q${X(mx - dy / len * bogen)},${Y(my + dx / len * bogen)} `;
    } else d += "L";
    d += `${X(x2)},${Y(y2)}`;
    o += `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${dash ? `stroke-dasharray="${dash}"` : ""} marker-end="url(#m-${k})"/>`;
  }
  for (const [, x, y] of art("k")) o += `<path d="M${X(x)},${(+Y(y) - 7).toFixed(1)} l6,11 h-12 z" fill="#f97316"/>`;
  for (const [, x, y, lab] of art("p")) {
    const r = ROLLE[lab] || ROLLE.X; if (!/^\d$/.test(lab)) rollen.add(ROLLE[lab] ? lab : "X");
    o += lab === "T" ? `<rect x="${(+X(x) - 12).toFixed(1)}" y="${(+Y(y) - 12).toFixed(1)}" width="24" height="24" rx="5" fill="${r[0]}"/>`
      : `<circle cx="${X(x)}" cy="${Y(y)}" r="12" fill="${r[0]}"/>`;
    o += `<text x="${X(x)}" y="${(+Y(y) + 4).toFixed(1)}" font-size="11" font-weight="700" fill="#fff" text-anchor="middle">${esc(lab)}</text>`;
  }
  for (const [, x, y, txt] of art("t")) o += `<text x="${X(x)}" y="${Y(y)}" font-size="11" fill="#334155" text-anchor="middle">${esc(txt)}</text>`;
  o += `</svg>`;
  const lg = [...arten].map(k => { const [c, dash, w, name] = PFEIL[k]; return `<span><svg width="26" height="8"><line x1="0" y1="4" x2="26" y2="4" stroke="${c}" stroke-width="${w}" ${dash ? `stroke-dasharray="${dash}"` : ""}/></svg>${name}</span>`; });
  if (art("z").length) lg.push(`<span><svg width="26" height="10"><rect x="1" y="1" width="24" height="8" rx="2" fill="#22c55e" fill-opacity=".2" stroke="#16a34a" stroke-dasharray="3 2"/></svg>Zone</span>`);
  if (art("k").length) lg.push(`<span><svg width="26" height="12"><path d="M13,0 l6,11 h-12 z" fill="#f97316"/></svg>Hütchen</span>`);
  const rl = [...rollen].filter(r => !/^\d$/.test(r)).map(r => `${r} ${ROLLE[r][1]}`).join(" · ");
  return o + `<div class="lg">${lg.join("")}</div>` + (rl ? `<div class="lg" style="grid-template-columns:1fr">${esc(rl)}</div>` : "");
}

// ---------- Eigene Dialoge (confirm und prompt sind in eingebetteten Ansichten gesperrt) ----------
// frage(text) liefert true/false, frage(text, wert) liefert den Text oder null.
function frage(text, wert) {
  return new Promise(res => {
    const d = document.getElementById("dlgFrage"), inp = document.getElementById("frEingabe");
    document.getElementById("frText").textContent = text;
    inp.hidden = wert === undefined; inp.value = wert ?? "";
    d.returnValue = "";
    d.onclose = () => { const ok = d.returnValue === "ok"; res(wert === undefined ? ok : ok ? inp.value : null); };
    d.showModal();
  });
}
document.addEventListener("click", e => { const b = e.target.closest("[data-close]"); if (b) b.closest("dialog").close(b.dataset.close); });
document.addEventListener("submit", e => { e.preventDefault(); e.target.closest("dialog")?.close("ok"); });

// ---------- Render und Ereignisse ----------
function render() {
  renderKopf();
  const main = document.getElementById("main");
  if (S.screen === "training") { main.innerHTML = renderTraining(); waLinkSetzen(); }
  else if (S.screen === "bib") { main.innerHTML = renderBib(); renderListe(); }
  else main.innerHTML = renderDetail();
}
function zeige(screen) { S.screen = screen; render(); window.scrollTo(0, 0); }

document.addEventListener("click", async e => {
  const el = e.target.closest("[data-go],[data-act],[data-add],[data-open],[data-chip],[data-vorlage],[data-role]");
  if (!el) return;
  const d = el.dataset;
  if (d.role) { speicher.set(KEY_ROLLE, d.role); renderKopf(); return; }
  if (d.go) return zeige(d.go);
  if (d.add) { e.stopPropagation(); const u = UEB[d.add]; return einfuegen(d.add, standardMin(u)); }
  if (d.vorlage) return vorlageAnwenden(d.vorlage);
  if (d.chip) { S[d.chip] = S[d.chip] === d.val ? "" : d.val; return renderListe(); }
  if (d.open) { if (S.edit && S.screen === "training") return; S.zurueck = S.screen; S.detail = d.open; return zeige("detail"); }
  const i = +d.i;
  switch (d.act) {
    case "zurueck": return zeige(S.zurueck);
    case "meinEntwurf": zuEntwurf(); return render();
    case "bearbeiten":
      if (S.quelle === "link") {
        if (S.entwurf.b.length && !(await frage("Dieses geteilte Training als deinen Entwurf übernehmen? Dein bisheriger Entwurf wird ersetzt."))) return;
        S.entwurf = structuredClone(S.link); zuEntwurf(); speichern();
      }
      S.edit = true; return render();
    case "fertig": S.edit = false; render(); return window.scrollTo(0, 0);
    case "hoch": case "runter": {
      const j = d.act === "hoch" ? i - 1 : i + 1;
      return aendern(p => { if (j >= 0 && j < p.b.length) [p.b[i], p.b[j]] = [p.b[j], p.b[i]]; });
    }
    case "minus": return aendern(p => { p.b[i].m = Math.max(1, p.b[i].m - 1); });
    case "plus": return aendern(p => { p.b[i].m = Math.min(120, p.b[i].m + 1); });
    case "minuten": {
      const v = await frage("Minuten für diesen Block:", plan().b[i].m);
      if (v !== null && parseInt(v) > 0) aendern(p => { p.b[i].m = Math.min(120, parseInt(v)); });
      return;
    }
    case "notiz": {
      const v = await frage("Notiz für diesen Block (z. B. Rotation, Gruppen, Regeländerung):", plan().b[i].no || "");
      if (v !== null) aendern(p => { p.b[i].no = v.trim().slice(0, 160); });
      return;
    }
    case "loeschen": return aendern(p => { p.b.splice(i, 1); });
    case "pause": return aendern(p => { p.b.push({ x: "pause", m: 2, no: "" }); });
    case "leeren": if (await frage("Alle Übungen aus diesem Training entfernen?")) aendern(p => { p.b = []; p.c = {}; }); return;
    case "eck": return eckdatenOeffnen();
    case "eigen":
      // Aus der Bibliothek: gewählte Phase gleich übernehmen.
      document.getElementById("selPhase").value = S.screen === "bib" && S.phase ? S.phase : "schwer";
      return document.getElementById("dlgEigen").showModal();
    case "kopieren": {
      const url = await teilenLink();
      try { await navigator.clipboard.writeText(teilText(plan(), url)); toast("Link kopiert."); }
      catch (err) { frage("Kopieren klappt hier nicht. Link von Hand markieren und kopieren:", url); }
      return;
    }
  }
});

document.getElementById("hInfo").addEventListener("click", () => { if (S.edit && S.screen === "training") eckdatenOeffnen(); });
document.addEventListener("input", e => { if (e.target.id === "suche") { S.suche = e.target.value; renderListe(); } });

function eckdatenOeffnen() {
  const p = plan(), f = document.getElementById("fEck");
  f.d.value = p.d; f.s.value = p.s; f.e.value = p.e; f.n.value = p.n; f.sp.value = p.sp;
  for (let k = 0; k < 3; k++) { f["f" + k + "t"].value = p.f[k] ? p.f[k].t : ""; f["f" + k + "w"].value = p.f[k] ? p.f[k].w : ""; }
  document.getElementById("dlgEck").showModal();
}
document.getElementById("dlgEck").addEventListener("close", e => {
  if (e.target.returnValue !== "ok") return;
  const f = document.getElementById("fEck");
  aendern(p => {
    p.d = f.d.value || p.d; p.s = f.s.value || p.s; p.e = f.e.value || p.e; p.n = +f.n.value; p.sp = Math.min(30, Math.max(2, parseInt(f.sp.value) || p.sp));
    p.f = [0, 1, 2].map(k => ({ t: f["f" + k + "t"].value.trim(), w: f["f" + k + "w"].value.trim() })).filter(x => x.t);
  });
});
document.getElementById("selPhase").innerHTML = Object.entries(PHASEN).map(([k, v]) => `<option value="${k}" ${k === "schwer" ? "selected" : ""}>${esc(v.name)}</option>`).join("");
document.getElementById("dlgEigen").addEventListener("close", e => {
  const f = document.getElementById("fEigen");
  if (e.target.returnValue === "ok" && !f.t.value.trim()) { toast("Titel fehlt, Übung nicht eingefügt."); }
  else if (e.target.returnValue === "ok") {
    const id = "c" + Date.now().toString(36);
    aendern(p => { p.c[id] = { t: f.t.value.trim().slice(0, 60), p: f.p.value, int: +f.int.value, kurz: f.kurz.value.trim().slice(0, 400) }; });
    einfuegen(id, Math.min(90, Math.max(1, parseInt(f.m.value) || 10)));
  }
  f.reset();
});

window.addEventListener("hashchange", async () => { await linkLaden(); render(); });
if ("serviceWorker" in navigator && location.protocol.startsWith("http") && !document.body.dataset.einzeldatei) {
  // Kommt eine neue Version an, Seite einmal neu laden, damit sie sofort gilt.
  if (navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener("controllerchange", () => location.reload(), { once: true });
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
linkLaden().then(render);
