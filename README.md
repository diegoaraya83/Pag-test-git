# MotoExtrem Adventure — Landing Page

Landing page de conversión para MotoExtrem Adventure, operador de expediciones
de motociclismo de aventura en montaña. Construida en **HTML + CSS + JavaScript
vanilla**, sin frameworks ni dependencias de build, lista para desplegar en
GitHub Pages, Vercel, Netlify o cualquier hosting estático.

## 1. Cómo correr el proyecto

No requiere instalación ni build. Alcanza con abrir `index.html` en el
navegador, o servirlo con cualquier servidor estático:

```bash
# Opción rápida con Python
python3 -m http.server 8080

# Opción con Node (npx)
npx serve .
```

Luego abrir `http://localhost:8080`.

## 2. Despliegue

- **GitHub Pages**: subir el contenido de esta carpeta a un repo y activar
  Pages apuntando a la rama `main` (carpeta raíz).
- **Vercel / Netlify**: importar el repo; no hace falta configurar comando de
  build ni output directory (es un sitio estático puro).

## 3. Arquitectura por capas

El proyecto separa **contenido**, **estilos**, **lógica de negocio** y
**presentación** en archivos independientes, para que cada uno se pueda
modificar sin tocar los demás.

```
motoextrem-adventure/
├── index.html            # Capa de presentación (markup semántico)
├── css/
│   ├── variables.css     # Tokens de diseño: color, tipografía, espaciado
│   ├── base.css          # Reset + estilos tipográficos globales
│   ├── components.css    # Componentes reutilizables (botón, tarjeta, form)
│   └── layout.css        # Estructura de secciones, grillas, responsive
├── js/
│   ├── config.js          # CAPA DE DATOS: todo el contenido editable
│   ├── validators.js      # CAPA DE SERVICIOS: validación de formulario
│   ├── formService.js     # CAPA DE SERVICIOS: armado y envío de la consulta
│   ├── ui.js               # CAPA DE PRESENTACIÓN: renderiza el DOM e interacciones
│   └── main.js              # Punto de entrada: arranca la app
└── README.md
```

### Por qué esta separación

| Capa | Archivo(s) | Responsabilidad | Qué NO hace |
|---|---|---|---|
| **Datos** | `config.js` | Único lugar con textos, precios, testimonios y teléfono | No toca el DOM, no valida nada |
| **Servicios** | `validators.js`, `formService.js` | Reglas de negocio: qué es un teléfono válido, cómo se envía una consulta | No conocen el HTML ni sus IDs/clases |
| **Presentación (UI)** | `ui.js` | Lee `config.js`, llama a los servicios y escribe en el DOM | No define reglas de negocio propias |
| **Markup** | `index.html` | Estructura semántica y puntos de anclaje (`data-*`) para la UI | No contiene textos de negocio "quemados" |
| **Estilos** | `css/*.css` | Look & feel, responsive, tokens de marca | No contiene lógica ni contenido |

Esta separación permite, por ejemplo, cambiar todos los precios y
testimonios editando **únicamente `config.js`**, o cambiar la paleta de
colores editando **únicamente `variables.css`**, sin riesgo de romper el
resto del sitio.

### Orden de carga de scripts (importa)

```html
<script src="js/config.js"></script>       <!-- 1. datos -->
<script src="js/validators.js"></script>   <!-- 2. servicios -->
<script src="js/formService.js"></script>  <!-- 2. servicios -->
<script src="js/ui.js"></script>           <!-- 3. presentación -->
<script src="js/main.js"></script>         <!-- 4. arranque -->
```

`main.js` espera a `DOMContentLoaded` y dispara `UI.init()`, que renderiza
todas las secciones a partir de `SITE_CONFIG` y conecta los listeners del
formulario.

## 4. Contenido editable

Todo el copy y los datos de negocio viven en `js/config.js`, dentro del
objeto `SITE_CONFIG`. Los bloques más comunes a editar:

- `SITE_CONFIG.contacto` → teléfono de WhatsApp y email.
- `SITE_CONFIG.hero` → propuesta de valor, CTA principal, imagen del hero.
- `SITE_CONFIG.beneficios.items` → los 3 beneficios clave (agregar/quitar
  ítems del array también funciona; la UI se ajusta sola).
- `SITE_CONFIG.social.testimonios` → testimonios de clientes.
- `SITE_CONFIG.plan` → plan y precio principal.
- `SITE_CONFIG.ctaFinal` → textos de la sección de cierre.

No es necesario tocar `index.html` ni `ui.js` para actualizar textos,
precios o testimonios.

## 5. Formulario de contacto

El formulario (`#form-contacto`) no depende de un backend propio:

1. `validators.js` valida nombre, teléfono y mensaje en el blur de cada
   campo y al enviar.
2. Si todo es válido, `formService.js` arma un link de `wa.me` con el
   mensaje pre-cargado y lo abre en una pestaña nueva (WhatsApp Web o app).
3. `ui.js` maneja los estados de carga, éxito y error, y limpia el
   formulario tras un envío exitoso.

Para conectar un backend real (por ejemplo, un endpoint que guarde el lead
en una base de datos o dispare un email), sólo hay que reemplazar el cuerpo
de `FormService.enviarConsulta()` por un `fetch()` a ese endpoint. El resto
de la aplicación no necesita cambios porque siempre llama a ese único punto
de entrada.

## 6. Diseño visual

- **Paleta**: fondos oscuros (`#14110f`, `#1c1814`) con texto blanco cálido
  (`#f4f1ea`) y dos acentos ligados al mundo de la motoaventura en montaña:
  óxido/metal (`#b5451d`) y musgo (`#5c6e4a`). Definidos como variables CSS
  en `css/variables.css`.
- **Tipografía**: `Anton` (display condensada, estilo cartel de expedición)
  para títulos, `Work Sans` para texto de lectura y `JetBrains Mono` para
  datos utilitarios (métricas, precio, labels).
- **Elemento de marca**: el divisor en forma de perfil de cordillera (SVG
  inline) que separa secciones, en vez de una línea recta genérica.
- **Imagen del hero**: fotografía libre de motociclismo de aventura en
  montaña (Unsplash License, uso libre sin atribución obligatoria),
  referenciada por URL — no requiere archivos binarios en el repo.

## 7. Accesibilidad y buenas prácticas

- HTML semántico (`header`, `main`, `section`, `footer`, `blockquote`).
- Foco de teclado visible (`:focus-visible`) en toda la interfaz.
- `prefers-reduced-motion` respetado (desactiva scroll suave y animaciones).
- Formulario con `label` asociado a cada campo, mensajes de error propios
  por campo y región `aria-live="polite"` para el estado de envío.
- Mobile-first: todas las grillas parten de una columna y escalan a partir
  de los breakpoints `700px` y `1000px` (ver `css/layout.css`).

## 8. Datos de contacto configurados

- WhatsApp / teléfono: **+54 3547 57-6633**
- Definido en `SITE_CONFIG.contacto` (`js/config.js`) — cambiarlo ahí
  actualiza automáticamente el botón flotante, el link del nav y el
  formulario de contacto.

## 9. Próximos pasos sugeridos (fuera de alcance de esta entrega)

- Conectar `FormService.enviarConsulta()` a un backend o proveedor de
  formularios (Formspree, un endpoint propio, etc.) si se necesita
  persistir los leads además de enviarlos por WhatsApp.
- Añadir analítica de conversión (por ejemplo, eventos en el CTA del hero
  y en el envío del formulario).
- Optimizar la imagen del hero con distintos tamaños (`srcset`) si se aloja
  una copia propia en vez de usar la URL externa.
