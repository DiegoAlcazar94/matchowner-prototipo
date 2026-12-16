# Propuestas de mejora para Match Owner

Prototipo hecho con **Next.js 16, React 19, TypeScript y Tailwind CSS 4** para mostrar, en código que funciona, varias ideas con las que pulir [matchowner.com](https://www.matchowner.com/).

📄 **[Leer el informe de propuestas](docs/PROPUESTAS.md)**: mejoras técnicas, diseño y experiencia de uso, y una dirección artística con referencias.

![La cerradura del prototipo a medio abrir, con un balcón de Valencia al fondo](docs/cerradura.png)

![Página de propuestas del prototipo](docs/propuestas.png)

> Proyecto personal y no oficial. No pertenece a Match Owner SL, no usa su logotipo, su tipografía ni sus imágenes, no recoge datos y no se indexa en buscadores.

## Qué incluye

| Propuesta | Resultado | Código |
|---|---|---|
| Titular visible desde el primer pintado | Sin la espera de 1,4 s en móvil | [`hero.tsx`](src/components/hero.tsx) |
| Nuevo eje de giro del dashboard 3D | Mismo efecto, sin desplazamiento lateral | [`globals.css`](src/app/globals.css) |
| Datos legales en un único fichero | La build avisa si falta alguno | [`legal.ts`](src/content/legal.ts) |
| Botones con más contraste | De 3,6:1 a 5:1 con su propia paleta | [`globals.css`](src/app/globals.css) |
| Cerradura que se abre al bajar | El concepto de marca, con CSS y SVG y sin JavaScript | [`keyhole.tsx`](src/components/keyhole.tsx) |
| El MOW en la demo del móvil | Se entiende que el interés es mutuo | [`phone-demo.tsx`](src/components/phone-demo.tsx) |
| Cabeceras de seguridad | Protección extra en el hosting | [`firebase.json`](firebase.json) |

La página `/propuestas/` tiene una demo interactiva que compara los dos ejes de giro.

## Cómo ejecutarlo

Necesita Node 20.9 o superior.

```bash
npm install
npm run dev        # desarrollo, en http://localhost:3000
```

Versión de producción, con las cabeceras de seguridad:

```bash
npm run build
npm run preview    # http://localhost:4173
npm test           # necesita Google Chrome
```

## Tests

Las propuestas incluidas tienen sus pruebas en [`e2e/`](e2e): la demo del MOW, la cerradura, ocho anchos de pantalla, titular sin JavaScript, movimiento reducido, campos provisionales, accesibilidad con axe y cabeceras. GitHub Actions las ejecuta en cada push.

## Autoría

Diego Alcázar, estudiante de Desarrollo de Aplicaciones Web. Desarrollado con ayuda de Claude Code.
