# Propuestas de mejora para matchowner.com

**Diego Alcázar** · 16 de diciembre de 2026

Match Owner tiene una web rápida, cuidada y bien posicionada. Este documento reúne siete propuestas para pulir los últimos detalles. Cada una explica qué aporta, cómo aplicarla y cómo comprobar el resultado, para que podáis usarlas por separado y en el orden que prefiráis.

Las cuatro primeras y la de seguridad están aplicadas en el [prototipo](../README.md) que acompaña a este documento.

## Punto de partida

| Lighthouse, mediana de 5 pasadas | Móvil | Escritorio |
|---|---|---|
| Rendimiento | 97 | 100 |
| Accesibilidad | 95 | 95 |
| Buenas prácticas | 100 | 100 |
| SEO | 100 | 100 |

Además, nada se mueve durante la carga (CLS de 0), el sitio se sirve como estático desde CDN y los datos estructurados están completos. Las propuestas conservan esa base.

## Resumen

| | Propuesta | Qué aporta | Esfuerzo |
|---|---|---|---|
| 1 | Mostrar el titular desde el primer pintado | El mensaje principal llega 1,4 s antes en móvil | Bajo |
| 2 | Ajustar el eje del dashboard 3D | Página estable en tabletas y portátiles | Muy bajo |
| 3 | Completar los textos legales | Más confianza en un producto basado en la verificación | Bajo, más revisión legal |
| 4 | Reforzar el contraste de los botones | Botones de descarga más legibles | Muy bajo |
| 5 | Aligerar una imagen y las fuentes | Unos 200 KB menos solo con la imagen | Bajo |
| 6 | Añadir cabeceras de seguridad | Una capa extra de protección | Medio |
| 7 | Redondear accesibilidad y coherencia | Mejor navegación y datos iguales en todo el sitio | Bajo |

Empezaría por la 2 y la 4: son cambios de una línea con efecto visible.

---

## 1. Mostrar el titular desde el primer pintado

**Qué aporta.** El titular es lo primero que explica el producto. Hoy su animación de entrada espera a que cargue React: en móvil la página empieza a pintarse a 1,1 s y el titular aparece a 2,5 s. Ese es el valor que Google mide como LCP, y 2,5 s es el límite de lo que considera bueno.

**Cómo aplicarla.** Mantener el movimiento sin ocultar el texto. Con Motion, basta con quitar la opacidad del estado inicial del `h1`:

```tsx
// Antes
<motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>

// Propuesta
<motion.h1 initial={{ y: 30 }} animate={{ y: 0 }}>
```

El código es orientativo: está deducido del HTML publicado. Conviene hacer lo mismo con el párrafo y los botones de descarga. El móvil ilustrado puede conservar su animación.

**Cómo comprobarlo.** En Lighthouse móvil, FCP y LCP deberían quedar casi iguales. Con JavaScript desactivado, el titular debe verse.

**En el prototipo:** [`hero.tsx`](../src/components/hero.tsx)

## 2. Ajustar el eje del dashboard 3D

**Qué aporta.** El efecto 3D es uno de los mejores momentos de la página. Entre 768 y 1366 px de ancho, al girar, el borde inferior se acerca al espectador y la perspectiva lo hace algo más ancho que la ventana, de modo que la página puede desplazarse hacia los lados.

| Ancho de ventana | Desplazamiento actual | Con la propuesta |
|---|---|---|
| 768 px | 17 px | 0 px |
| 820 px | 26 px | 0 px |
| 1024 px | 69 px | 0 px |
| 1100 px | 90 px | 0 px |
| 1280 px | 67 px | 0 px |
| 1366 px | 24 px | 0 px |

**Cómo aplicarla.** Girar sobre el borde inferior. Ese borde conserva su ancho real y el resto se aleja:

```diff
- transform-origin: center top;
+ transform-origin: center bottom;
```

El cambio está probado sobre vuestra página, en local y desde el navegador. Se mantiene el efecto y no hace falta `overflow: hidden`, que recortaría la imagen.

A 1280 px queda 1 px de margen mientras dura la animación de entrada del móvil de la cabecera. Desaparece al terminar y se puede evitar reduciendo un poco ese giro.

**Cómo comprobarlo.** En la consola, `document.documentElement.scrollWidth - innerWidth` no debe ser mayor que 0 en ningún ancho.

**En el prototipo:** [`globals.css`](../src/app/globals.css) y la demo interactiva de la página `/propuestas/`

## 3. Completar los textos legales

**Qué aporta.** La confianza es el centro de vuestra propuesta, y estas páginas la respaldan. Quedan por cerrar algunos datos: el correo de privacidad y el delegado de protección de datos en `/privacy/`, y los plazos de conservación en `/account-deletion/`.

