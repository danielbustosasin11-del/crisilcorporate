// Logo de CRISIL con gorro y barba de Papá Noel (toque navideño).
// Para quitarlo después de Navidad: en index.tsx cambiar <SantaLogo /> por <img src={logoAsset.url} ... />
export function SantaLogo({ className = "", alt = "" }: { className?: string; alt?: string }) {
  return (
    <svg viewBox="0 0 100 100" role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true} className={className}>
      <image href="/images/logo-crisil.png" x="0" y="0" width="100" height="100" />
      {/* Barba: nube blanca bajo la curva verde */}
      <g stroke="#b9c7d6" strokeWidth="0.7" strokeLinejoin="round">
        <path
          fill="#fff"
          d="M34 63 C31 69 33 74 38 75 C38 80 44 83 49 80 C52 85 59 85 62 80 C68 82 73 77 71 72 C76 70 78 64 75 58 C68 66 52 70 34 63 Z"
        />
      </g>
      <path d="M43 72 C46 70 50 71 52 73 M56 74 C59 72 63 72 66 70" fill="none" stroke="#d3dde8" strokeWidth="0.8" strokeLinecap="round" />
      {/* Gorro: rojo con ribete blanco y pompón */}
      <g transform="rotate(-12 52 24)">
        <path d="M37 24 C38 10 50 4 63 8 C70 10 76 17 80 23 C70 19 62 19 56 24 Z" fill="#d62828" />
        <path d="M44 14 C50 9 58 9 64 11" fill="none" stroke="#f26a6a" strokeWidth="1.6" strokeLinecap="round" opacity=".7" />
        <rect x="34" y="21.5" width="29" height="7" rx="3.5" fill="#fff" stroke="#b9c7d6" strokeWidth="0.7" />
        <circle cx="81" cy="23.5" r="4.3" fill="#fff" stroke="#b9c7d6" strokeWidth="0.7" />
      </g>
    </svg>
  );
}
