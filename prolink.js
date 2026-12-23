// ProLink365: comportamiento compartido de las páginas internas (menú, año, botón fijo de WhatsApp y medición).
(function () {
  var boton = document.querySelector('.pl-abre'), menu = document.querySelector('.pl-menu'), barra = document.querySelector('.pl-bar');
  if (boton && menu) {
    var abre = function (on) {
      menu.classList.toggle('on', on);
      boton.setAttribute('aria-expanded', on);
      boton.textContent = on ? 'Cerrar' : 'Menú';
    };
    boton.addEventListener('click', function () { abre(!menu.classList.contains('on')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) abre(false); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape') abre(false); });
  }

  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // El botón fijo se esconde mientras se ve la primera pantalla, otro botón de WhatsApp o la demo, para no taparlos.
  if (barra && 'IntersectionObserver' in window) {
    var vistos = new Set();
    var ojo = new IntersectionObserver(function (es) {
      es.forEach(function (e) { vistos[e.isIntersecting ? 'add' : 'delete'](e.target); });
      barra.classList.toggle('on', !vistos.size);
    });
    document.querySelectorAll('h1, .phone, .app, main a[href*="wa.me"], section a.btn-primary[href*="wa.me"]').forEach(function (el) { ojo.observe(el); });
  }

  // Medición: desde qué página y qué botón escriben por WhatsApp.
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href*="wa.me"]');
    if (a && window.gtag) gtag('event', 'clic_whatsapp', { lugar: a.dataset.wa || 'contenido', pagina: location.pathname });
  });
})();
