import type { Metadata } from "next";
import { TiltDemo } from "@/components/tilt-demo";
import { fixes, metrics } from "@/content/audit";

export const metadata: Metadata = { title: "Qué se ha corregido" };

export default function AuditPage() {
  return (
    <article className="mx-auto max-w-4xl px-6 py-16 leading-relaxed md:py-24">
      <h1 className="section-title">Qué se ha corregido y cómo</h1>
      <p className="mt-6 max-w-2xl text-lg">
        La web original parte de una base muy buena: 97 sobre 100 de rendimiento
        en móvil. Estos son los detalles que le faltan, medidos antes y después.
      </p>

      <table className="mt-10 w-full text-left">
        <caption className="sr-only">Mediciones de la web original y del prototipo</caption>
        <thead>
          <tr className="border-b-2 border-ink">
            <th scope="col" className="py-3 pr-4">Medición</th>
            <th scope="col" className="py-3 pr-4">Original</th>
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
        El prototipo se midió en local y tiene menos contenido, así que parte de
        la mejora del LCP viene de ahí. La espera entre el primer pintado y el
        titular sí es comparable.
      </p>

      <section className="mt-16">
        <h2 className="text-3xl font-extrabold">Scroll horizontal del dashboard</h2>
        <p className="mt-4 max-w-2xl">
          El panel gira sobre su borde superior, así que el inferior se acerca a
          la pantalla y la perspectiva lo hace más ancho que la página. Si gira
          sobre el borde inferior, ese borde conserva su ancho y nada desborda.
          Pruébalo:
        </p>
        <TiltDemo />
      </section>

      {fixes.map((fix) => (
        <section key={fix.title} className="mt-16 max-w-2xl">
          <h2 className="text-3xl font-extrabold">{fix.title}</h2>
          <h3 className="mt-5 font-bold">Causa</h3>
          <p>{fix.cause}</p>
          <h3 className="mt-4 font-bold">Solución</h3>
          <p>{fix.solution}</p>
        </section>
      ))}
    </article>
  );
}
