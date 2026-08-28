/**
 * ===================================================================
 * CONFIG.JS — CAPA DE DATOS
 * ===================================================================
 * Este archivo es la ÚNICA fuente de verdad para los textos, números
 * y datos de contacto del sitio. La capa de UI (ui.js) sólo lee de
 * acá y renderiza; no tiene textos "hardcodeados".
 *
 * Para editar la landing (cambiar precios, testimonios, teléfono,
 * etc.) alcanza con modificar este objeto. No hace falta tocar HTML,
 * CSS ni el resto del JS.
 * ===================================================================
 */

const SITE_CONFIG = {
  // --- Datos de contacto del negocio ---
  contacto: {
    // Formato E.164 sin espacios, se usa para armar el link de WhatsApp.
    telefonoWhatsapp: "5493547576633",
    telefonoVisible: "+54 3547 57-6633",
    email: "contacto@motoextrem-adventure.com",
  },

  marca: {
    nombre: "MotoExtrem",
    sufijo: "Adventure",
  },

  // --- Sección Hero ---
  hero: {
    eyebrow: "Expediciones guiadas en alta montaña",
    tituloPre: "Conquistá la cordillera",
    tituloAcento: "sobre dos ruedas",
    subtitulo:
      "Recorridos de motociclismo de aventura en la montaña, con guías certificados, logística profesional y grupos reducidos. Pensado para motociclistas que buscan una experiencia exigente, pero segura.",
    ctaPrimario: "Reservar mi lugar",
    ctaSecundario: "Ver el plan",
    imagenUrl:
      "https://images.unsplash.com/photo-1661254056211-0863c4506ec3?auto=format&fit=crop&w=1800&q=80",
    imagenAlt: "Motociclista de aventura recorriendo un camino de montaña nevado",
    meta: [
      { numero: "12", label: "Rutas homologadas" },
      { numero: "850+", label: "Motociclistas guiados" },
      { numero: "4.9 / 5", label: "Valoración promedio" },
    ],
  },

  // --- Sección Beneficios ---
  beneficios: {
    eyebrow: "Por qué elegirnos",
    titulo: "Una expedición pensada en cada detalle",
    items: [
      {
        indice: "01",
        titulo: "Guías certificados y soporte en ruta",
        texto:
          "Cada grupo viaja con guías con formación en rescate y primeros auxilios, y con un vehículo de asistencia mecánica que acompaña todo el recorrido.",
      },
      {
        indice: "02",
        titulo: "Motos 4x4 preparadas para altura",
        texto:
          "Flota propia con mantenimiento documentado antes de cada salida, adaptada a los cambios de altitud y a terrenos de ripio, barro y nieve.",
      },
      {
        indice: "03",
        titulo: "Rutas clasificadas por dificultad",
        texto:
          "Trazados relevados y homologados según nivel de experiencia, para que elijas una expedición acorde a tu manejo real, no al de la publicidad.",
      },
    ],
  },

  // --- Sección Prueba Social ---
  social: {
    eyebrow: "Lo que dicen quienes ya viajaron",
    titulo: "Resultados que respaldan la experiencia",
    testimonios: [
      {
        texto:
          "La organización fue impecable. El grupo de asistencia estuvo presente en cada tramo difícil y nunca sentí que estábamos librados a nuestra suerte.",
        autor: "Marcelo D. — Córdoba",
      },
      {
        texto:
          "Hice la expedición de tres días con mi KTM y quedé sorprendido por el nivel de los guías. Rutas exigentes, pero muy bien evaluadas para nuestro nivel.",
        autor: "Julieta R. — Mendoza",
      },
      {
        texto:
          "Es la primera vez que un operador de motoaventura me da un briefing técnico completo antes de salir. Se nota la experiencia profesional.",
        autor: "Ignacio P. — Buenos Aires",
      },
    ],
  },

  // --- Sección Plan / Precio ---
  plan: {
    eyebrow: "Plan principal",
    titulo: "Expedición Cordillera — 3 días",
    badge: "Más elegido",
    moneda: "USD",
    precio: "690",
    unidad: "por motociclista",
    incluye: [
      "2 noches de alojamiento en refugios de montaña",
      "Vehículo de asistencia mecánica y guía certificado",
      "Seguro de viaje y cobertura de rescate",
      "Desayunos y cena de bienvenida",
      "Grupos reducidos de hasta 8 motos",
    ],
    ctaTexto: "Consultar disponibilidad",
    notaFinanciamiento: "Financiación en 3 pagos sin interés para residentes en Argentina.",
  },

  // --- Sección CTA final / formulario ---
  ctaFinal: {
    eyebrow: "Último paso",
    titulo: "Coordinemos los detalles de tu expedición",
    texto:
      "Completá el formulario y te contactamos por WhatsApp o email dentro de las próximas 24 horas hábiles para confirmar fecha, ruta y disponibilidad de motos.",
  },

  footer: {
    texto: "MotoExtrem Adventure. Expediciones de motociclismo de aventura en montaña.",
  },
};
