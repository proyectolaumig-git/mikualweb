/* MIKUAL · Analítica con consentimiento (Google Tag Manager → Google Analytics)
   ---------------------------------------------------------------------------
   - Nada de Google Tag Manager/Analytics se carga ni crea cookies hasta que la
     persona elige «Aceptar» en el aviso de cookies (consentimiento previo).
   - La elección se guarda en este navegador (clave «mikual-cookies»).
   - El enlace «Preferencias de cookies» del pie vuelve a abrir el aviso.
   - Si la persona retira su consentimiento, se borran las cookies _ga y se
     recarga la página para detener la medición.
   El ID del contenedor está en config.js (gtmId). */
(function () {
  'use strict';
  var CONFIG = window.MIKUAL_CONFIG || {};
  var KEY = 'mikual-cookies';
  var GTM_ID = /^GTM-[A-Z0-9]+$/.test(CONFIG.gtmId || '') ? CONFIG.gtmId : null;
  var banner = document.getElementById('cookie-banner');

  function readChoice() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function saveChoice(value) {
    try { localStorage.setItem(KEY, value); } catch (e) {}
  }

  var loaded = false;
  function loadGTM() {
    if (loaded || !GTM_ID) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(GTM_ID);
    document.head.appendChild(s);
  }

  function deleteAnalyticsCookies() {
    var host = location.hostname;
    var domains = ['', host, '.' + host, '.' + host.replace(/^www\./, '')];
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (/^_ga/.test(name) || /^_gid$/.test(name)) {
        domains.forEach(function (d) {
          document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
        });
      }
    });
  }

  function showBanner() { if (banner) banner.hidden = false; }
  function hideBanner() { if (banner) banner.hidden = true; }

  function accept() {
    saveChoice('accepted');
    hideBanner();
    loadGTM();
  }
  function reject() {
    var wasLoaded = loaded;
    saveChoice('rejected');
    hideBanner();
    deleteAnalyticsCookies();
    if (wasLoaded) location.reload(); // detener la medición ya iniciada
  }

  if (banner) {
    var a = banner.querySelector('[data-cookies="accept"]');
    var r = banner.querySelector('[data-cookies="reject"]');
    if (a) a.addEventListener('click', accept);
    if (r) r.addEventListener('click', reject);
  }
  document.querySelectorAll('[data-cookie-prefs]').forEach(function (b) {
    b.addEventListener('click', showBanner);
  });

  var choice = readChoice();
  if (choice === 'accepted') loadGTM();
  else if (choice !== 'rejected') showBanner();
})();
