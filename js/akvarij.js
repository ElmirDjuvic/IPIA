/* Interaktivni akvarij – emoji ribe i biljke, povlačenje, brisanje, boje, zone staništa, animacija, localStorage */
var ZLATNA = '<svg viewBox="0 0 64 40" width="54" height="34" aria-label="Zlatna ribica"><path d="M4 20Q18 2 40 8Q52 12 54 20Q52 28 40 32Q18 38 4 20Z" fill="#ff9a1f"/><path d="M52 20L63 8V32Z" fill="#ff7a00"/><path d="M26 10Q31 20 26 30" stroke="#e86f00" fill="none" stroke-width="2"/><circle cx="14" cy="17" r="3.2" fill="#fff"/><circle cx="13" cy="17" r="1.6" fill="#222"/></svg>';
var TIPOVI = {
  srdela:   { naziv: 'Srdela',        em: '🐟', grupa: 'ribe',   zona: 'povrsina', vel: 44, brz: 60 },
  zlatna:   { naziv: 'Zlatna ribica', svg: ZLATNA, grupa: 'ribe', zona: 'povrsina', vel: 44, brz: 40 },
  klaun:    { naziv: 'Klaun riba',    em: '🐠', grupa: 'ribe',   zona: 'sredina',  vel: 46, brz: 45 },
  pas:      { naziv: 'Morski pas',    em: '🦈', grupa: 'ribe',   zona: 'sredina',  vel: 60, brz: 70 },
  napuhaca: { naziv: 'Napuhača',      em: '🐡', grupa: 'ribe',   zona: 'dno',      vel: 46, brz: 28 },
  dupin:    { naziv: 'Dupin',         em: '🐬', grupa: 'ostalo', zona: 'povrsina', vel: 56, brz: 80 },
  lignja:   { naziv: 'Lignja',        em: '🦑', grupa: 'ostalo', zona: 'sredina',  vel: 48, brz: 35 },
  hobotnica:{ naziv: 'Hobotnica',     em: '🐙', grupa: 'ostalo', zona: 'dno',      vel: 48, brz: 22 },
  trava:    { naziv: 'Trava',         em: '🌿', grupa: 'dekor',  vel: 52 },
  biljka:   { naziv: 'Biljka',        em: '🌱', grupa: 'dekor',  vel: 44 },
  koral:    { naziv: 'Koral',         em: '🪸', grupa: 'dekor',  vel: 54 },
  skoljka:  { naziv: 'Školjka',       em: '🐚', grupa: 'dekor',  vel: 36 },
  kamen:    { naziv: 'Kamenčić',      em: '🪨', grupa: 'dekor',  vel: 38 }
};
var PIJESAK = 64, KLJUC = 'ipi_akvarij_v1';
var tank = document.getElementById('akvarij'), soba = document.getElementById('soba');
var stavke = [], odabrana = null, pauza = false, hrana = [], zadnji = 0, brojId = 0;

function W() { return tank.clientWidth; } function H() { return tank.clientHeight; }
function slucajno(a, b) { return a + Math.random() * (b - a); }

/* ----- zone staništa: površina, sredina, dno ----- */
function opseg(s) {
  var t = TIPOVI[s.tip], h = H(), v = t.vel;
  if (t.zona === 'povrsina') return [4, h * 0.30 - v + 10];
  if (t.zona === 'sredina') return [h * 0.30 + 4, h * 0.62 - v + 10];
  return [h * 0.62 + 4, h - PIJESAK - v + 18];
}
function stezi(s) {
  var t = TIPOVI[s.tip]; s.x = Math.max(0, Math.min(W() - t.vel, s.x));
  if (t.grupa === 'dekor') s.y = Math.max(0, Math.min(H() - t.vel, s.y));
  else { var o = opseg(s); s.y = Math.max(o[0], Math.min(Math.max(o[0], o[1]), s.y)); }
}

