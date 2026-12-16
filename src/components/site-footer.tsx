import Link from "next/link";

const legal = [
  { href: "/privacidad/", label: "Política de privacidad" },
  { href: "/terminos/", label: "Términos y condiciones" },
  { href: "/eliminar-cuenta/", label: "Eliminar la cuenta" },
];

export function SiteFooter() {
  return (
    <footer className="bg-navy py-12 text-white">
      <div className="shell flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <p className="max-w-md leading-relaxed text-white/80">
          Prototipo no oficial hecho como ejercicio de frontend. No pertenece a
          Match Owner SL ni recoge datos. La web real es{" "}
          <a href="https://www.matchowner.com/" className="underline">
            matchowner.com
          </a>
          .
        </p>
        <nav aria-label="Legal">
          <ul>
            {legal.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  prefetch={false}
                  className="flex min-h-11 items-center hover:text-ice"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
