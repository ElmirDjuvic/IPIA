var ploca = document.getElementById('vb'), statusEl = document.getElementById('status');
var BOJE = ['color1', 'color2', 'color3', 'color4', 'color5', 'color6'];
var SLIKE = ['slike/slika1.png', 'slike/slika2.png', 'slike/slika3.png', 'slike/slika4.png'];
var CITATI = [
  '“Svaka dovoljno napredna tehnologija jednaka je magiji.” – Arthur C. Clarke',
  '“Tehnologija je riječ koja opisuje nešto što još ne funkcionira.” – Douglas Adams',
  '“Ne osnivate zajednice. Zajednice već postoje. Pitanje koje treba postaviti je kako im možete pomoći da budu bolje.” – Mark Zuckerberg'
];
var KLJUC = 'ipi_visual_board';
function slucajno(niz) { return niz[Math.floor(Math.random() * niz.length)]; }

/* Povlačenje i brisanje stavki (pointer događaji rade i mišem i dodirom) */
function napraviStavku(el) {
  var pin = document.createElement('button'); pin.className = 'pin'; pin.type = 'button'; pin.textContent = '✖'; pin.title = 'Obriši';
  pin.onclick = function (e) { e.stopPropagation(); el.remove(); };
  pin.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
  el.appendChild(pin);
  var dx, dy, vuce = false;
  el.addEventListener('pointerdown', function (e) {
    if (e.target.isContentEditable && document.activeElement === e.target) return; // dozvoli označavanje teksta
    vuce = true; dx = e.clientX - el.offsetLeft; dy = e.clientY - el.offsetTop; el.setPointerCapture(e.pointerId);
    el.style.cursor = 'grabbing'; el.style.zIndex = ++napraviStavku.z;
  });
  el.addEventListener('pointermove', function (e) {
    if (!vuce) return;
    el.style.left = Math.max(0, Math.min(ploca.clientWidth - el.offsetWidth, e.clientX - dx)) + 'px';
    el.style.top = Math.max(0, Math.min(ploca.clientHeight - el.offsetHeight, e.clientY - dy)) + 'px';
  });
  ['pointerup', 'pointercancel'].forEach(function (n) { el.addEventListener(n, function () { vuce = false; el.style.cursor = 'grab'; }); });
  ploca.appendChild(el);
}
napraviStavku.z = 10;

function dodaj(klasa, sadrzaj, uredljivo, lijevo, gore) {
  var d = document.createElement('div');
  d.className = 'stavka ' + klasa;
  d.style.left = (lijevo !== undefined ? lijevo : Math.random() * (ploca.clientWidth - 240)) + 'px';
  d.style.top = (gore !== undefined ? gore : Math.random() * (ploca.clientHeight - 200)) + 'px';
  if (uredljivo) { d.contentEditable = 'true'; d.textContent = sadrzaj; } else d.innerHTML = sadrzaj;
  napraviStavku(d); return d;
}

document.getElementById('bBiljeska').onclick = function () { dodaj('note ' + slucajno(BOJE), 'Napiši nešto…', true); };
document.getElementById('bSlika').onclick = function () { dodaj('slika', '<img src="' + slucajno(SLIKE) + '" alt="Slika na ploči">', false); };
document.getElementById('bCitat').onclick = function () { dodaj('citat', slucajno(CITATI), true); };

function spremi() {
  var stavke = [].map.call(ploca.querySelectorAll('.stavka'), function (el) {
    var kopija = el.cloneNode(true); var p = kopija.querySelector('.pin'); if (p) p.remove();
    return { klasa: el.className.replace('stavka ', ''), html: kopija.innerHTML, uredljivo: el.isContentEditable, l: el.style.left, t: el.style.top };
  });
  try { localStorage.setItem(KLJUC, JSON.stringify(stavke)); statusEl.textContent = 'Spremljeno ✔ (' + stavke.length + ')'; }
  catch (e) { statusEl.textContent = 'Spremanje nije moguće u ovom pregledniku.'; }
}
function ucitaj() {
  try {
    (JSON.parse(localStorage.getItem(KLJUC)) || []).forEach(function (s) {
      var d = document.createElement('div'); d.className = 'stavka ' + s.klasa; d.innerHTML = s.html;
      d.style.left = s.l; d.style.top = s.t; if (s.uredljivo) d.contentEditable = 'true'; napraviStavku(d);
    });
  } catch (e) { /* prazna ploča */ }
}
document.getElementById('bSpremi').onclick = spremi;
document.getElementById('bOcisti').onclick = function () {
  IPI.potvrdi('Očistiti ploču?', 'Sve stavke bit će obrisane.', 'Očisti', function () { ploca.innerHTML = ''; localStorage.removeItem(KLJUC); statusEl.textContent = ''; });
};

ucitaj();
IPI.alati({ cilj: '#podrucje', naslov: 'Visual Board', datoteka: 'visual-board', tekst: function () {
  var n = ploca.querySelectorAll('.stavka').length; return 'Moj Visual Board ima ' + n + ' stavki (u prilogu je PDF).';
} });
