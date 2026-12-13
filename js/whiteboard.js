var platno = document.getElementById('tabla'), ctx = platno.getContext('2d');
var boja = document.getElementById('boja'), cetka = document.getElementById('cetka'), gumicaBtn = document.getElementById('gumica');
var crta = false, brise = false, ima = false;

function bijelo() { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, platno.width, platno.height); }
function tacka(e) {
  var r = platno.getBoundingClientRect();
  return { x: (e.clientX - r.left) * platno.width / r.width, y: (e.clientY - r.top) * platno.height / r.height };
}
function stil() { ctx.lineWidth = brise ? cetka.value * 3 : cetka.value; ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = brise ? '#fff' : boja.value; }

platno.addEventListener('pointerdown', function (e) {
  crta = true; ima = true; platno.setPointerCapture(e.pointerId);
  var p = tacka(e); stil(); ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + 0.01, p.y); ctx.stroke();
});
platno.addEventListener('pointermove', function (e) {
  if (!crta) return; var p = tacka(e); ctx.lineTo(p.x, p.y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(p.x, p.y);
});
['pointerup', 'pointercancel'].forEach(function (n) { platno.addEventListener(n, function () { crta = false; ctx.beginPath(); }); });

boja.oninput = function () { brise = false; gumicaBtn.textContent = 'Briši'; };
gumicaBtn.onclick = function () { brise = !brise; gumicaBtn.textContent = brise ? 'Piši' : 'Briši'; };
document.getElementById('ocisti').onclick = function () {
  IPI.potvrdi('Čista ploča?', 'Cijeli crtež bit će obrisan.', 'Obriši', function () { bijelo(); ima = false; });
};
document.getElementById('snimiPng').onclick = function () { IPI.preuzmi(platno.toDataURL('image/png'), 'moj_crtez.png'); };

bijelo();
IPI.alati({ cilj: '#podrucje', naslov: 'Whiteboard', datoteka: 'whiteboard', tekst: function () {
  return ima ? 'Pogledaj moj crtež sa Whiteboarda (u prilogu je PDF).' : 'Crtam na interaktivnom Whiteboardu IPI Akademije!';
} });