/* ----- stavke ----- */
function napravi(tip, x, y, smjer) {
  var t = TIPOVI[tip], s = { id: ++brojId, tip: tip, x: x, y: y, smjer: smjer || (Math.random() < .5 ? -1 : 1), faza: Math.random() * 6 };
  var el = document.createElement('div');
  el.className = 'zivo' + (t.grupa === 'dekor' ? ' dekor' : ''); el.style.fontSize = t.vel + 'px'; el.title = t.naziv;
  el.innerHTML = '<span class="unutra-s">' + (t.svg || t.em) + '</span>'; s.el = el;
  el.addEventListener('pointerdown', function (e) { poceciVucu(e, s); });
  el.addEventListener('dblclick', function () { ukloni(s); });
  tank.appendChild(el); stavke.push(s); stezi(s); s.base = s.y; crtaj(s); return s;
}
function dodaj(tip) {
  var t = TIPOVI[tip], x = slucajno(10, Math.max(20, W() - t.vel - 10)), y;
  if (t.grupa === 'dekor') y = H() - PIJESAK - t.vel + slucajno(8, 40);
  else { var o = opseg({ tip: tip }); y = slucajno(o[0], Math.max(o[0], o[1])); }
  odaberi(napravi(tip, x, y)); spremi(); azuriraj();
}
function ukloni(s) { s.el.remove(); stavke = stavke.filter(function (k) { return k !== s; }); if (odabrana === s) odabrana = null; spremi(); azuriraj(); }
function odaberi(s) { if (odabrana) odabrana.el.classList.remove('oznacen'); odabrana = s; if (s) s.el.classList.add('oznacen'); }
function crtaj(s, bob) {
  s.el.style.left = s.x + 'px'; s.el.style.top = (s.y + (bob || 0)) + 'px';
  var t = TIPOVI[s.tip]; if (t.grupa !== 'dekor') s.el.firstChild.style.transform = s.smjer > 0 ? 'scaleX(-1)' : 'none';
}

/* ----- povlačenje (miš i dodir) ----- */
function poceciVucu(e, s) {
  e.preventDefault(); e.stopPropagation(); odaberi(s); s.vuce = true;
  var r = tank.getBoundingClientRect(), dx = e.clientX - r.left - tank.clientLeft - s.x, dy = e.clientY - r.top - tank.clientTop - s.y;
  s.el.style.cursor = 'grabbing'; s.el.setPointerCapture(e.pointerId);
  function pomak(ev) {
    var rr = tank.getBoundingClientRect(); s.x = ev.clientX - rr.left - tank.clientLeft - dx; s.y = ev.clientY - rr.top - tank.clientTop - dy; stezi(s); crtaj(s);
  }
  function kraj() {
    s.vuce = false; s.base = s.y; s.el.style.cursor = 'grab';
    s.el.removeEventListener('pointermove', pomak); s.el.removeEventListener('pointerup', kraj); s.el.removeEventListener('pointercancel', kraj); spremi();
  }
  s.el.addEventListener('pointermove', pomak); s.el.addEventListener('pointerup', kraj); s.el.addEventListener('pointercancel', kraj);
}
tank.addEventListener('pointerdown', function () { odaberi(null); });
document.addEventListener('keydown', function (e) { if (e.key === 'Delete' && odabrana) ukloni(odabrana); });

/* ----- boje vode i pozadine ----- */
function mijesaj(hex, k) { // k>0 posvijetli prema bijeloj, k<0 potamni prema crnoj
  var n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(function (v) { return Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)); });
  return 'rgb(' + c.join(',') + ')';
}
function postaviVodu(hex) { tank.style.background = 'linear-gradient(' + mijesaj(hex, .45) + ',' + hex + ' 55%,' + mijesaj(hex, -.4) + ')'; document.getElementById('voda').value = hex; spremi(); }
function postaviSobu(hex) { soba.style.background = hex; document.getElementById('sobaBoja').value = hex; spremi(); }
document.getElementById('voda').oninput = function () { postaviVodu(this.value); };
document.getElementById('sobaBoja').oninput = function () { postaviSobu(this.value); };
[['Plava', '#4aa8d8'], ['Tirkizna', '#2ec4b6'], ['Zelena', '#5cb85c'], ['Noć', '#1b2a49']].forEach(function (p) {
  var b = document.createElement('button'); b.type = 'button'; b.textContent = p[0]; b.onclick = function () { postaviVodu(p[1]); };
  document.getElementById('vodePredlosci').appendChild(b);
});

/* ----- paleta ----- */
Object.keys(TIPOVI).forEach(function (k) {
  var t = TIPOVI[k], b = document.createElement('button'); b.type = 'button';
  b.innerHTML = '<span class="em">' + (t.svg ? t.svg.replace('width="54" height="34"', 'width="26" height="16"') : t.em) + '</span> ' + t.naziv; b.onclick = function () { dodaj(k); };
  document.getElementById(t.grupa).appendChild(b);
});

