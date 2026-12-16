/** Mediciones del 16-12-2026. Método y límites: docs/PROPUESTAS.md */
export const metrics = [
  { name: "Espera entre el primer pintado y el titular, en móvil", before: "1,4 s", after: "0 s" },
  { name: "Desplazamiento lateral a 768 px", before: "17 px", after: "0 px" },
  { name: "Desplazamiento lateral a 1024 px", before: "69 px", after: "0 px" },
  { name: "Desplazamiento lateral a 1280 px", before: "67 px", after: "0 px" },
  { name: "Contraste de los botones", before: "3,6:1", after: "5:1" },
  { name: "Accesibilidad en Lighthouse", before: "95", after: "100" },
];

export const proposals = [
  {
    title: "Mostrar el titular desde el primer pintado",
    why: "El titular explica el producto. Si su animación no oculta el texto, el mensaje llega antes, sobre todo en móvil.",
    how: "El texto se pinta con el primer HTML. Solo se animan el subrayado y el móvil, con CSS y respetando la preferencia de movimiento reducido.",
  },
  {
    title: "Completar los textos legales",
    why: "La confianza es el centro de la propuesta de Match Owner, y estas páginas la respaldan.",
    how: "Los datos de la empresa salen de un único fichero y la build avisa si queda algún campo por rellenar.",
  },
  {
    title: "Reforzar el contraste de los botones",
    why: "Los botones de descarga son la acción principal y deben leerse bien en cualquier pantalla.",
    how: "Usan el naranja oscuro que ya existe en la paleta de la marca. El naranja vivo queda para los detalles.",
  },
];
