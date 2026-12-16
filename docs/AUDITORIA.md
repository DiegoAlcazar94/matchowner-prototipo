# Auditoría técnica de matchowner.com

Fecha: 16 de diciembre de 2026. Solo se ha analizado lo que la web entrega a cualquier visitante. No se han enviado formularios ni se han hecho pruebas de intrusión.

## Qué está bien hecho

- **Rendimiento:** 97/100 en móvil y 100/100 en escritorio con Lighthouse.
- **Estabilidad visual:** CLS de 0.
- **Arquitectura:** Next.js exportado como sitio estático y servido desde CDN, con compresión Brotli y caché permanente en los ficheros con hash.
- **SEO:** 100/100, con datos estructurados, sitemap, canonical y etiquetas para redes.
- **Detalles de accesibilidad:** regiones etiquetadas, `aria-expanded` en el menú e iconos ocultos a lectores de pantalla.

## Fallos

### 1. Scroll horizontal (prioridad alta)

| Ancho de ventana | Desborde |
|---|---|
| 320 a 640 px | 0 px |
| 768 px | 17 px |
| 820 px | 26 px |
| 1024 px | 69 px |
| 1100 px | 90 px |
| 1280 px | 67 px |
| 1366 px | 24 px |
| 1440 px o más | 0 px |

La tarjeta del dashboard llega con `transform-origin: center top` y `scale(0.94) rotateX(20deg)`. Al girar sobre el borde superior, el inferior se acerca al espectador y la perspectiva lo agranda más de lo que reduce `scale(0.94)`. A partir de 1440 px el margen lateral lo absorbe.

Con `transform-origin: center bottom` el borde inferior queda en z = 0, a su ancho real, y el resto se aleja. Es mejor que `overflow: hidden`, que solo esconde el síntoma y recorta la imagen.

### 2. Titular oculto hasta que carga React (prioridad alta)

El `h1` llega con `style="opacity:0;transform:translateY(30px)"`. En móvil el primer pintado ocurre a 1,1 s, pero el titular, que es el elemento LCP, no cuenta hasta los 2,5 s. Ese es justo el límite que Google considera bueno. Si el JavaScript falla, el texto no aparece.

### 3. Textos legales sin terminar (prioridad alta)

- `/privacy/`: `[SI EXISTE / NO APLICA]`, `[EMAIL PRIVACIDAD]` y una nota de campos pendientes.
- `/account-deletion/`: una nota que pide confirmar los plazos de conservación antes de publicar.

El prototipo oculta la fila del delegado de protección de datos mientras no haya dato. **Decidir si deben nombrarlo corresponde a la empresa y a su asesoría**, sobre todo porque la política menciona datos biométricos y documentación financiera.

### 4. Contraste de los botones (prioridad media)

Blanco sobre `#e7581f` da 3,6:1 y WCAG AA pide 4,5:1. Afecta a 8 elementos, incluidos los botones de descarga. Su variable `--secondary-hover` (`#c24715`) ya llega a 5:1.

### 5. Detalles (prioridad baja)

- Se precargan seis pesos de la tipografía, unos 99 KB. Una fuente variable necesita un solo fichero.
- `mow-orange-red.png` pesa 222 KB. En WebP o SVG ocuparía bastante menos.
- `/privacy-policy/` muestra los términos de uso, no la privacidad.
- La portada no tiene `<main>` ni enlace para saltar al contenido, y hay saltos en la jerarquía de títulos.
- Hay dos direcciones distintas según la página (Gran Vía Fernando el Católico y Carrer de les Sureres) y dos dominios de correo (`.com` y `.es`).

## Seguridad

**No se ha encontrado ninguna vulnerabilidad explotable**, aunque la revisión ha sido solo pasiva y no lo descarta. Lo que hay son capas de defensa que faltan en la portada:

| Cabecera | Original | Para qué sirve |
|---|---|---|
| `Strict-Transport-Security` | Sí | Obliga a usar HTTPS |
| `Content-Security-Policy` | No | Limita el daño de un script inyectado |
| `X-Frame-Options` / `frame-ancestors` | No | Evita que otra web la incruste para engañar al usuario |
| `X-Content-Type-Options` | No | Evita que el navegador adivine tipos de fichero |
| `Referrer-Policy` y `Permissions-Policy` | No | Reducen los datos y permisos expuestos |

Tampoco publica `/.well-known/security.txt`, el fichero estándar para avisar de fallos.

La CSP del prototipo mantiene `'unsafe-inline'` en los scripts porque la exportación estática de Next.js los incluye en el HTML. Quitarlo exige generar un hash por script en cada build.

## Resultados

Mediana de cinco pasadas de Lighthouse, configuración por defecto.

| | Original móvil | Prototipo móvil | Original escritorio | Prototipo escritorio |
|---|---|---|---|---|
| Rendimiento | 97 | 100 | 100 | 100 |
| Accesibilidad | 95 | 100 | 95 | 100 |
| FCP | 1,10 s | 0,75 s | 0,33 s | 0,20 s |
| LCP | 2,52 s | 0,75 s | 0,57 s | 0,20 s |
| Peso | 348 KB | 178 KB | 348 KB | 178 KB |

**Límites de la comparación.** El prototipo se sirve en local y tiene menos contenido, así que parte de la mejora viene de ahí. Lo que sí es comparable es la distancia entre FCP y LCP: 1,4 s en la original y 0 en el prototipo. El SEO del prototipo baja a 60 a propósito, porque lleva `noindex`.
