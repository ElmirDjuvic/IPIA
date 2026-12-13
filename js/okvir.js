/* Ako se unutarnja stranica otvori sama, vrati je u okvir (index.html). */
if (window.top === window.self) {
  var ime = location.pathname.split('/').pop().replace('.html', '');
  location.replace('index.html#' + ime);
}
