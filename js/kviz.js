var forma = document.getElementById('kviz-forma'), rez = document.getElementById('kviz-rezultat');
var bodovi = null;

function provjeri() {
  var tacno = 0;
  for (var q = 1; q <= 5; q++) {
    var ulazi = forma.querySelectorAll('input[name=q' + q + ']'), ok = true;
    ulazi.forEach(function (u) {
      var treba = u.hasAttribute('data-t'), label = u.parentNode;
      label.classList.remove('tacno', 'netacno');
      if (treba) label.classList.add('tacno');
      else if (u.checked) label.classList.add('netacno');
      if (u.checked !== treba) ok = false;
    });
    if (ok) tacno++;
  }
  bodovi = tacno;
  rez.textContent = 'Rezultat: ' + tacno + ' od 5 tačnih odgovora' + (tacno === 5 ? ' 🏆' : '');
}

document.getElementById('provjeri').onclick = provjeri;
document.getElementById('ponovo').onclick = function () {
  forma.reset(); rez.textContent = ''; bodovi = null;
  forma.querySelectorAll('label').forEach(function (l) { l.classList.remove('tacno', 'netacno'); });
};
IPI.alati({ cilj: '#podrucje', naslov: 'Kviz', datoteka: 'kviz', tekst: function () {
  return bodovi === null ? 'Rješavam studentski kviz o HTML-u na IPI Akademiji!' : 'Na studentskom kvizu o HTML-u imam ' + bodovi + ' od 5 tačnih odgovora!';
} });
