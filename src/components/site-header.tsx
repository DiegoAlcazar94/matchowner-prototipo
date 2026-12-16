import Link from "next/link";

const links = [
  { href: "/#solucion", label: "La solución" },
  { href: "/#dashboard", label: "Dashboard" },
  { href: "/#faq", label: "FAQ" },
  { href: "/propuestas/", label: "Propuestas de mejora" },
];

export function Wordmark() {
  return (
    <span className="text-xl font-extrabold leading-none tracking-tight">
      match<span className="text-ice">owner</span>
      <span className="ml-2 rounded-full border border-white/40 px-2 py-0.5 text-xs font-semibold tracking-normal">
        prototipo
      </span>
    </span>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-navy text-white">
      <div className="shell flex min-h-16 items-center justify-between gap-6">
        <Link href="/" prefetch={false} className="py-3">
          <Wordmark />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-7 font-semibold">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} prefetch={false} className="py-3 hover:text-ice">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* <details> nativo: el menú móvil funciona sin JavaScript. */}
        <details className="relative lg:hidden">
          <summary className="flex min-h-11 cursor-pointer list-none items-center rounded-lg px-3 font-semibold [&::-webkit-details-marker]:hidden">
            Menú
          </summary>
          <nav
            aria-label="Principal, móvil"
            className="absolute right-0 top-full w-64 rounded-2xl bg-white p-2 text-ink shadow-xl"
          >
            <ul>
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    prefetch={false}
                    className="flex min-h-11 items-center rounded-xl px-4 font-semibold hover:bg-mist"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </details>
      </div>
    </header>
  );
}
