# Propuestas de mejora para matchowner.com

**Diego Alcázar** · 16 de diciembre de 2026

Match Owner tiene una web rápida, cuidada y bien posicionada. Este documento reúne dieciocho propuestas y una dirección artística para que se parezca todavía más a vosotros. Podéis aplicarlas por separado y en el orden que prefiráis.

- [Parte 1 · Propuestas técnicas](#parte-1--propuestas-técnicas): rendimiento, accesibilidad y seguridad.
- [Parte 2 · Diseño y experiencia de uso](#parte-2--diseño-y-experiencia-de-uso): claridad, recorrido y sistema visual.
- [Parte 3 · Dirección artística](#parte-3--dirección-artística): concepto, competencia y referencias.

Las cuatro primeras propuestas técnicas y la de seguridad están aplicadas en el [prototipo](../README.md) que acompaña a este documento. De las de diseño, ya se pueden probar dos: el MOW en la demo (9) y la cerradura que se abre (15). El resto son, por ahora, ideas sobre el papel.

# Parte 1 · Propuestas técnicas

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

# Parte 2 · Diseño y experiencia de uso

Esta parte nace de recorrer la web como lo haría alguien que busca piso, en un móvil de 390 px y en un portátil de 1440 px. Son hipótesis de diseño: al final propongo cómo comprobarlas con usuarios reales.

## Lo que ya funciona muy bien

- **Se entiende enseguida.** «El match directo entre personas e inmuebles» resume el producto en una frase.
- **El producto se prueba, no solo se cuenta.** El móvil de la cabecera se puede usar: enseña la mecánica en dos segundos.
- **La marca tiene recursos propios.** La cerradura del isotipo, las manos ilustradas y la palabra MOW no se parecen a nada del sector. La mano que recorre la línea del tiempo es un gran detalle.
- **Los colores tienen función.** Azul para la confianza, naranja para la acción y celeste para acompañar.
- **La página para inmobiliarias es muy clara.** «Menos puerta fría. Más puertas abiertas.» habla el idioma de su público, y el recorrido es corto.
- **La ficha de Marqués de Sotelo enseña de verdad una casa:** vídeo, plano, metros por estancia y fotos por habitación.

## Resumen

| | Propuesta | Qué aporta | Esfuerzo |
|---|---|---|---|
| 8 | Llevar cada botón de descarga a su tienda | Menos pasos hasta la app | Bajo |
| 9 | Convertir el MOW en el protagonista | Una idea propia y fácil de recordar | Medio |
| 10 | Preguntar pronto «¿qué buscas?» | Cada persona ve antes lo suyo | Medio |
| 11 | Contar la historia en menos pasos | Más gente llega al final | Medio |
| 12 | Enseñar las pruebas de la confianza | Afirmaciones más creíbles | Bajo |
| 13 | Dar más presencia a casas y personas | Calidez y cercanía | Medio |
| 14 | Unificar el sistema visual | La misma marca en todas las páginas | Medio |
| 15 | Dar un papel a «Existe una forma más segura» | Una transición con sentido | Bajo o alto, según el camino |
| 16 | Hacer que la mano camine de verdad | Un detalle de marca mejor acabado | Medio |
| 17 | Facilitar el contacto por correo | Nadie se queda sin poder escribiros | Bajo |
| 18 | Contar mejor el juego y los premios | Más participación y menos dudas | Medio |

## 8. Llevar cada botón de descarga a su tienda

**Ahora.** «Descarga la app», en el menú y en la barra fija del móvil, baja hasta el final de la página, donde hay que elegir tienda y pulsar otra vez.

**Propuesta.** En el móvil, abrir directamente App Store o Google Play según el dispositivo. En el ordenador, mostrar un código QR, como ya hacéis en la ficha de la vivienda.

**Cómo comprobarlo.** Comparar cuántas visitas llegan a la tienda antes y después.

## 9. Convertir el MOW en el protagonista

**Ahora.** El MOW es vuestra idea más original. En la portada aparece en la demo y en el cierre, pero su significado solo se explica en la página de inmobiliarias: una conexión basada en el interés mutuo.

**Propuesta.**

- Explicarlo en una frase al principio: «Cuando el interés es mutuo, hay MOW».
- Convertirlo en la recompensa de la demo: al encajar, las manos se juntan y aparece la palabra MOW. Hoy todos los «me encaja» muestran el mismo mensaje.
- Enseñar los dos lados: primero elige quien busca y después responde quien ofrece.

**Cómo comprobarlo.** Preguntar a cinco personas, tras un minuto en la web, qué es un MOW.

**En el prototipo:** [`phone-demo.tsx`](../src/components/phone-demo.tsx). Al pulsar «Me encaja» responde la otra parte, y solo hay MOW si el interés es mutuo: una de las tres viviendas dice que no.

## 10. Preguntar pronto «¿qué buscas?»

**Ahora.** La web habla a tres públicos. El selector entre interesados y propietarios llega en la sexta pantalla del portátil y en la novena del móvil.

**Propuesta.** Ofrecer tres caminos bajo el titular: **busco casa**, **ofrezco mi casa** y **soy inmobiliaria**. Los dos primeros adaptan los pasos y la demo; el tercero lleva a su página.

Añadiría también la pregunta «¿Cuánto cuesta?» a las frecuentes. El «0 % comisión» aparece en la cabecera y la comisión de cierre se aclara en una respuesta, pero no se dice si la app es gratuita.

## 11. Contar la historia en menos pasos

**Ahora.** La portada tiene 13 secciones: unas 15 pantallas en portátil y 21 en móvil. La verificación, vuestro gran argumento, se explica en varias de ellas.

**Propuesta.** Agrupar los mensajes para que cada sección tenga una sola idea:

| Orden | Sección | Idea |
|---|---|---|
| 1 | Cabecera con demo y tres caminos | Qué es y para quién |
| 2 | Medios | Otros ya hablan de ello |
| 3 | El problema | Por qué hace falta |
| 4 | Así ocurre un MOW | Cómo funciona, según el camino elegido |
| 5 | Verificación | Por qué puedes confiar |
| 6 | Viviendas reales | Qué vas a encontrar |
| 7 | Inmobiliarias | Resumen y enlace a su página |
| 8 | Preguntas y descarga | Resolver dudas y actuar |

La comparativa puede integrarse en la verificación. La línea del tiempo encajaría en una página sobre la empresa, que interesa más a prensa e inversores.

## 12. Enseñar las pruebas de la confianza

- **Citar las fuentes** de las cifras del 40 %, el 70 % y los 300 €. Un dato con origen pesa más.
- **Mostrar la verificación en acción:** una ficha que va recibiendo los sellos de identidad, titularidad y calidad, en vez de describirla con texto.
- **Usar lo que ya tenéis:** una frase de cada medio junto a su logotipo y, cuando las haya, opiniones reales de usuarios.

## 13. Dar más presencia a casas y personas

**Ahora.** La portada apenas tiene fotografía: las viviendas de la demo. El resto son tarjetas, iconos y degradados.

**Propuesta.** Traer a la portada viviendas reales, con la calidad de la ficha de Marqués de Sotelo, y fotografía propia de Valencia: luz, balcones, barrios y personas. Es también una ventaja local que una plataforma nacional no puede copiar.

## 14. Unificar el sistema visual

- **Un mismo estilo en todas las páginas.** La portada usa títulos en mayúsculas y texto blanco en los botones; las páginas de pisos, otro azul, títulos en minúscula y texto oscuro en los botones.
- **Más variedad de composición.** Las tarjetas translúcidas se repiten en varias secciones. Reservarlas para la app las haría más especiales.
- **Texto pequeño más legible.** Hay etiquetas de 11 y 12 px, y enlaces blancos del pie sobre la franja naranja, con un contraste de 3,6:1. Un fondo azul continuo lo resuelve.
- **Enlaces más fáciles de tocar.** En el pie miden unos 14 px de alto; la referencia de accesibilidad son 24 px.
- **Una guía breve** con colores, botones, títulos y espacios ayudaría a que la web, la app y el panel crezcan juntos.

## 15. Dar un papel a «Existe una forma más segura»

**Ahora.** Es una pausa entre el problema y la solución: una frase, la cerradura que se convierte en logotipo y una línea blanca fina arriba y otra abajo. La de abajo termina justo en el borde de la sección, sin llegar a unirse con nada, y parece un resto del diseño. La sección ocupa más de tres cuartos de la pantalla de un portátil sin añadir información nueva.

**Propuesta.** Hay dos caminos:

- **El sencillo:** quitar las líneas y unir la frase con la sección siguiente, «La solución».
- **El ambicioso:** convertirla en el gran momento de la página. La cerradura crece al bajar, se abre y deja ver una casa. La línea deja de ser un adorno y pasa a ser la luz que sale por la cerradura y guía hasta la solución. Es el concepto de la [Parte 3](#el-concepto-una-cerradura-que-se-abre).

**Cómo comprobarlo.** Ver si más visitas continúan hasta «La solución».

**En el prototipo:** el camino ambicioso, en [`keyhole.tsx`](../src/components/keyhole.tsx). Está hecho con CSS y SVG, sin JavaScript. Suma unos 3 KB, mantiene el 100 de rendimiento en local y se ve quieto si se pide menos movimiento o el navegador no admite animaciones ligadas al scroll.

![La cerradura del prototipo a medio abrir, con un balcón de Valencia al fondo](cerradura.png)

## 16. Hacer que la mano camine de verdad

**Ahora.** La mano que recorre la línea del tiempo es una idea estupenda. Está hecha con cuatro dibujos que se sustituyen de golpe cada 13 px de scroll, más o menos, así que se percibe más como un deslizamiento que como un paseo. Además, baja con el pulgar hacia atrás y el brazo termina en un corte recto dentro de la burbuja.

**Propuesta.**

- **Orientación:** darle la vuelta para que avance hacia donde mira, con los dedos apoyados en la línea como si fuera el suelo.
- **Fluidez:** animar los dedos por separado en un único SVG, o pasar de cuatro a ocho dibujos. Cada paso debería coincidir con la distancia recorrida, para que los dedos no patinen, y sumar un leve balanceo.
- **Brazo:** suavizar el final con un guante o un puño de manga, o ampliar la mano para que sea el borde de la burbuja el que la recorte. La segunda opción es la más rápida; el guante aporta más personaje.
- **Movimiento reducido:** mostrar la mano quieta en la etapa actual.

**Cómo comprobarlo.** Grabar la pantalla y verla a cámara lenta: el dedo que apoya no debe moverse respecto a la línea.

## 17. Facilitar el contacto por correo

**Ahora.** El enlace `info@matchowner.com` está bien configurado y abre el programa de correo con el destinatario puesto. Pero si el equipo no tiene ninguno asociado, algo habitual en quien usa Gmail u Outlook desde el navegador, al pulsarlo puede no ocurrir nada y parece roto.

**Propuesta.** Mantener el enlace y ofrecer siempre una alternativa:

- Un botón **Copiar correo** al lado, con un aviso de «Correo copiado».
- Un asunto ya escrito, para saber de dónde viene cada mensaje.
- Más adelante, un formulario breve con nombre, correo y mensaje.

```html
<a href="mailto:info@matchowner.com?subject=Consulta%20desde%20la%20web">info@matchowner.com</a>
<button type="button">Copiar correo</button>
```

**Cómo comprobarlo.** Probarlo en un equipo sin programa de correo: tiene que haber una forma clara de escribiros.

## 18. Contar mejor el juego y los premios

**Lo que ya funciona.** Los premios son muy buenos y encajan con la marca: un mes de alquiler, un pack de unos 500 € para estrenar casa y un año de Match Owner Pro. Y 1.054 participantes es una cifra que anima.

**Ahora.** Al llegar desde «Gana premios» quedan dudas importantes:

- **Qué es el juego.** Se pide «bate tu récord en el juego», pero no se explica en qué consiste, dónde se juega ni si hace falta la app.
- **Cómo se gana.** La palabra «premios» hace pensar en un sorteo, aunque es una clasificación por puntos. No se indica cuántos puntos da cada acción.
- **Cuándo termina.** La fecha, el 11 de febrero, solo aparece en el formulario de alta.
- **«Solo 3 premios»** pone el foco en lo difícil que es ganar, junto a más de mil participantes.

**Propuesta.**

1. **Enseñar el juego** con una captura, un vídeo de cinco segundos o, mejor, una partida de prueba sin registro.
2. **Explicarlo en tres pasos:** *Invita · Juega · Sube en el ranking*, con los puntos de cada acción.
3. **Cambiar el mensaje de la etiqueta.** En lugar de «Solo 3 premios», algo como «¡Que no se te escapen! Termina el 11 de febrero», con los días que quedan. La urgencia funciona porque la fecha es real; conviene no usar cuentas atrás que se reinicien.
4. **Usar el mismo móvil que en la portada.** La tarjeta recuerda a una pantalla, pero sin llegar a parecerlo. Con el marco del móvil y los premios deslizándose como viviendas, la página enseñaría de paso cómo funciona la app.
5. **Dar vida a cada premio** con una ilustración propia: unas llaves, una caja de mudanza, la cerradura.
6. **Motivar a quien no va primero** con metas intermedias, como insignias o ventajas en la app al llegar a cierta puntuación.
7. **Enlazar las bases del concurso y la privacidad** junto al formulario, que pide nombre, correo y teléfono opcional.

**Cómo comprobarlo.** Preguntar a cinco personas, tras ver la página, a qué se juega, cómo se gana y cuándo acaba. Después, comparar cuántas visitas pulsan «Quiero participar».

*Revisado solo con la información pública, sin crear una cuenta. Es posible que parte de esto se explique después del registro.*

---

# Parte 3 · Dirección artística

## La oportunidad

He comparado la primera pantalla de dos plataformas cercanas:

| | Qué enseña primero | Qué transmite |
|---|---|---|
| [Housfy](https://housfy.com/) | Balcones con vecinos, accesos por servicio y reseñas | Cercanía y solvencia |
| [Badi](https://badi.com/es) | Personas en una cocina y un buscador | Vida cotidiana |
| **Match Owner** | Un móvil que se puede usar | Tecnología y juego |

Match Owner es la única de las tres que empieza con una interacción. Ahí está su diferencia: las otras muestran casas o servicios, y vosotros podéis mostrar **el momento en que dos personas encajan**.

## El concepto: una cerradura que se abre

El isotipo ya es una cerradura. La propuesta es que la web entera cuente cómo se abre:

1. **Mirar.** La cerradura es una ventana: dentro se ve una casa de Valencia.
2. **Acercarse.** Al avanzar, la cerradura crece y la casa ocupa la pantalla. Las manos guían el camino.
3. **Encajar.** Las dos manos se encuentran y aparece el MOW.
4. **Entrar.** La página se abre a viviendas y personas reales, y a la descarga.

| Recurso | Cómo usarlo |
|---|---|
| **Color** | Azul y celeste como base, con un blanco más cálido. Naranja solo para la acción y para el MOW, así cada aparición significa algo |
| **Tipografía** | Mantener la actual, que tiene carácter. Mayúsculas solo en la cabecera y en el cierre. La palabra MOW, dibujada a mano, para los momentos de emoción |
| **Imagen** | Luz natural y espacios vividos, mejor que interiores de catálogo |
| **Movimiento** | Un momento memorable, la cerradura, y el resto discreto |
| **Voz** | Cercana para conectar, sobria al hablar de identidad, dinero y datos |

El equilibrio importa: una casa es una de las decisiones más serias de la vida. El juego debe estar en la conexión, nunca en la verificación.

## Referencias en Awwwards

| Web | Reconocimiento | Qué se puede aprender |
|---|---|---|
| [Monument](https://www.awwwards.com/sites/monument) | Site of the Day, 10-12-2026 | Una forma propia que funciona como ventana a la imagen. Es la idea de la cerradura |
| [Casa Momo](https://www.awwwards.com/sites/casa-momo) | Site of the Day, 2-12-2026 | Fotografía cálida y muy poco texto para que apetezca entrar |
| [Fine Acts](https://www.awwwards.com/sites/fine-acts) | Site of the Day, 13-12-2026 | Tono juguetón para hablar de temas serios |
| [Springs](https://www.awwwards.com/sites/springs) | Site of the Day, 8-3-2026 | Transiciones con un único motivo visual, el agua |
| [Cal.com](https://www.awwwards.com/sites/cal-com-2) | Nominada, 11-12-2026 | Piezas del producto dentro del propio titular |

Awwwards [valora](https://www.awwwards.com/about-evaluation) diseño (40 %), usabilidad (30 %), creatividad (20 %) y contenido (10 %). Match Owner parte con ventaja en usabilidad técnica y tiene un concepto propio por explotar, que es donde más recorrido veo.

No trasladaría las pantallas de carga ni el 3D pesado habituales en webs premiadas. Aquí la gente viene a buscar casa, muchas veces desde el móvil: la cerradura se puede hacer con CSS y SVG, sin perder el 97 de rendimiento, y con una versión quieta para quien prefiere menos movimiento.

## Cómo comprobar estas ideas

Con cinco personas que busquen o tengan vivienda, y tres tareas:

1. Explica con tus palabras qué es Match Owner y qué es un MOW.
2. Quieres alquilar tu piso: averigua qué tendrías que hacer y cuánto te costaría.
3. Descarga la app.

Anotaría dónde dudan, cuánto tardan y qué palabras usan. Con eso decidiría qué propuestas merecen desarrollarse y cuáles descartar.

---

# Anexo

## Cómo mantener las mejoras técnicas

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
