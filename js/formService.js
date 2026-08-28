/**
 * ===================================================================
 * FORMSERVICE.JS — CAPA DE SERVICIOS (envío)
 * ===================================================================
 * Sabe CÓMO se envía una consulta de contacto, pero no sabe nada de
 * validación de UI (eso vive en validators.js/ui.js). Al no haber
 * backend propio, el "envío" arma un mensaje prolijo y lo manda por
 * WhatsApp Business, que es el canal real de conversión para este
 * tipo de negocio.
 *
 * Si en el futuro se agrega un backend propio, sólo hay que
 * reemplazar el cuerpo de `enviarConsulta` por un `fetch()`; el resto
 * de la app no necesita cambiar porque siempre llama a este servicio.
 * ===================================================================
 */

const FormService = {
  /**
   * Arma la URL de WhatsApp (wa.me) con el mensaje pre-cargado.
   */
  construirLinkWhatsapp({ nombre, telefono, mensaje }) {
    const numero = SITE_CONFIG.contacto.telefonoWhatsapp;
    const cuerpo =
      `Hola, MotoExtrem Adventure 👋%0A` +
      `Quiero consultar por la Expedición Cordillera.%0A%0A` +
      `Nombre: ${encodeURIComponent(nombre)}%0A` +
      `Teléfono: ${encodeURIComponent(telefono)}%0A` +
      (mensaje ? `Mensaje: ${encodeURIComponent(mensaje)}` : "Mensaje: (sin detalles adicionales)");

    return `https://wa.me/${numero}?text=${cuerpo}`;
  },

  /**
   * "Envía" la consulta: en esta versión sin backend, abre WhatsApp
   * con el mensaje ya redactado. Devuelve una Promise para que la UI
   * pueda tratarlo igual que un envío asíncrono real (mostrar estado
   * de carga, éxito, error, etc.).
   */
  enviarConsulta(datos) {
    return new Promise((resolve, reject) => {
      try {
        const link = this.construirLinkWhatsapp(datos);
        window.open(link, "_blank", "noopener,noreferrer");
        resolve({ ok: true });
      } catch (error) {
        reject({ ok: false, error });
      }
    });
  },
};
