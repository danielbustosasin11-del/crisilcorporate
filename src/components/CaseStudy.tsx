import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { buttonVariants } from "@/components/ui/button";
import { WHATSAPP } from "@/lib/offers";
import { Reveal } from "@/components/Reveal";

// CRISIL x COFAR: regalo corporativo por el Día del Médico. Las fotos cambian solas o con las flechas.
// CASOS REALES. Cada caso tiene fotos y/o videos (`media`). Un video es un .mp4 con su portada .webp del mismo nombre.
type Media = { src: string; video?: boolean };
const cases: { id: string; name: string; tag: [string, string]; text: [string, string]; media: Media[]; msg: string }[] = [
  {
    id: "yango",
    name: "CRISIL × Yango",
    tag: ["Evento de fin de año", "Year-end event"],
    text: [
      "Copas flauta con el logo de Yango en su brindis de fin de año.",
      "Flutes with the Yango logo at their year-end toast.",
    ],
    media: [{ src: "/images/yango/brindis-yango.webp" }, { src: "/images/yango/copas-primer-plano.webp" }, { src: "/images/yango/copas-barra.webp" }],
    msg: "Hola, vi el caso CRISIL x Yango y quisiera copas con el logo de mi empresa. Empresa y cantidad: ",
  },
  {
    id: "ullampu",
    name: "CRISIL × Illampu",
    tag: ["Regalo de Navidad", "Christmas gift"],
    text: [
      "Vasos grabados con su logo y un «Feliz Navidad» para sus clientes.",
      "Glasses engraved with their logo and a «Merry Christmas» for their clients.",
    ],
    media: [{ src: "/images/casos/ullampu-vasos.webp" }, { src: "/videos/ullampu-templado", video: true }],
    msg: "Hola, vi los vasos grabados de Illampu y quisiera algo así con mi logo para Navidad. Empresa y cantidad: ",
  },
  {
    id: "cofar",
    name: "CRISIL × COFAR",
    tag: ["Día del Médico", "Doctor's Day"],
    text: [
      "Un vaso soplado a mano con el logo de Novadol Forte para médicos de todo el país.",
      "A hand-blown glass with the Novadol Forte logo for doctors across the country.",
    ],
    media: ["/images/cofar/medico-1.webp", "/images/cofar/medico-2.webp", "/images/cofar/medico-3.webp", "/images/cofar/medico-4.webp"].map((src) => ({ src })),
    msg: "Hola, vi el caso CRISIL x COFAR y quisiera cotizar un regalo corporativo similar para mi empresa. Empresa: ",
  },
  {
    id: "cocina",
    name: "Alta cocina",
    tag: ["Restaurantes", "Restaurants"],
    text: [
      "Nuestro bowl globo, soplado a mano, en la mesa de un restaurante de autor.",
      "Our hand-blown globe bowl on the table of a chef-driven restaurant.",
    ],
    media: [{ src: "/images/casos/bowl-cocina-2.webp" }, { src: "/images/casos/bowl-cocina-1.webp" }],
    msg: "Hola, tengo un restaurante y me interesan piezas de vidrio soplado como el bowl globo. Restaurante y cantidad: ",
  },
];

// ENVASES EN USO: marcas que venden sus productos en nuestros frascos y botellas.
const shelf: { media: Media[]; brand: string; text: [string, string] }[] = [
  { media: [{ src: "/videos/del-valle-gondola-2", video: true }], brand: "Del Valle", text: ["Mermeladas en nuestro frasco", "Jams in our jar"] },
  {
    media: ["/images/marcas/trato-frasco.webp", "/images/marcas/trato-cuchara.webp", "/images/marcas/trato-tabla.webp"].map((src) => ({ src })),
    brand: "Trato",
    text: ["Llajua artesanal en nuestro frasco", "Artisan llajua in our jar"],
  },
  { media: [{ src: "/images/marcas/valerie-and-me.webp" }], brand: "Valerie & Me", text: ["Envases con su etiqueta", "Jars with their own label"] },
];

