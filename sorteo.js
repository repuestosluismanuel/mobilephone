/*
 * Sorteo de Navidad: prende los carteles (.sorteo-franja y .sorteo-tarjeta) y los apaga solo al cerrar la participación (23/12, 23:59).
 * Se carga en el <head> sin defer para que la página no salte. Para cambiar el cierre, tocar FIN
 * (y también SORTEO_FIN en LM Gestión: src/app/s/[codigo]/SorteoMobilePhone.tsx).
 */
(function () {
  var FIN = new Date('2026-12-24T00:00:00-03:00');
  document.documentElement.classList.add(new Date() < FIN ? 'con-sorteo' : 'sin-sorteo');
})();
