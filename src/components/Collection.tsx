import { Reveal } from "@/components/Reveal";
import { MediaCarousel } from "@/components/CaseStudy";
import { buttonVariants } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import { WHATSAPP } from "@/lib/offers";

// Floreros (pieza de colección): UNA sola card con varias fotos. Para cambiar fotos, editar esta lista.
const vases = [
  "/images/productos/floreros-lujo-1.webp",
  "/images/productos/floreros-lujo-2.webp",
  "/images/productos/florero-fn.webp",
  "/images/productos/floreros.webp",
  "/images/productos/florero-fn-2.webp",
].map((src) => ({ src }));

// Jarras: fotos actuales del catálogo. Cuando haya fotos nuevas, cambiar solo "img".
const jugs = [
  { id: "jf", name: ["Jarra Anillada", "Ringed Jug"], img: "/images/productos/jf.webp", msg: "Hola, me interesa la Jarra Anillada (JF). Cantidad: " },
  { id: "jch", name: ["Jarra Chirimoya", "Chirimoya Jug"], img: "/images/productos/jch.webp", msg: "Hola, me interesa la Jarra Chirimoya (JCH). Cantidad: " },
  { id: "mix-rio", name: ["Set Río", "Río set"], img: "/images/productos/mix-rio.webp", msg: "Hola, me interesa el set de jarra y vasos Río. Cantidad: " },
  { id: "rio-alto", name: ["Jarra Río alta", "Tall Río jug"], img: "/images/productos/rio-alto.webp", msg: "Hola, me interesa la Jarra Río alta. Cantidad: " },
];

const wa = (msg: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

export function Collection() {
  const { lang, t } = useLang();
  const L = lang === "en" ? 1 : 0;
  return (
    <section id="floreros" className="scroll-mt-4 bg-card px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1100px]">
        <Reveal>
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
            <MediaCarousel media={vases} name={t("Floreros CRISIL", "CRISIL vases")} />
            <div>
              <h2 className="display text-4xl leading-none md:text-5xl">{t("Floreros de colección", "Collector vases")}</h2>
              <p className="mt-5 max-w-md text-muted-foreground">
                {t(
                  "Más de 30 modelos soplados a mano en vidrio reciclado, desde piezas pequeñas hasta el florero escultórico de 38 cm. Para decorar una mesa, una recepción o regalar en caja.",
                  "Over 30 hand-blown models in recycled glass, from small pieces to the 38 cm sculptural vase. To decorate a table, a reception or to give in a gift box.",
                )}
              </p>
              <a href={wa("Hola, quiero ver el catálogo de floreros de CRISIL. Me interesa: ")} target="_blank" rel="noopener noreferrer" data-track="Floreros" className={buttonVariants({ size: "lg", className: "mt-7" })}>
                {t("Pedir catálogo de floreros", "Ask for the vase catalog")}
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <h3 className="display mt-20 text-3xl leading-none md:text-4xl">{t("Jarras", "Pitchers")}</h3>
          <p className="mt-3 max-w-xl text-muted-foreground">{t("Para agua, jugos y limonada. Con tu logo, desde 25 piezas.", "For water, juice and lemonade. With your logo, from 25 pieces.")}</p>
        </Reveal>
        <div className="-mx-5 mt-8 flex scroll-pl-5 snap-x gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:px-0">
          {jugs.map((j) => (
            <figure key={j.id} className="w-[58vw] shrink-0 snap-start sm:w-[36vw] md:w-auto">
              <div className="aspect-square overflow-hidden rounded-2xl bg-[#efebe5]">
                <img src={j.img} alt={j.name[L]} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-2 text-sm">
                <span className="font-semibold">{j.name[L]}</span>
                <a href={wa(j.msg)} target="_blank" rel="noopener noreferrer" data-track={`Jarra ${j.id}`} className="font-semibold text-primary underline underline-offset-4">
                  {t("Cotizar", "Quote")}
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
