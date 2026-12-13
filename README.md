# IPI Akademija – Student Fun Zone (Projekat 1, Web programiranje)

Web stranica IPI Akademije s dropdown menijem **Student Fun Zone** u kojem se nalazi 6 stranica:
Bingo, Kviz, Interaktivni Whiteboard, Visual Board, Kanban Board i novi **Akvarij**.
Urađeno u čistom HTML-u, CSS-u i JavaScriptu.

## Pokretanje 
1. Preuzmi ili kloniraj repozitorij.
2. Otvori `index.html` u pregledniku (dvoklik). Nije potreban server ni instalacija.
3. Opcionalno: GitHub Pages (Settings → Pages → Deploy from a branch → `main` / root).

## Struktura
| Datoteka  Opis 
| `index.html`  **Okvir (framework)**: logo, meni i `iframe` u koji se učitava svaka stranica. Jedini index page. 
| `o-kursevima.html`, `popis.html`, `raspored.html`, `kontakt.html`  Stranice IPI Akademije (sa vježbi, prilagođene okviru) 
| `studentfunzone.html`  Ulazna stranica sa karticama za svih 6 alata 
| `bingo.html`, `kviz.html`, `whiteboard.html`, `visual-board.html`, `kanban.html`, `akvarij.html`  Student Fun Zone stranice 
| `css/izgled.css`  Zajednički stil (boje, pozadina i font preuzeti iz originalne IPI stranice) 
| `js/alati.js`  Zajedničke funkcije: Snimi kao PDF, Pošalji mailom (pop-up), potvrda brisanja
| `js/okvir.js`  Ako se neka stranica otvori sama, vraća je u okvir 
| `lib/` | Lokalne kopije `html2canvas` 1.4.1 i `jsPDF` 2.5.1 


## Funkcije
**Na svim stranicama Student Fun Zone:** dugme **Snimi kao PDF** (html2canvas + jsPDF) i dugme **Pošalji mailom** (mailto metoda) koje otvara pop-up s poljem za e-mail i dugmadima *Pošalji* / *Poništi*.
Napomena: `mail` ne može priložiti datoteku, pa se u pop-upu korisniku sugeriše da prvo snimi PDF i priloži ga ručno.

- **Bingo:** 5x5 tabela, klik označava polje, prepoznaje 5 u nizu (red, kolona, dijagonala), „Nova igra” miješa polja.
- **Kviz:** 5 pitanja, provjera odgovora s bojenjem tačnih/netačnih i rezultatom.
- **Whiteboard:** crtanje (miš i dodir), boja, debljina četke, gumica, čista ploča, **Snimi kao PNG**.
- **Visual Board:** post-it bilješke, slike i citati koji se povlače i brišu, spremanje u `localStorage`.
- **Kanban:** To Do / In Progress / Done, drag & drop, pop-up za novi zadatak, brisanje, **Snimi kao PNG**, automatsko spremanje.
- **Akvarij (nova stranica):**
  - 5 vrsta riba (srdela, zlatna ribica, klaun riba, morski pas, napuhača) + 3 morska bića (dupin, lignja, hobotnica)
  - 5 vrsta dekoracija (trava, biljka, koral, školjka, kamenčić) i pijesak na dnu
  - povlačenje (miš/dodir), premještanje i brisanje (dvoklik, dugme ili tipka Delete)
  - promjena boje vode (+ predlošci) i pozadine
  - **Snimi kao PNG** i **Snimi kao PDF**
  - **Bonus:** zone staništa (površina / sredina / dno – svaka životinja pliva u svojoj zoni), animacija plivanja, mjehurići, hranjenje riba, spremanje akvarija u `localStorage`.

## Način korištenja
Meni **Student Fun Zone** → odaberi stranicu. Adresa pamti otvorenu stranicu (npr. `index.html#akvarij`).

## Izvori resursa
- Logo, favicon i slike (`slike/`): materijali sa kursa Web programiranje (Moodle), IPI Akademija.
- Osnova za Whiteboard, Visual Board i Kanban: vlastite laboratorijske vježbe 7; Bingo i Kviz izrađeni prema zadacima Auditornih vježbi 1 i 2.
- Ribe, biljke i dekoracije u akvariju: Unicode emoji; „Zlatna ribica” je vlastiti inline SVG.
- Biblioteke: [html2canvas 1.4.1](https://html2canvas.hertzen.com/) (MIT), [jsPDF 2.5.1](https://github.com/parallax/jsPDF) (MIT).
