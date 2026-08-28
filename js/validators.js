/**
 * ===================================================================
 * VALIDATORS.JS — CAPA DE SERVICIOS (validación)
 * ===================================================================
 * Funciones puras de validación. No tocan el DOM ni conocen el HTML:
 * reciben datos y devuelven un resultado { valido, error }.
 * Esto permite testearlas de forma aislada y reutilizarlas si el día
 * de mañana se agrega otro formulario al sitio.
 * ===================================================================
 */

const Validators = {
  /**
   * Un nombre válido tiene al menos 2 caracteres y no está vacío.
   */
  nombre(valor) {
    const limpio = (valor || "").trim();
    if (limpio.length === 0) {
      return { valido: false, error: "Ingresá tu nombre." };
    }
    if (limpio.length < 2) {
      return { valido: false, error: "El nombre es demasiado corto." };
    }
    return { valido: true, error: "" };
  },

  /**
   * Teléfono: acepta dígitos, espacios, guiones y un "+" inicial opcional.
   * No exige un formato estricto de país porque el público es regional
   * (Argentina) pero puede escribir de distintas maneras.
   */
  telefono(valor) {
    const limpio = (valor || "").trim();
    const patron = /^\+?[0-9\s-]{8,20}$/;
    if (limpio.length === 0) {
      return { valido: false, error: "Ingresá un teléfono de contacto." };
    }
    if (!patron.test(limpio)) {
      return { valido: false, error: "Revisá el formato del teléfono." };
    }
    return { valido: true, error: "" };
  },

  /**
   * Mensaje opcional, pero si se escribe algo, no puede ser sólo espacios
   * ni exceder un largo razonable para un mensaje corto de contacto.
   */
  mensaje(valor) {
    const limpio = (valor || "").trim();
    if (limpio.length > 600) {
      return { valido: false, error: "El mensaje es demasiado largo (máx. 600 caracteres)." };
    }
    return { valido: true, error: "" };
  },

  /**
   * Corre todas las validaciones de un formulario de contacto y
   * devuelve un objeto con el resultado de cada campo.
   */
  validarFormularioContacto({ nombre, telefono, mensaje }) {
    return {
      nombre: this.nombre(nombre),
      telefono: this.telefono(telefono),
      mensaje: this.mensaje(mensaje),
    };
  },
};
