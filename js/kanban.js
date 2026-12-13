var KLJUC = 'ipi_kanban', modal = document.getElementById('zadatakModal'), unos = document.getElementById('zadatakInput');
var liste = document.querySelectorAll('.lista');

function napraviZadatak(tekst) {
  var z = document.createElement('div'); z.className = 'zadatak'; z.draggable = true;
  var t = document.createElement('span'); t.textContent = tekst;
  var x = document.createElement('button'); x.type = 'button'; x.className = 'x'; x.textContent = '×'; x.title = 'Obriši';
  x.onclick = function () { z.remove(); spremi(); };
  z.appendChild(t); z.appendChild(x);
  z.addEventListener('dragstart', function () { z.classList.add('vucem'); });
  z.addEventListener('dragend', function () { z.classList.remove('vucem'); spremi(); });
  return z;
}

/* Drag & drop: zadatak se ubacuje ispred elementa koji je ispod pokazivača */
liste.forEach(function (lista) {
  lista.addEventListener('dragover', function (e) {
    e.preventDefault();
    var vuceni = document.querySelector('.vucem'); if (!vuceni) return;
    var poslije = [].filter.call(lista.querySelectorAll('.zadatak:not(.vucem)'), function (el) {
      var r = el.getBoundingClientRect(); return e.clientY < r.top + r.height / 2;
    })[0];
    lista.insertBefore(vuceni, poslije || null);
  });
});

function spremi() {
  var d = {}; document.querySelectorAll('.kolona').forEach(function (k) {
    d[k.dataset.status] = [].map.call(k.querySelectorAll('.zadatak span'), function (s) { return s.textContent; });
  });
  try { localStorage.setItem(KLJUC, JSON.stringify(d)); } catch (e) { /* ignoriši */ }
}
function ucitaj() {
  try {
    var d = JSON.parse(localStorage.getItem(KLJUC)) || {};
    document.querySelectorAll('.kolona').forEach(function (k) {
      (d[k.dataset.status] || []).forEach(function (t) { k.querySelector('.lista').appendChild(napraviZadatak(t)); });
    });
  } catch (e) { /* prazna ploča */ }
}

/* Pop-up: dodavanje zadatka */
function otvori() { modal.style.display = 'block'; unos.value = ''; unos.focus(); }
function dodaj() {
  var t = unos.value.trim(); if (!t) return;
  document.querySelector('[data-status=todo] .lista').appendChild(napraviZadatak(t)); modal.style.display = 'none'; spremi();
}
document.getElementById('dodajBtn').onclick = otvori;
document.getElementById('modalDodaj').onclick = dodaj;
document.getElementById('modalPonisti').onclick = function () { modal.style.display = 'none'; };
unos.addEventListener('keydown', function (e) { if (e.key === 'Enter') dodaj(); if (e.key === 'Escape') modal.style.display = 'none'; });
modal.addEventListener('click', function (e) { if (e.target === modal) modal.style.display = 'none'; });

document.getElementById('ocistiBtn').onclick = function () {
  IPI.potvrdi('Očisti cijelu ploču?', 'Ova se radnja ne može poništiti.', 'Očisti', function () { liste.forEach(function (l) { l.innerHTML = ''; }); spremi(); });
};
document.getElementById('pngBtn').onclick = function () { IPI.png(document.getElementById('podrucje'), 'kanban_board', this); };

ucitaj();
IPI.alati({ cilj: '#podrucje', naslov: 'Kanban Board', datoteka: 'kanban_board', tekst: function () {
  var s = ['To Do', 'In Progress', 'Done'], r = 'Moj Kanban Board:\n';
  document.querySelectorAll('.kolona').forEach(function (k, i) {
    var t = [].map.call(k.querySelectorAll('.zadatak span'), function (x) { return '  - ' + x.textContent; });
    r += '\n' + s[i] + ' (' + t.length + ')\n' + t.join('\n');
  });
  return r;
} });
