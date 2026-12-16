/**
 * «Una cerradura que se abre»: al bajar, la cerradura crece hasta ocupar la
 * pantalla y deja ver una casa. Es un Server Component: el movimiento es CSS
 * ligado al scroll (globals.css). Sin soporte, o con movimiento reducido, se ve
 * la misma escena quieta con todo el texto.
 */
export function Keyhole() {
  return (
    <section aria-labelledby="keyhole-title" className="keyhole bg-navy text-white">
      <div className="keyhole-stage">
        <Room />
        <Cover />
        <h2 id="keyhole-title" className="keyhole-title section-title">
          Hay una forma más segura de abrir la puerta
        </h2>
        <div className="keyhole-caption">
          <p className="text-2xl font-extrabold">
            Cuando el interés es mutuo, hay MOW
          </p>
          <p className="mt-2">
            Tú quieres esa casa y su dueño quiere que seas tú. Solo entonces se
            abre la conversación.
          </p>
        </div>
      </div>
    </section>
  );
}

/** Pared azul con el hueco de la cerradura. El origen (0,0) es el centro del ojo. */
function Cover() {
  return (
    <svg viewBox="-100 -100 200 320" aria-hidden="true" className="keyhole-cover">
      <linearGradient id="keyhole-light" x2="0" y2="1">
        <stop stopColor="#ffd9a8" stopOpacity=".35" />
        <stop offset="1" stopColor="#ffd9a8" stopOpacity="0" />
      </linearGradient>
      <path
        fill="var(--color-navy)"
        fillRule="evenodd"
        d="M-6000-6000H6000V6000H-6000ZM-34 70A78 78 0 1 1 34 70L62 196Q65 212 49 212H-49Q-65 212-62 196Z"
      />
      {/* Luz que sale por debajo: sustituye a la línea decorativa. */}
      <path d="M-52 214H52L110 330H-110Z" fill="url(#keyhole-light)" />
    </svg>
  );
}

/** Salón con balcón a Valencia. Ilustración propia. */
function Room() {
  return (
    <svg
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="keyhole-room"
    >
      <clipPath id="balcony">
        <path d="M530 130h540v640H530z" />
      </clipPath>
      <rect width="1600" height="1000" fill="#f7d9b8" />
      {/* Cielo, sol y ciudad tras el balcón */}
      <path d="M530 130h540v640H530z" fill="#ffb27a" />
      <path d="M530 130h540v250H530z" fill="#ffc998" />
      <circle cx="800" cy="440" r="105" fill="#fff0cf" />
      <path clipPath="url(#balcony)" d="M530 640h90v-60h80v40h70v-70h60l20-30 20 30h40v60h60v-40h100v70h100v130H530z" fill="#8a4a6b" />
      <path d="M930 640V380l12-14h66l12 14v260z" fill="#6b3a5e" />
      <path d="M952 366v-34h46v34zM962 332l13-32 13 32z" fill="#6b3a5e" />
      <path d="M962 400h26v50h-26z" fill="#ffb27a" />
      {/* Barandilla */}
      <path d="M530 640h540M560 640v130M610 640v130M660 640v130M710 640v130M760 640v130M810 640v130M860 640v130M910 640v130M960 640v130M1010 640v130M1050 640v130" stroke="#1a1a35" strokeWidth="9" />
      {/* Marco y contraventanas */}
      <path d="M530 130h540v640H530z" fill="none" stroke="#fff8ec" strokeWidth="24" />
      <path d="M390 118h116v664H390zM1094 118h116v664h-116z" fill="#3a4a97" />
      <path d="M410 160h76M410 220h76M410 280h76M410 340h76M410 400h76M410 460h76M410 520h76M410 580h76M410 640h76M410 700h76M1114 160h76M1114 220h76M1114 280h76M1114 340h76M1114 400h76M1114 460h76M1114 520h76M1114 580h76M1114 640h76M1114 700h76" stroke="#5c6bb3" strokeWidth="10" />
      {/* Suelo y luz */}
      <path d="M0 790h1600v210H0z" fill="#c9744a" />
      <path d="M560 790h480l170 210H390z" fill="#ffc998" opacity=".55" />
      {/* Sofá */}
      <path d="M60 640q0-50 50-50h230q50 0 50 50v190H60z" fill="#2e3b79" />
      <path d="M30 720q0-36 36-36t36 36v60h246v-60q0-36 36-36t36 36v160H30z" fill="#3a4a97" />
      <path d="M130 700h90v80h-90z" fill="#b6e0f0" />
      {/* Planta y lámpara */}
      <path d="M1290 900l-22-130h144l-22 130z" fill="#e7581f" />
      <path d="M1340 770c-10-120-90-170-130-180 10 90 50 160 130 180zM1340 770c0-150 30-230 70-270 30 110 0 210-70 270zM1340 770c30-90 100-130 160-130-20 80-80 130-160 130z" fill="#2f5d50" />
      <path d="M225 0v210" stroke="#1a1a35" strokeWidth="7" />
      <path d="M145 300q0-95 80-95t80 95z" fill="#e7581f" />
    </svg>
  );
}
