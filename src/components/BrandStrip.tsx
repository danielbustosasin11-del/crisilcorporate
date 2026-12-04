import { useState } from "react";
import { useLang } from "@/lib/i18n";

// MARCAS QUE TRABAJAN CON CRISIL: franja que pasa sola debajo de la portada.
// Para sumar una marca: guardar su logo en /public/images/marcas/logos/ y agregar una línea aquí.
// `size` es la altura del logo (celular / computadora); los logos más cuadrados llevan más altura.
const brands: { name: string; file: string; size: string }[] = [
  { name: "Yango", file: "yango.png", size: "h-7 md:h-9" },
  { name: "COFAR", file: "cofar.png", size: "h-12 md:h-14" },
  { name: "Del Valle", file: "del-valle.png", size: "h-10 md:h-12" },
  { name: "Trato", file: "trato.png", size: "h-11 md:h-12 rounded-md" },
  { name: "Hipermaxi", file: "hipermaxi.png", size: "h-10 md:h-11" },
  { name: "Illampu", file: "illampu.png", size: "h-14 md:h-16" },
];

function Brand({ b }: { b: (typeof brands)[number] }) {
  const [failed, setFailed] = useState(false);
  if (!failed)
    return (
      <img
        src={`/images/marcas/logos/${b.file}`}
        alt={b.name}
        loading="lazy"
        onError={() => setFailed(true)}
        className={`${b.size} w-auto object-contain mix-blend-multiply opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0`}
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
