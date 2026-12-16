import { company, type LegalSection } from "@/content/legal";

type Props = { title: string; sections: LegalSection[]; showContact?: boolean };

export function LegalPage({ title, sections, showContact = false }: Props) {
  const contact = [
    ["Responsable", company.name],
    ["NIF", company.nif],
    ["Domicilio", company.address],
    ["Correo de privacidad", company.privacyEmail],
    ["Delegado de Protección de Datos", company.dpoEmail],
  ].filter(([, value]) => value);

  return (
    <article className="mx-auto max-w-3xl px-6 py-16 leading-relaxed md:py-24">
      <h1 className="section-title">{title}</h1>
      <p className="mt-6 rounded-2xl bg-mist p-5">
        Resumen de demostración. No es un texto legal válido; el vigente está en{" "}
        <a href="https://www.matchowner.com/" className="font-semibold text-primary underline">
          matchowner.com
        </a>
        .
      </p>
      {showContact && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Responsable y contacto</h2>
          <dl className="mt-4">
            {contact.map(([label, value]) => (
              <div key={label} className="grid gap-1 border-b border-ink/15 py-3 sm:grid-cols-[14rem_1fr]">
                <dt className="text-muted">{label}</dt>
                <dd className="break-words font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      {sections.map((section) => (
        <section key={section.title} className="mt-12">
          <h2 className="text-2xl font-bold">{section.title}</h2>
          {section.body.map((paragraph) => (
            <p key={paragraph} className="mt-4">{paragraph}</p>
          ))}
        </section>
      ))}
    </article>
  );
}
