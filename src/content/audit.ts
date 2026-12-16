/** Mediciones del 16-12-2026. Método y límites: docs/AUDITORIA.md */
export const metrics = [
  { name: "LCP en móvil (mediana de 5)", before: "2,5 s", after: "0,75 s" },
  { name: "Espera entre el primer pintado y el titular", before: "1,4 s", after: "0 s" },
  { name: "Desborde a 768 px", before: "17 px", after: "0 px" },
  { name: "Desborde a 1024 px", before: "69 px", after: "0 px" },
  { name: "Desborde a 1280 px", before: "67 px", after: "0 px" },
  { name: "Contraste de los botones", before: "3,6:1", after: "5:1" },
  { name: "Fuentes precargadas", before: "6", after: "1" },
  { name: "Notas internas en textos legales", before: "Sí, en 2 páginas", after: "No" },
];

export const fixes = [
  {
    title: "El titular tarda en aparecer",
    cause: "El h1 llega en el HTML con opacity: 0 y solo se muestra cuando React ha cargado y arranca la animación. Como es el elemento más grande, retrasa el LCP.",
    solution: "El texto se pinta con el primer HTML. Solo se animan el subrayado y el móvil, con CSS y respetando la preferencia de movimiento reducido.",
  },
  {
    title: "La privacidad está sin terminar",
    cause: "La política publicada conserva campos entre corchetes y una nota interna. La página de eliminación de cuenta tiene otra.",
    solution: "Los datos legales salen de un único fichero y la build falla si detecta un campo sin rellenar. Si hace falta un delegado de protección de datos debe decidirlo la empresa.",
  },
  {
    title: "Los botones no tienen contraste suficiente",
    cause: "El blanco sobre el naranja de marca se queda en 3,6:1. El nivel AA pide 4,5:1.",
    solution: "Los botones usan el naranja oscuro que su paleta ya tiene para el estado hover. El naranja vivo queda para detalles decorativos.",
  },
];
