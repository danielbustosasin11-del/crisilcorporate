// Logo de CRISIL con gorro de Papá Noel (toque navideño).
// Para quitarlo después de Navidad: en index.tsx cambiar <SantaLogo /> por <img src={logoAsset.url} ... />
export function SantaLogo({ className = "", alt = "" }: { className?: string; alt?: string }) {
  return (
    <svg viewBox="0 0 100 100" role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true} className={className}>
      <image href="/images/logo-crisil.png" x="0" y="0" width="100" height="100" />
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
