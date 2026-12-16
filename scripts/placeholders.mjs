const patterns = [
  /\[[A-ZÁÉÍÓÚÑ][A-ZÁÉÍÓÚÑ /]{2,}\]/g, // [EMAIL PRIVACIDAD], [SI EXISTE / NO APLICA]
  /campos? pendientes?/gi,
  // Concreto a propósito: "lo verificamos antes de publicar" es texto legítimo.
  /antes de (?:la publicación|publicación|publicar esta información)/gi,
  /lorem ipsum/gi,
  /\b(?:TODO|FIXME)\b/g,
];

/** Devuelve las notas internas visibles en un HTML (ignora scripts y estilos). */
export function findPlaceholders(html) {
  const text = html
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ");
  return patterns.flatMap((pattern) => text.match(pattern) ?? []);
}
