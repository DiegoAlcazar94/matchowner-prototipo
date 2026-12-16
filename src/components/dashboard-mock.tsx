const stats = [
  { label: "Leads", value: "28" },
  { label: "Matches", value: "17" },
  { label: "Visitas", value: "9" },
  { label: "Cierres", value: "2" },
];

const zones = [
  { name: "Ruzafa", value: 82 },
  { name: "El Carmen", value: 64 },
  { name: "Benimaclet", value: 47 },
  { name: "Campanar", value: 31 },
];

/** Hecho con HTML y SVG: se lee nítido a cualquier tamaño y no descarga un PNG. */
export function DashboardMock() {
  return (
    <div className="rounded-2xl bg-mist p-4 text-left md:p-8">
      <p className="text-lg font-bold">Analíticas</p>
      <dl className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl bg-white p-4">
            <dt className="text-sm text-muted">{stat.label}</dt>
            <dd className="text-3xl font-extrabold">{stat.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-3 grid gap-3 md:grid-cols-[2fr_1fr]">
        <div className="rounded-xl bg-white p-4">
          <p className="font-bold">Evolución de leads</p>
          <svg
            viewBox="0 0 600 220"
            role="img"
            aria-label="Los leads crecen de forma casi constante durante seis semanas"
            className="mt-3 block w-full"
          >
            {[40, 90, 140, 190].map((y) => (
              <path key={y} d={`M0 ${y}h600`} stroke="#e3e5ee" />
            ))}
            <path d="M0 190 120 165 240 172 360 120 480 96 600 48V220H0z" fill="#b6e0f0" opacity=".45" />
            <path d="M0 190 120 165 240 172 360 120 480 96 600 48" fill="none" stroke="#3a4a97" strokeWidth="5" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="rounded-xl bg-white p-4">
          <p className="font-bold">Interés por zona</p>
          <ul className="mt-3 space-y-4">
            {zones.map((zone) => (
              <li key={zone.name}>
                <span className="flex justify-between text-sm">
                  <span>{zone.name}</span>
                  <span>{zone.value} %</span>
                </span>
                <span className="mt-1 block h-2 rounded-full bg-mist">
                  <span className="block h-2 rounded-full bg-primary" style={{ width: `${zone.value}%` }} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