/* ----- animacija: plivanje, mjehurići, hrana ----- */
function petlja(vr) {
  var dt = Math.min(0.05, (vr - zadnji) / 1000 || 0); zadnji = vr;
  if (!pauza) {
    stavke.forEach(function (s) {
      var t = TIPOVI[s.tip]; if (t.grupa === 'dekor' || s.vuce) return;
      s.x += s.smjer * t.brz * dt; s.faza += dt;
      if (s.x <= 0) { s.x = 0; s.smjer = 1; } else if (s.x >= W() - t.vel) { s.x = W() - t.vel; s.smjer = -1; }
      var o = opseg(s); s.y = Math.max(o[0], Math.min(Math.max(o[0], o[1]), s.base + Math.sin(s.faza * 0.8) * 14));
      crtaj(s, Math.sin(s.faza * 3) * 2);
    });
  }
  hrana = hrana.filter(function (h) {
    h.y += 55 * dt; h.el.style.top = h.y + 'px';
    var pojedena = stavke.some(function (s) {
      var t = TIPOVI[s.tip]; return t.grupa === 'ribe' || t.grupa === 'ostalo' ? Math.abs(s.x + t.vel / 2 - h.x) < t.vel * 0.6 && Math.abs(s.y + t.vel / 2 - h.y) < t.vel * 0.6 : false;
    });
    if (pojedena || h.y > H() - PIJESAK + 10) { h.el.remove(); return false; } return true;
  });
  requestAnimationFrame(petlja);
}
setInterval(function () {
  if (pauza || document.hidden) return;
  var m = document.createElement('div'), d = slucajno(5, 14); m.className = 'mjehur';
  m.style.width = m.style.height = d + 'px'; m.style.left = slucajno(10, W() - 20) + 'px'; tank.appendChild(m);
  m.addEventListener('animationend', function () { m.remove(); });
}, 900);
document.getElementById('hrana').onclick = function () {
  for (var i = 0; i < 8; i++) { var e = document.createElement('div'); e.className = 'hrana'; var x = slucajno(20, W() - 20); e.style.left = x + 'px'; e.style.top = '0px'; tank.appendChild(e); hrana.push({ el: e, x: x, y: -slucajno(0, 60) }); }
};

/* ----- dugmad ----- */
document.getElementById('pauza').onclick = function () { pauza = !pauza; this.textContent = pauza ? '▶ Nastavi' : '⏸ Pauza'; };
document.getElementById('zone').onclick = function () { tank.classList.toggle('zone-sakrij'); };
document.getElementById('brisi').onclick = function () { if (odabrana) ukloni(odabrana); else alert('Prvo klikni na ribu ili dekoraciju koju želiš obrisati.'); };
document.getElementById('ocisti').onclick = function () {
  IPI.potvrdi('Isprazniti akvarij?', 'Sve ribe i dekoracije bit će uklonjene.', 'Isprazni', function () { stavke.slice().forEach(ukloni); });
};
function zaSnimanje(f) { odaberi(null); return f(); }
document.getElementById('png').onclick = function () { var b = this; zaSnimanje(function () { IPI.png(soba, 'moj_akvarij', b); }); };

/* ----- spremanje u localStorage ----- */
function azuriraj() {
  var r = stavke.filter(function (s) { return TIPOVI[s.tip].grupa === 'ribe'; }).length, o = stavke.filter(function (s) { return TIPOVI[s.tip].grupa === 'ostalo'; }).length, d = stavke.length - r - o;
  document.getElementById('brojac').textContent = 'Ribe: ' + r + ' · Morska bića: ' + o + ' · Dekoracije: ' + d;
}
function spremi() {
  try { localStorage.setItem(KLJUC, JSON.stringify({ voda: document.getElementById('voda').value, soba: document.getElementById('sobaBoja').value,
    stavke: stavke.map(function (s) { return { tip: s.tip, x: Math.round(s.x), y: Math.round(s.y), smjer: s.smjer }; }) })); } catch (e) { /* bez spremanja */ }
}
function pokreni() {
  var d = null; try { d = JSON.parse(localStorage.getItem(KLJUC)); } catch (e) { /* nema */ }
  if (d && d.stavke) {
    postaviVodu(d.voda || '#4aa8d8'); postaviSobu(d.soba || '#7b7775');
    d.stavke.forEach(function (s) { if (TIPOVI[s.tip]) napravi(s.tip, s.x, s.y, s.smjer); });
  } else {
    postaviVodu('#4aa8d8'); postaviSobu('#7b7775');
    ['srdela', 'klaun', 'napuhaca'].forEach(function (t) { var o = opseg({ tip: t }); napravi(t, slucajno(40, W() - 100), slucajno(o[0], o[1])); });
    ['trava', 'koral', 'skoljka'].forEach(function (t, i) { napravi(t, 80 + i * 260, H() - PIJESAK - TIPOVI[t].vel + 24); });
  }
  azuriraj(); requestAnimationFrame(petlja);
}
pokreni();
IPI.alati({ cilj: '#soba', naslov: 'Akvarij', datoteka: 'moj_akvarij', tekst: function () {
  var imena = stavke.map(function (s) { return TIPOVI[s.tip].naziv; }); return 'Pogledaj moj akvarij! ' + document.getElementById('brojac').textContent + '\nStanovnici i dekoracije: ' + imena.join(', ');
} });
