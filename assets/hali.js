/* Tema claro/escuro e o olho do design system. Carregar no <head>, para o tema valer antes de a página aparecer. */
(function () {
  'use strict';
  var R = document.documentElement, KEY = 'hali-tema', escuro = matchMedia('(prefers-color-scheme: dark)');
  try { var salvo = localStorage.getItem(KEY); if (salvo) R.dataset.theme = salvo; } catch (e) {}
  function marca() {
    var t = R.dataset.theme || (escuro.matches ? 'dark' : 'light');
    document.querySelectorAll('[data-tema]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.tema === t); });
  }
  document.addEventListener('DOMContentLoaded', marca);
  escuro.addEventListener('change', marca);
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-tema]'); if (!b) return;
    R.dataset.theme = b.dataset.tema;
    try { localStorage.setItem(KEY, b.dataset.tema); } catch (x) {}
    marca();
  });

  var uid = 0, JANELA = 'M32 13c5 5 6 8 6 12v11H26V25c0-4 1-7 6-12Z', K = '#14100B', OSSO = '#FFF6DF';
  function cilios(h) {
    var s = '';
    for (var i = 1; i < 8; i++) { var t = i / 8; s += 'M' + (2 + 60 * t) + ' ' + (26 + 4 * h * t * (1 - t)) + 'l' + ((t - .5) * 9).toFixed(1) + ' ' + (i % 2 ? 6 : 8); }
    return '<path d="' + s + '" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>';
  }
  function miolo(cor) {
    return '<circle class="iris" cx="32" cy="26" r="14.5" fill="' + cor + '" stroke="' + K + '" stroke-width="2"/><path d="' + JANELA + '" fill="' + K + '" stroke="' + K + '" stroke-width="2" stroke-linejoin="round"/>';
  }
  /* olho de progresso: abertura de 0 (fechado) a 1 (aberto) */
  function progresso(o) {
    var id = 'olho' + (++uid), h = 19 * o, d = 'M2 26Q32 ' + (26 - 2 * h) + ' 62 26Q32 ' + (26 + 2 * h) + ' 2 26Z';
    return '<svg viewBox="0 3 64 56" aria-hidden="true">' + cilios(h) + '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')"><path d="' + d + '" fill="' + OSSO + '"/>' + miolo('#F7C600') + '</g><path d="' + d + '" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg>';
  }
  /* olho da resposta: fechado (.cl) e aberto (.op); o CSS escolhe qual aparece */
  function resposta() {
    var id = 'olho' + (++uid), d = 'M2 26Q32 -12 62 26Q32 64 2 26Z', q = '';
    for (var i = 1; i < 6; i++) q += 'M' + (2 + 10 * i) + ' ' + (26 + 28 * (i / 6) * (1 - i / 6)) + 'l' + ((i - 3) * 1.6) + ' 8';
    return '<svg viewBox="0 3 64 54" aria-hidden="true"><path class="cl" d="M2 26Q32 40 62 26' + q + '" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><g class="op">' + cilios(19) + '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><path d="' + d + '" fill="' + OSSO + '"/><g clip-path="url(#' + id + ')"><g class="look">' + miolo('#C4121F') + '</g></g><path d="' + d + '" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></g></svg>';
  }
  /* a pupila acompanha o mouse */
  var parado = matchMedia('(prefers-reduced-motion: reduce)');
  document.addEventListener('pointermove', function (e) {
    var l = e.target.closest && e.target.closest('.opts label'); if (!l || parado.matches) return;
    var o = l.querySelector('.look'); if (!o) return;
    var r = l.querySelector('.ey').getBoundingClientRect(), dx = e.clientX - r.x - r.width / 2, dy = e.clientY - r.y - r.height / 2;
    var d = Math.hypot(dx, dy) || 1, m = Math.min(1, d / 60);
    o.setAttribute('transform', 'translate(' + (dx / d * 13 * m).toFixed(1) + ' ' + (dy / d * 6 * m).toFixed(1) + ')');
  });
  window.HaliOlho = { progresso: progresso, resposta: resposta };
})();
