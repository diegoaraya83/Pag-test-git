/**
 * ===================================================================
 * UI.JS — CAPA DE PRESENTACIÓN / INTERACCIÓN
 * ===================================================================
 * Es la única capa que toca el DOM. Lee de SITE_CONFIG (datos) y
 * usa Validators / FormService (servicios) para el formulario.
 * No contiene textos de negocio hardcodeados: si el copy cambia,
 * se edita config.js y esta capa no se toca.
 * ===================================================================
 */

const UI = {
  /**
   * Punto de entrada de la capa de presentación.
   */
  init() {
    this.renderContacto();
    this.renderHero();
    this.renderBeneficios();
    this.renderSocial();
    this.renderPlan();
    this.renderCtaFinal();
    this.setupFormulario();
    this.setupAñoFooter();
  },

  // -- Helper corto para no repetir document.querySelector --
  $(selector) {
    return document.querySelector(selector);
  },

  renderContacto() {
    const { telefonoVisible, telefonoWhatsapp } = SITE_CONFIG.contacto;
    document.querySelectorAll("[data-telefono-visible]").forEach((el) => {
      el.textContent = telefonoVisible;
    });
    document.querySelectorAll("[data-whatsapp-link]").forEach((el) => {
      el.href = `https://wa.me/${telefonoWhatsapp}`;
    });
  },

  renderHero() {
    const { hero } = SITE_CONFIG;
    this.$("[data-hero-eyebrow]").textContent = hero.eyebrow;
    this.$("[data-hero-titulo-pre]").textContent = hero.tituloPre;
    this.$("[data-hero-titulo-acento]").textContent = hero.tituloAcento;
    this.$("[data-hero-subtitulo]").textContent = hero.subtitulo;
    this.$("[data-hero-cta-primario]").textContent = hero.ctaPrimario;
    this.$("[data-hero-cta-secundario]").textContent = hero.ctaSecundario;

    const img = this.$("[data-hero-imagen]");
    img.src = hero.imagenUrl;
    img.alt = hero.imagenAlt;

    const metaContainer = this.$("[data-hero-meta]");
    metaContainer.innerHTML = hero.meta
      .map(
        (item) => `
        <div class="metric">
          <span class="metric__number">${item.numero}</span>
          <span class="metric__label">${item.label}</span>
        </div>`
      )
      .join("");
  },

  renderBeneficios() {
    const { beneficios } = SITE_CONFIG;
    this.$("[data-beneficios-eyebrow]").textContent = beneficios.eyebrow;
    this.$("[data-beneficios-titulo]").textContent = beneficios.titulo;

    const grid = this.$("[data-beneficios-grid]");
    grid.innerHTML = beneficios.items
      .map(
        (item) => `
        <article class="benefit-card">
          <span class="benefit-card__index">${item.indice}</span>
          <h3 class="benefit-card__title">${item.titulo}</h3>
          <p class="benefit-card__text">${item.texto}</p>
        </article>`
      )
      .join("");
  },

  renderSocial() {
    const { social } = SITE_CONFIG;
    this.$("[data-social-eyebrow]").textContent = social.eyebrow;
    this.$("[data-social-titulo]").textContent = social.titulo;

    const grid = this.$("[data-social-grid]");
    grid.innerHTML = social.testimonios
      .map(
        (t) => `
        <blockquote class="testimonial">
          <p class="testimonial__quote">"${t.texto}"</p>
          <footer class="testimonial__author">${t.autor}</footer>
        </blockquote>`
      )
      .join("");
  },

  renderPlan() {
    const { plan } = SITE_CONFIG;
    this.$("[data-plan-eyebrow]").textContent = plan.eyebrow;
    this.$("[data-plan-titulo]").textContent = plan.titulo;
    this.$("[data-plan-badge]").textContent = plan.badge;
    this.$("[data-plan-precio]").innerHTML =
      `${plan.moneda} ${plan.precio} <small>/ ${plan.unidad}</small>`;
    this.$("[data-plan-cta]").textContent = plan.ctaTexto;
    this.$("[data-plan-nota]").textContent = plan.notaFinanciamiento;

    const lista = this.$("[data-plan-incluye]");
    lista.innerHTML = plan.incluye.map((linea) => `<li>${linea}</li>`).join("");
  },

  renderCtaFinal() {
    const { ctaFinal, footer } = SITE_CONFIG;
    this.$("[data-ctafinal-eyebrow]").textContent = ctaFinal.eyebrow;
    this.$("[data-ctafinal-titulo]").textContent = ctaFinal.titulo;
    this.$("[data-ctafinal-texto]").textContent = ctaFinal.texto;
    this.$("[data-footer-texto]").textContent = footer.texto;
  },

  setupAñoFooter() {
    const el = this.$("[data-footer-year]");
    if (el) el.textContent = new Date().getFullYear();
  },

  /**
   * Configura la validación en vivo y el envío del formulario de
   * contacto. Usa Validators (capa de servicios) para chequear cada
   * campo y FormService para "enviar" la consulta.
   */
  setupFormulario() {
    const form = this.$("#form-contacto");
    if (!form) return;

    const campos = {
      nombre: form.querySelector("#campo-nombre"),
      telefono: form.querySelector("#campo-telefono"),
      mensaje: form.querySelector("#campo-mensaje"),
    };
    const errores = {
      nombre: form.querySelector('[data-error-for="nombre"]'),
      telefono: form.querySelector('[data-error-for="telefono"]'),
      mensaje: form.querySelector('[data-error-for="mensaje"]'),
    };
    const estado = form.querySelector("[data-form-status]");
    const boton = form.querySelector('[type="submit"]');

    // Validación en vivo: apenas el usuario sale del campo (blur)
    Object.entries(campos).forEach(([nombreCampo, input]) => {
      input.addEventListener("blur", () => {
        const resultado = Validators[nombreCampo](input.value);
        errores[nombreCampo].textContent = resultado.valido ? "" : resultado.error;
      });
    });

    form.addEventListener("submit", async (evento) => {
      evento.preventDefault();

      const datos = {
        nombre: campos.nombre.value,
        telefono: campos.telefono.value,
        mensaje: campos.mensaje.value,
      };

      const resultados = Validators.validarFormularioContacto(datos);
      let formularioValido = true;

      Object.entries(resultados).forEach(([nombreCampo, resultado]) => {
        errores[nombreCampo].textContent = resultado.valido ? "" : resultado.error;
        if (!resultado.valido) formularioValido = false;
      });

      if (!formularioValido) {
        estado.dataset.state = "error";
        estado.textContent = "Revisá los campos marcados antes de continuar.";
        return;
      }

      // Estado de carga mientras se procesa el envío
      boton.disabled = true;
      const textoOriginal = boton.textContent;
      boton.textContent = "Enviando...";

      try {
        await FormService.enviarConsulta(datos);
        estado.dataset.state = "success";
        estado.textContent = "¡Listo! Se abrió WhatsApp con tu consulta cargada.";
        form.reset();
      } catch (error) {
        estado.dataset.state = "error";
        estado.textContent = "No pudimos abrir WhatsApp. Escribinos por email como alternativa.";
      } finally {
        boton.disabled = false;
        boton.textContent = textoOriginal;
      }
    });
  },
};
