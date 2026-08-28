/**
 * ===================================================================
 * MAIN.JS — PUNTO DE ENTRADA
 * ===================================================================
 * Orquesta el arranque de la aplicación una vez que el DOM está
 * listo. No contiene lógica propia: sólo dispara la capa de UI.
 * Orden de carga en el HTML: config.js -> validators.js ->
 * formService.js -> ui.js -> main.js
 * ===================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  UI.init();
});