**Cómo aplicarla.**

1. Confirmar los datos con vuestra asesoría. Si hace falta un delegado de protección de datos es una decisión legal, no técnica.
2. Guardar los datos de la empresa en un único fichero que usen todas las páginas.
3. Añadir a la build una comprobación que avise si queda algún campo por rellenar.

**Cómo comprobarlo.** El script del prototipo recorre el HTML generado y detiene la build si encuentra un campo provisional.

**En el prototipo:** [`legal.ts`](../src/content/legal.ts) y [`placeholders.mjs`](../scripts/placeholders.mjs)

## 4. Reforzar el contraste de los botones

**Qué aporta.** Los botones de descarga son la acción principal. El blanco sobre el naranja de marca tiene un contraste de 3,6:1, y el nivel AA de accesibilidad recomienda 4,5:1. Mejora la lectura para todos, sobre todo a pleno sol.

**Cómo aplicarla.** Vuestra paleta ya incluye un tono que llega a 5:1, el de `--secondary-hover`:

```diff
  .cta-primary {
-   background: var(--secondary);        /* #e7581f */
+   background: var(--secondary-hover);  /* #c24715 */
  }
```

El naranja vivo puede seguir en subrayados, iconos y cifras grandes. Para el estado hover serviría un tono algo más oscuro, como `#a53b10`.

**Cómo comprobarlo.** El aviso de contraste desaparece en Lighthouse y en axe.

## 5. Aligerar una imagen y las fuentes

**Qué aporta.** Menos datos para quien navega desde el móvil.

**Cómo aplicarla.**

| Recurso | Ahora | Propuesta |
|---|---|---|
| `mow-orange-red.png` | 222 KB: mide 7494 px de ancho y se muestra a unos 146 px | WebP de 600 px, unos 24 KB |
| `dashboard-analytics.png` | 125 KB | WebP al mismo tamaño, unos 58 KB |
| Tipografía | Seis pesos precargados, unos 99 KB | Precargar solo los pesos visibles al abrir la página, o una versión variable si la licencia lo permite |

**Cómo comprobarlo.** En la pestaña Red del navegador, comparando el total transferido antes y después.

## 6. Añadir cabeceras de seguridad

**Qué aporta.** La web ya obliga a usar HTTPS con HSTS. Estas cabeceras añaden una segunda capa de protección. Es una medida preventiva: no responde a ninguna vulnerabilidad detectada.

**Cómo aplicarla.** Si usáis Firebase Hosting, en `firebase.json`:

```json
{
  "source": "**",
  "headers": [
    { "key": "X-Content-Type-Options", "value": "nosniff" },
    { "key": "X-Frame-Options", "value": "DENY" },
    { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
    { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" }
  ]
}
```

La `Content-Security-Policy` conviene introducirla en dos pasos: primero como `Content-Security-Policy-Report-Only`, para ver qué bloquearía sin afectar a nadie, y activarla después con vuestros dominios y servicios.

**Cómo comprobarlo.** Con `curl -I https://www.matchowner.com/` o en la pestaña Red.

**En el prototipo:** [`firebase.json`](../firebase.json)

## 7. Redondear accesibilidad y coherencia

- Envolver el contenido de la portada en `<main>` y añadir un enlace «Saltar al contenido», como ya hacéis en `/inmobiliarias/`.
- Revisar dos saltos en la jerarquía de títulos: el de la tarjeta del móvil y los del pie.
- Usar la misma dirección postal y el mismo dominio de correo en todas las páginas.
- Dar a los términos de uso una dirección propia, por ejemplo `/terms/`, y redirigir `/privacy-policy/`.

---

## Cómo mantener las mejoras

El prototipo incluye [pruebas automáticas](../e2e/regresiones.spec.ts) que se ejecutan en cada cambio: ocho anchos de pantalla, titular sin JavaScript, movimiento reducido, campos provisionales, accesibilidad y cabeceras. Se pueden adaptar a vuestro proyecto.

## Cómo se ha medido

- Lighthouse con su configuración por defecto y Chrome. Cinco pasadas por modo; se muestra la mediana.
- Accesibilidad con axe, a 1280 px.
- Solo se ha consultado contenido público. No se han enviado formularios ni se han hecho pruebas de intrusión, así que el apartado de seguridad no equivale a una auditoría.

| | Web actual, móvil | Prototipo, móvil |
|---|---|---|
| FCP | 1,10 s | 0,75 s |
| LCP | 2,52 s | 0,75 s |
| Espera entre ambos | 1,42 s | 0 s |

El prototipo se midió en local y tiene menos contenido, así que los tiempos totales no son comparables. La referencia válida es la última fila.
