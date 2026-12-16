# Match Owner · prototipo no oficial

Ejercicio de frontend con **Next.js 16, React 19, TypeScript y Tailwind CSS 4**. Parte de la portada de [matchowner.com](https://www.matchowner.com/) y corrige fallos concretos que he medido en ella.

No pertenece a Match Owner SL. No usa su logotipo, su tipografía ni sus imágenes, no recoge datos y no se indexa en buscadores.

![Página del prototipo con las mediciones de antes y después](docs/auditoria.png)

## Qué corrige

| Fallo en la original | Causa | Solución | Código |
|---|---|---|---|
| Scroll horizontal de 17 a 90 px en los anchos medidos entre 768 y 1366 px | El dashboard gira en 3D sobre su borde superior y la perspectiva agranda el inferior | Girar sobre el borde inferior | [`globals.css`](src/app/globals.css) |
| El titular aparece 1,4 s después del primer pintado en móvil | El `h1` llega con `opacity: 0` y espera a React | Texto visible en el HTML; solo se anima lo decorativo, con CSS | [`hero.tsx`](src/components/hero.tsx) |
| Campos sin rellenar y notas internas en dos páginas legales | Se publicó un borrador | Datos en un único fichero y build que falla si queda alguno | [`legal.ts`](src/content/legal.ts), [`placeholders.mjs`](scripts/placeholders.mjs) |
| Botones con contraste 3,6:1 | Blanco sobre el naranja de marca | El naranja oscuro de su propia paleta, 5:1 | [`globals.css`](src/app/globals.css) |
| Faltan cabeceras de seguridad | No están configuradas en el hosting | CSP, anti-iframe, `nosniff` y otras | [`firebase.json`](firebase.json) |

Las mediciones, el método y sus límites están en [docs/AUDITORIA.md](docs/AUDITORIA.md). La página `/auditoria/` incluye una demo que reproduce el fallo del giro 3D y mide el desborde en directo.

## Cómo ejecutarlo

Necesita Node 20.9 o superior.

```bash
npm install
npm run dev        # desarrollo, en http://localhost:3000
```

Para probar la versión de producción con las cabeceras de seguridad:

```bash
npm run build
npm run preview    # http://localhost:4173
npm test           # necesita Google Chrome
```

## Tests

Cada fallo tiene su prueba en [`e2e/regresiones.spec.ts`](e2e/regresiones.spec.ts): desborde en ocho anchos, titular sin JavaScript, movimiento reducido, notas internas, accesibilidad con axe y cabeceras. GitHub Actions las ejecuta en cada push.
