import { useLang } from "@/lib/i18n";

// MARCAS QUE CONFÍAN EN CRISIL: franja que pasa sola debajo de la portada.
// Para usar el logo real, guardar la imagen (PNG sin fondo) en /public/images/marcas/logos/
// y poner la ruta en `logo`. Sin logo se muestra el nombre con letra de la marca CRISIL.
const brands: { name: string; logo?: string }[] = [
  { name: "Yango" },
  { name: "COFAR" },
  { name: "Del Valle" },
  { name: "Trato" },
  { name: "B&R" },
];

function Brand({ b }: { b: (typeof brands)[number] }) {
  return b.logo ? (
    <img src={b.logo} alt={b.name} className="h-8 w-auto object-contain opacity-70 grayscale md:h-10" />
  ) : (
    <span className="display whitespace-nowrap text-3xl font-semibold text-primary/55 md:text-4xl">{b.name}</span>
  );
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