// Carrusel de fotos/videos: cambia solo cada 4,5 s o con las flechas.
function MediaCarousel({ media, name, className = "" }: { media: Media[]; name: string; className?: string }) {
  const { t } = useLang();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = media.length;
  const go = (k: number) => setI((k + n) % n);

  useEffect(() => {
    if (paused || n < 2) return;
    const id = window.setInterval(() => setI((x) => (x + 1) % n), 4500);
    return () => window.clearInterval(id);
  }, [paused, n]);

  return (
    <div className={`relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted ${className}`} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {media.map((m, k) => {
        const cls = `absolute inset-0 h-full w-full object-cover transition-all duration-1000 ease-out motion-reduce:transition-none ${k === i ? "scale-100 opacity-100" : "scale-105 opacity-0"}`;
        return m.video ? (
          <video key={m.src} src={`${m.src}.mp4`} poster={`${m.src}.webp`} muted loop playsInline autoPlay preload="none" aria-label={name} className={cls} />
        ) : (
          <img key={m.src} src={m.src} alt={`${name} (${k + 1} / ${n})`} loading="lazy" className={cls} />
        );
      })}
      {n > 1 && (
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/55 to-transparent p-3">
          <button type="button" onClick={() => go(i - 1)} aria-label={t("Foto anterior", "Previous photo")} className="flex h-7 w-7 items-center justify-center rounded-full bg-white/85 text-primary hover:bg-white">
            <ArrowLeft size={14} />
          </button>
          <div className="flex gap-1.5">
            {media.map((m, k) => (
              <button key={m.src} type="button" onClick={() => setI(k)} aria-label={`${t("Foto", "Photo")} ${k + 1}`} className={`h-1.5 rounded-full bg-white transition-all ${k === i ? "w-5" : "w-1.5 opacity-60"}`} />
            ))}
          </div>
          <button type="button" onClick={() => go(i + 1)} aria-label={t("Foto siguiente", "Next photo")} className="flex h-7 w-7 items-center justify-center rounded-full bg-white/85 text-primary hover:bg-white">
            <ArrowRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
}

function Case({ c }: { c: (typeof cases)[number] }) {
  const { lang, t } = useLang();
  const L = lang === "en" ? 1 : 0;
  return (
    <Reveal>
      <article className="flex h-full flex-col">
        <MediaCarousel media={c.media} name={c.name} />
        <p className="mt-4 text-xs font-semibold text-[#4f9d8b]">{c.tag[L]}</p>
        <h3 className="display mt-1 text-2xl leading-tight md:text-[1.7rem]">{c.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{c.text[L]}</p>
        <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(c.msg)}`} target="_blank" rel="noopener noreferrer" data-track={`Caso ${c.id}`} className={buttonVariants({ variant: "outline", size: "sm", className: "mt-4 w-fit" })}>
          {t("Quiero algo así", "I want this")}
        </a>
      </article>
    </Reveal>
  );
}

export function CaseStudy() {
  const { lang, t } = useLang();
  return (
    <section id="casos" className="scroll-mt-4 bg-card px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <h2 className="display text-4xl leading-none md:text-5xl">{t("Casos reales", "Real cases")}</h2>
          <p className="mt-4 max-w-xl text-muted-foreground">{t("Empresas, restaurantes y marcas que ya trabajan con piezas CRISIL.", "Companies, restaurants and brands already working with CRISIL pieces.")}</p>
        </Reveal>
        <div className="-mx-5 mt-10 flex scroll-pl-5 snap-x gap-4 overflow-x-auto px-5 pb-3 md:mx-0 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
          {cases.map((c) => (
            <div key={c.id} className="w-[68vw] shrink-0 snap-start sm:w-[44vw] md:w-auto">
              <Case c={c} />
            </div>
          ))}
        </div>

        <Reveal>
          <h3 className="display mt-20 text-3xl leading-none md:text-4xl">{t("Nuestros envases, en uso", "Our jars, in use")}</h3>
          <p className="mt-3 max-w-xl text-muted-foreground">{t("Marcas bolivianas que envasan sus productos en frascos y botellas CRISIL.", "Bolivian brands that package their products in CRISIL jars and bottles.")}</p>
        </Reveal>
        <div className="-mx-5 mt-8 flex scroll-pl-5 snap-x gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:w-3/4 md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0">
          {shelf.map((m) => (
            <figure key={m.brand} className="w-[68vw] shrink-0 snap-start sm:w-[44vw] md:w-auto">
              <MediaCarousel media={m.media} name={m.brand} />
              <figcaption className="mt-3 text-sm">
                <span className="font-semibold">{m.brand}</span> <span className="text-muted-foreground">· {lang === "en" ? m.text[1] : m.text[0]}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
