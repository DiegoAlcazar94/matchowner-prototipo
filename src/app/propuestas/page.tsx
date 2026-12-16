import type { Metadata } from "next";
import { TiltDemo } from "@/components/tilt-demo";
import { metrics, proposals } from "@/content/proposals";

export const metadata: Metadata = { title: "Propuestas de mejora" };

export default function ProposalsPage() {
  return (
    <article className="mx-auto max-w-4xl px-6 py-16 leading-relaxed md:py-24">
      <h1 className="section-title">Propuestas de mejora</h1>
      <p className="mt-6 max-w-2xl text-lg">
        La web de Match Owner parte de una base muy buena: 97 sobre 100 de
        rendimiento en móvil. Estas propuestas pulen los últimos detalles.
      </p>

      <table className="mt-10 w-full text-left">
        <caption className="sr-only">Mediciones de la web actual y del prototipo</caption>
        <thead>
          <tr className="border-b-2 border-ink">
            <th scope="col" className="py-3 pr-4">Medición</th>
            <th scope="col" className="py-3 pr-4">Web actual</th>
            <th scope="col" className="py-3">Prototipo</th>
          </tr>
        </thead>
        <tbody>
          {metrics.map((metric) => (
            <tr key={metric.name} className="border-b border-ink/15 align-top">
              <th scope="row" className="py-3 pr-4 font-normal">{metric.name}</th>
              <td className="py-3 pr-4">{metric.before}</td>
              <td className="py-3 font-bold text-primary-dark">{metric.after}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 text-sm text-muted">
        Mediciones del 16 de diciembre de 2026 con Lighthouse y Chrome. El
        prototipo se midió en local.
      </p>

      <section className="mt-16">
        <h2 className="text-3xl font-extrabold">Ajustar el eje del dashboard 3D</h2>
        <p className="mt-4 max-w-2xl">
          Si el panel gira sobre su borde superior, el inferior se acerca al
          espectador y la perspectiva lo hace más ancho que la página. Si gira
          sobre el inferior, ese borde conserva su ancho y el efecto se mantiene.
          Pruébalo:
        </p>
        <TiltDemo />
      </section>

      {proposals.map((item) => (
        <section key={item.title} className="mt-16 max-w-2xl">
          <h2 className="text-3xl font-extrabold">{item.title}</h2>
          <h3 className="mt-5 font-bold">Qué aporta</h3>
          <p>{item.why}</p>
          <h3 className="mt-4 font-bold">Cómo se aplica</h3>
          <p>{item.how}</p>
        </section>
      ))}
    </article>
  );
}
