/**
 * Única fuente de los datos legales. Las páginas leen de aquí, así el correo y
 * la dirección no pueden ser distintos de una página a otra.
 */
export const company = {
  name: "MATCH OWNER SL",
  nif: "B22964340",
  address: "G.V. Fernando el Católico, 83, 46008 Valencia",
  privacyEmail: "contacto@matchowner.es",
  /**
   * Correo del Delegado de Protección de Datos. Si hace falta nombrarlo lo
   * decide la empresa con su asesoría: mientras no haya dato, no se pinta la
   * fila, en vez de publicar una nota interna.
   */
  dpoEmail: undefined as string | undefined,
};

export type LegalSection = { title: string; body: string[] };

export const privacy: LegalSection[] = [
  { title: "Qué datos se tratan", body: ["Datos de la cuenta, de los inmuebles publicados, preferencias de búsqueda, interacciones y, si se solicita la verificación, datos de identidad o solvencia."] },
  { title: "Para qué se usan", body: ["Para prestar el servicio, conectar a las partes cuando hay interés mutuo, verificar identidades y prevenir el fraude.", "La analítica que no es estrictamente necesaria requiere consentimiento previo, y se puede retirar en cualquier momento."] },
  { title: "Cuánto tiempo se conservan", body: ["Mientras la cuenta esté activa y hasta 30 días después de eliminarla, salvo que la ley obligue a conservarlos más tiempo."] },
];

export const terms: LegalSection[] = [
  { title: "Objeto del sitio", body: ["La web informa sobre la app y el panel para inmobiliarias."] },
  { title: "Uso correcto", body: ["Quien visita la web se compromete a usarla conforme a la ley y sin interferir en su funcionamiento."] },
  { title: "Propiedad intelectual", body: ["La marca y los contenidos originales pertenecen a sus titulares."] },
];

export const deletion: LegalSection[] = [
  { title: "Cómo pedirlo", body: ["Desde los ajustes de la app o escribiendo al correo de privacidad desde la dirección asociada a la cuenta."] },
  { title: "Qué ocurre después", body: ["Los datos se eliminan o se anonimizan en un máximo de 30 días.", "Los que deba conservar la empresa por ley quedan bloqueados y solo se usan para esa obligación."] },
];
