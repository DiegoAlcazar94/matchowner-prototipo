import { PhoneDemo } from "./phone-demo";

const IOS_URL = "https://apps.apple.com/es/app/match-owner/id6760893422";
const ANDROID_URL =
  "https://play.google.com/store/apps/details?id=com.matchowner.app";

export function StoreButtons() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <a
        href={IOS_URL}
        className="btn bg-orange-strong text-white hover:bg-[#a53b10]"
      >
        Descargar en iOS
      </a>
      <a
        href={ANDROID_URL}
        className="btn bg-orange-strong text-white hover:bg-[#a53b10]"
      >
        Descargar en Android
      </a>
    </div>
  );
}

/**
 * El titular es el elemento LCP, así que se pinta con el primer HTML: ni
 * `opacity: 0` ni espera a React. Lo único animado es decorativo (subrayado y
 * móvil), solo con CSS y solo si el usuario no pide reducir el movimiento.
 */
export function Hero() {
  return (
    <section className="bg-linear-45 from-navy to-primary text-white">
      <div className="shell grid items-center gap-14 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <h1 className="text-[clamp(2.6rem,1.6rem+4.4vw,4.5rem)] font-extrabold leading-[1.04] tracking-tight">
            El <span className="hero-underline text-ice">match directo</span>{" "}
            entre personas e inmuebles
          </h1>
          <p className="mb-9 mt-6 max-w-xl text-lg leading-relaxed text-white/90 md:text-xl">
            Si buscas casa o la ofreces, Match Owner es tu app. Si eres
            inmobiliaria, tienes tu dashboard. Tú eliges cuánta ayuda quieres.
          </p>
          <StoreButtons />
        </div>
        <PhoneDemo />
      </div>
    </section>
  );
}
