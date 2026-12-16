import { StoreButtons } from "./hero";

const problems = [
  { title: "Buscas piso y pierdes el tiempo", text: "Anuncios duplicados, precios inflados y contactos que no responden." },
  { title: "Publicas y te llueven curiosos", text: "Muchas llamadas, pero pocas de alguien que pueda comprar o alquilar." },
  { title: "Captar propiedades cuesta más", text: "Puerta fría, portales caros y leads que se reparten entre varias agencias." },
];

export function Problems() {
  return (
    <section aria-labelledby="problems-title" className="py-20 md:py-28">
      <div className="shell">
        <p className="eyebrow text-primary">El problema</p>
        <h2 id="problems-title" className="section-title mt-4 max-w-3xl">
          Al mercado inmobiliario le falta confianza, no oferta
        </h2>
        <ul className="mt-12 grid gap-10 md:grid-cols-3">
          {problems.map((item) => (
            <li key={item.title} className="border-l-4 border-orange pl-5">
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const audiences = [
  { who: "Interesados", title: "Encuentra tu hogar", text: "Descubre viviendas para comprar o alquilar y habla con quien las gestiona.", style: "bg-primary text-white" },
  { who: "Propietarios", title: "Encuentra a quien lo busca", text: "Publica tu vivienda y elige cuánto apoyo necesitas.", style: "bg-orange-strong text-white" },
  { who: "Inmobiliarias", title: "Acompaña a quien quiere ayuda", text: "Recibe solicitudes de propietarios en un panel web propio.", style: "bg-ice text-navy" },
];

export function Solution() {
  return (
    <section id="solucion" aria-labelledby="solution-title" className="bg-mist py-20 md:py-28">
      <div className="shell">
        <p className="eyebrow text-primary">La solución</p>
        <h2 id="solution-title" className="section-title mt-4 max-w-3xl">
          Una app para conectar. Un dashboard para inmobiliarias.
        </h2>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {audiences.map((item) => (
            <li key={item.who} className={`rounded-3xl p-7 ${item.style}`}>
              <p className="font-semibold">{item.who}</p>
              <h3 className="mt-8 text-2xl font-extrabold leading-tight">{item.title}</h3>
              <p className="mt-3 leading-relaxed">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const rows = [
  ["Verificación", "Identidad, titularidad y calidad", "No verifican los anuncios", "Solo propiedades propias"],
  ["Matching", "Por intención real", "Por filtros y posición pagada", "Asignación interna"],
  ["Ayuda profesional", "La elige el propietario", "No existe", "No existe"],
];

/** Una sola tabla para todos los anchos; la original duplica el contenido en móvil. */
export function Comparison() {
  return (
    <section aria-labelledby="compare-title" className="bg-mist py-20 md:py-28">
      <div className="shell">
        <h2 id="compare-title" className="section-title">
          ¿Cómo se compara Match Owner?
        </h2>
        <table className="compare mt-10 w-full text-left">
          <thead>
            <tr>
              <th scope="col">Característica</th>
              <th scope="col">Match Owner</th>
              <th scope="col">Portales tradicionales</th>
              <th scope="col">Agencias digitales</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, own, portals, agencies]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                <td data-label="Match Owner" className="font-bold text-primary-dark">{own}</td>
                <td data-label="Portales tradicionales">{portals}</td>
                <td data-label="Agencias digitales">{agencies}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 text-sm text-muted">
          Comparativa tomada de la web original; no se ha contrastado.
        </p>
      </div>
    </section>
  );
}

const faqs = [
  { q: "¿Qué es Match Owner?", a: "Una app que conecta a propietarios con personas que buscan casa, y un panel web para las inmobiliarias que los acompañan." },
  { q: "¿Es una agencia inmobiliaria?", a: "No. Es un punto de encuentro: cada propietario decide si gestiona solo o con ayuda profesional." },
  { q: "¿En qué zona opera?", a: "Empieza en Valencia y su área metropolitana." },
  { q: "¿Este prototipo guarda mis datos?", a: "No. No tiene formularios, cookies ni analítica." },
];

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <h2 id="faq-title" className="section-title">Preguntas frecuentes</h2>
        <div className="mt-8">
          {faqs.map((item) => (
            <details key={item.q} name="faq" className="border-b border-ink/20">
              <summary className="cursor-pointer py-5 text-lg font-bold">{item.q}</summary>
              <p className="pb-6 leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="bg-linear-45 from-navy to-primary py-20 text-white">
      <div className="shell flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
        <h2 id="cta-title" className="section-title max-w-xl">
          Tu próxima conexión empieza en Valencia
        </h2>
        <StoreButtons />
      </div>
    </section>
  );
}
