var TEKSTOVI = [
  'Putovao je van zemlje.', 'Letio je avionom.', 'Ima više od troje braće i sestara.', 'Ima pet ili više kućnih ljubimaca.', 'Voli jesti kisele krastavce.',
  'Igra košarku.', 'Voli Disney-eve crtane filmove.', 'Voli crtati.', 'Voli HTML.', 'Zna roniti.',
  'Omiljena boja je narančasta.', 'Ne voli plažu.', 'SLOBODAN PROSTOR', 'Dobar je u matematici.', 'Nema kućne ljubimce.',
  'Ne voli čokoladu.', 'Boji se pauka.', 'Voli peći kolačiće.', 'Svira instrument.', 'Alergičan je na mačke ili pse.',
  'Slavi rođendan u oktobru.', 'Voli jesti sir.', 'Igra online igre.', 'Ne voli pizzu.', 'Voli pjevati.'
];
var tabla = document.getElementById('bingo-tabla'), poruka = document.getElementById('bingo-poruka');
var polja = [];

function izgradi(promijesaj) {
  var tekst = TEKSTOVI.filter(function (t) { return t !== 'SLOBODAN PROSTOR'; });
  if (promijesaj) tekst.sort(function () { return Math.random() - 0.5; });
  tekst.splice(12, 0, 'SLOBODAN PROSTOR');
  tabla.innerHTML = ''; polja = [];
  for (var r = 0; r < 5; r++) {
    var tr = tabla.insertRow();
    for (var c = 0; c < 5; c++) {
      var td = tr.insertCell(), i = r * 5 + c;
      td.textContent = tekst[i]; polja.push(td);
      if (i === 12) { td.className = 'slobodno oznaceno'; td.style.textDecoration = 'none'; }
      else td.addEventListener('click', klik);
    }
  }
  poruka.textContent = '';
}

function klik(e) { e.currentTarget.classList.toggle('oznaceno'); provjeri(); }

function provjeri() {
  var linije = [], i;
  for (i = 0; i < 5; i++) {
    linije.push([0, 1, 2, 3, 4].map(function (k) { return i * 5 + k; }));
    linije.push([0, 1, 2, 3, 4].map(function (k) { return k * 5 + i; }));
  }
  linije.push([0, 6, 12, 18, 24], [4, 8, 12, 16, 20]);
  var bingo = linije.some(function (l) { return l.every(function (k) { return polja[k].classList.contains('oznaceno'); }); });
  poruka.textContent = bingo ? '🎉 BINGO! 🎉' : '';
}

document.getElementById('nova').onclick = function () { izgradi(true); };
izgradi(false);
IPI.alati({ cilj: '#podrucje', naslov: 'Bingo', datoteka: 'bingo', tekst: function () {
  var o = polja.filter(function (p) { return p.classList.contains('oznaceno') && !p.classList.contains('slobodno'); }).map(function (p) { return '- ' + p.textContent; });
  return 'Moj Bingo – označena polja (' + o.length + '):\n' + (o.join('\n') || '(još ništa)') + (poruka.textContent ? '\n\nBINGO!' : '');
} });
