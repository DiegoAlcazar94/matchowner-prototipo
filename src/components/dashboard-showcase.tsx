import { DashboardMock } from "./dashboard-mock";

const steps = [
  { title: "Configura tu agencia", text: "Zona, tipo de inmueble y especialidad." },
  { title: "Recibe propietarios", text: "Solo quienes han pedido ayuda profesional." },
  { title: "Gestiona tu cartera", text: "Contactos, matches y estado de cada inmueble." },
];

export function DashboardShowcase() {
  return (
    <section id="dashboard" aria-labelledby="dashboard-title" className="py-20 md:py-28">
      <div className="shell">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-primary">Para inmobiliarias</p>
          <h2 id="dashboard-title" className="section-title mt-4">
            Tu trabajo profesional tiene su propio espacio
          </h2>
        </div>

        <div className="tilt-scene mt-8">
          <div className="tilt-card mx-auto max-w-6xl rounded-3xl bg-navy p-2 md:p-3">
            <DashboardMock />
          </div>
        </div>
        <p className="mt-6 text-center text-sm text-muted">
          Recreación con datos de demostración.
        </p>

        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.title} className="border-t-2 border-ice pt-5">
              <h3 className="text-xl font-bold">{step.title}</h3>
              <p className="mt-2 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
