import { useState } from "react";
import { useLang } from "@/lib/i18n";

// MARCAS QUE TRABAJAN CON CRISIL: franja que pasa sola debajo de la portada.
// LOGOS: guardar cada logo (PNG sin fondo, idealmente horizontal) en /public/images/marcas/logos/
// con el nombre de `file` (por ejemplo yango.png). Si el archivo no existe, se muestra el nombre escrito.
const brands: { name: string; file: string }[] = [
  { name: "Yango", file: "yango.png" },
  { name: "COFAR", file: "cofar.png" },
  { name: "Del Valle", file: "del-valle.png" },
  { name: "Trato", file: "trato.png" },
  { name: "Ullampu", file: "ullampu.png" },
  { name: "B&R", file: "b-r.png" },
];

function Brand({ b }: { b: (typeof brands)[number] }) {
  const [failed, setFailed] = useState(false);
  if (!failed)
    return (
      <img
        src={`/images/marcas/logos/${b.file}`}
        alt={b.name}
        onError={() => setFailed(true)}
        className="h-9 w-auto max-w-[150px] object-contain opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0 md:h-11"
      />
    );
  return <span className="display whitespace-nowrap text-3xl font-semibold text-primary/55 md:text-4xl">{b.name}</span>;
}

export function BrandStrip() {
  const { t } = useLang();
  // Se repite la lista para que el movimiento sea continuo
  const loop = [...brands, ...brands, ...brands, ...brands];
  return (
    <section aria-label={t("Marcas que trabajan con CRISIL", "Brands that work with CRISIL")} className="border-b border-border bg-card py-8 md:py-10">
      <p className="px-5 text-center text-sm font-medium text-muted-foreground">
        {t("Empresas que ya trabajaron con nosotros", "Companies that have worked with us")}
      </p>
      <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <ul className="brand-marquee flex w-max items-center gap-14 md:gap-20">
          {loop.map((b, i) => (
            <li key={`${b.name}-${i}`} aria-hidden={i >= brands.length}>
              <Brand b={b} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
