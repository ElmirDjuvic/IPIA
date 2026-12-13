/* Zajednički alati za sve stranice: "Snimi kao PDF", "Pošalji mailom" (pop-up) i potvrda brisanja. */
(function () {
  var IPI = (window.IPI = {});

  function el(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function dugme(tekst, klasa) { var b = document.createElement('button'); b.type = 'button'; b.textContent = tekst; if (klasa) b.className = klasa; return b; }

  /* ---------- Snimanje elementa u PNG / PDF (html2canvas + jsPDF) ---------- */
  IPI.slika = function (cilj) {
    if (!window.html2canvas) { alert('Biblioteka html2canvas nije učitana.'); return Promise.reject(); }
    return html2canvas(cilj, { scale: 2, backgroundColor: '#ffffff', useCORS: true });
  };

  IPI.preuzmi = function (url, ime) {
    var a = document.createElement('a'); a.href = url; a.download = ime; document.body.appendChild(a); a.click(); a.remove();
  };

  IPI.png = function (cilj, ime, gumb) {
    var staro = gumb && gumb.textContent; if (gumb) { gumb.disabled = true; gumb.textContent = 'Pripremam…'; }
    return IPI.slika(cilj).then(function (c) { IPI.preuzmi(c.toDataURL('image/png'), ime + '.png'); })
      .finally(function () { if (gumb) { gumb.disabled = false; gumb.textContent = staro; } });
  };

  IPI.pdf = function (cilj, ime, gumb) {
    if (!window.jspdf) { alert('Biblioteka jsPDF nije učitana.'); return; }
    var staro = gumb && gumb.textContent; if (gumb) { gumb.disabled = true; gumb.textContent = 'Pripremam…'; }
    return IPI.slika(cilj).then(function (c) {
      var pdf = new window.jspdf.jsPDF({ orientation: c.width > c.height ? 'l' : 'p', unit: 'mm', format: 'a4' });
      var m = 10, sw = pdf.internal.pageSize.getWidth() - 2 * m, sh = pdf.internal.pageSize.getHeight() - 2 * m;
      var k = Math.min(sw / c.width, sh / c.height), w = c.width * k, h = c.height * k;
      pdf.addImage(c.toDataURL('image/png'), 'PNG', m + (sw - w) / 2, m, w, h);
      pdf.save(ime + '.pdf');
    }).finally(function () { if (gumb) { gumb.disabled = false; gumb.textContent = staro; } });
  };

  /* ---------- Pop-up za slanje mailom (mailto metoda) ---------- */
  var modal;
  function napraviModal() {
    modal = el('<div class="modal" id="mailModal"><div class="modal-content">' +
      '<h3>Pošalji mailom</h3><input type="email" id="mailInput" placeholder="ime.prezime@primjer.ba" autocomplete="email">' +
      '<p class="greska" id="mailGreska"></p>' +
      '<p class="napomena">Otvorit će se tvoj mail program. Mailto ne može priložiti datoteku, zato prvo klikni „Snimi kao PDF” pa PDF dodaj u mail.</p>' +
      '<div class="modal-buttons"><button type="button" id="mailPosalji">Pošalji</button><button type="button" id="mailPonisti" class="sekundarno">Poništi</button></div>' +
      '</div></div>');
    document.body.appendChild(modal);
    modal.addEventListener('click', function (e) { if (e.target === modal) modal.style.display = 'none'; });
    modal.querySelector('#mailPonisti').onclick = function () { modal.style.display = 'none'; };
  }

  function adresaStranice() {
    try { return window.top.location.href; } catch (e) { return location.href; }
  }

  function otvoriMail(opcije) {
    if (!modal) napraviModal();
    var inp = modal.querySelector('#mailInput'), greska = modal.querySelector('#mailGreska');
    inp.value = ''; greska.textContent = ''; modal.style.display = 'block'; inp.focus();
    function posalji() {
      var adresa = inp.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(adresa)) { greska.textContent = 'Unesite ispravnu e-mail adresu.'; return; }
      var tijelo = (opcije.tekst ? opcije.tekst() : '') + '\n\nStranica: ' + adresaStranice() + '\n\nIPI Akademija – Student Fun Zone';
      window.location.href = 'mailto:' + adresa + '?subject=' + encodeURIComponent('IPI Akademija – ' + opcije.naslov) + '&body=' + encodeURIComponent(tijelo);
      modal.style.display = 'none';
    }
    modal.querySelector('#mailPosalji').onclick = posalji;
    inp.onkeydown = function (e) { if (e.key === 'Enter') posalji(); if (e.key === 'Escape') modal.style.display = 'none'; };
  }

  /* Ubacuje dugmad "Snimi kao PDF" i "Pošalji mailom" u #alati.
     opcije: { cilj: 'css selektor elementa za snimanje', naslov, datoteka, tekst: funkcija za tijelo maila } */
  IPI.alati = function (o) {
    var k = document.getElementById('alati');
    var bPdf = dugme('📄 Snimi kao PDF'), bMail = dugme('✉️ Pošalji mailom', 'sekundarno');
    bPdf.onclick = function () { IPI.pdf(document.querySelector(o.cilj), o.datoteka, bPdf); };
    bMail.onclick = function () { otvoriMail(o); };
    k.appendChild(bPdf); k.appendChild(bMail);
  };

  /* ---------- Potvrda (zamjena za confirm) ---------- */
  IPI.potvrdi = function (naslov, poruka, tekstDa, uRedu) {
    var m = el('<div class="modal" style="display:block"><div class="modal-content"><h3></h3><p></p>' +
      '<div class="modal-buttons"><button type="button" class="da"></button><button type="button" class="sekundarno ne">Poništi</button></div></div></div>');
    m.querySelector('h3').textContent = naslov; m.querySelector('p').textContent = poruka; m.querySelector('.da').textContent = tekstDa;
    function zatvori() { m.remove(); }
    m.querySelector('.da').onclick = function () { zatvori(); uRedu(); };
    m.querySelector('.ne').onclick = zatvori;
    m.addEventListener('click', function (e) { if (e.target === m) zatvori(); });
    document.body.appendChild(m);
  };
})();
