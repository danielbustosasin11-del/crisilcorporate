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
      "Copas flauta sopladas a mano con el logo de Yango, servidas en su brindis de fin de año.",
      "Hand-blown flutes with the Yango logo, served at their year-end toast.",
    ],
    media: [{ src: "/images/yango/brindis-yango.webp" }, { src: "/images/yango/copas-primer-plano.webp" }, { src: "/images/yango/copas-barra.webp" }],
    msg: "Hola, vi el caso CRISIL x Yango y quisiera copas con el logo de mi empresa. Empresa y cantidad: ",
  },
  {
    id: "ullampu",
    name: "CRISIL × Ullampu",
    tag: ["Regalo de Navidad", "Christmas gift"],
    text: [
      "Vasos grabados con el logo de Ullampu y un saludo de «Feliz Navidad», listos para sus clientes.",
      "Glasses engraved with the Ullampu logo and a «Merry Christmas» greeting, ready for their clients.",
    ],
    media: [{ src: "/images/casos/ullampu-vasos.webp" }, { src: "/videos/ullampu-templado", video: true }],
    msg: "Hola, vi los vasos grabados de Ullampu y quisiera algo así con mi logo para Navidad. Empresa y cantidad: ",
  },
  {
    id: "cofar",
    name: "CRISIL × COFAR",
    tag: ["Día del Médico", "Doctor's Day"],
    text: [
      "Laboratorios COFAR regaló a médicos de todo el país un vaso soplado a mano con el logo de Novadol Forte, en caja «Feliz día del Médico».",
      "COFAR Laboratories gave doctors across the country a hand-blown glass with the Novadol Forte logo, in a «Happy Doctor's Day» box.",
    ],
    media: ["/images/cofar/medico-1.webp", "/images/cofar/medico-2.webp", "/images/cofar/medico-3.webp", "/images/cofar/medico-4.webp"].map((src) => ({ src })),
    msg: "Hola, vi el caso CRISIL x COFAR y quisiera cotizar un regalo corporativo similar para mi empresa. Empresa: ",
  },
  {
    id: "cocina",
    name: "Alta cocina",
    tag: ["Restaurantes", "Restaurants"],
    text: [
      "Nuestro bowl globo, soplado a mano, en la mesa de un restaurante de autor. El vidrio también es parte del plato.",
      "Our hand-blown globe bowl on the table of a chef-driven restaurant. The glass is part of the dish.",
    ],
    media: [{ src: "/images/casos/bowl-cocina-2.webp" }, { src: "/images/casos/bowl-cocina-1.webp" }],
    msg: "Hola, tengo un restaurante y me interesan piezas de vidrio soplado como el bowl globo. Restaurante y cantidad: ",
  },
];

// EN GÓNDOLA: marcas que venden sus productos en nuestros frascos y botellas.
const shelf: { src: string; video?: boolean; brand: string; text: [string, string] }[] = [
  { src: "/videos/del-valle-gondola-2", video: true, brand: "Del Valle", text: ["Mermeladas en nuestro frasco", "Jams in our jar"] },
  { src: "/images/marcas/del-valle-gondola.webp", brand: "Del Valle", text: ["En supermercados de Bolivia", "In Bolivian supermarkets"] },
  { src: "/images/marcas/valerie-and-me.webp", brand: "Valerie & Me", text: ["Envases con su etiqueta", "Jars with their own label"] },
];

function Case({ c }: { c: (typeof cases)[number] }) {
  const { lang, t } = useLang();
  const L = lang === "en" ? 1 : 0;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = c.media.length;
  const go = (k: number) => setI((k + n) % n);

  useEffect(() => {
    if (paused || n < 2) return;
    const id = window.setInterval(() => setI((x) => (x + 1) % n), 4500);
    return () => window.clearInterval(id);
  }, [paused, n]);

  return (
    <Reveal>
      <article className="flex h-full flex-col">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-muted" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          {c.media.map((m, k) => {
            const cls = `absolute inset-0 h-full w-full object-cover transition-all duration-1000 ease-out motion-reduce:transition-none ${k === i ? "scale-100 opacity-100" : "scale-105 opacity-0"}`;
            return m.video ? (
              <video key={m.src} src={`${m.src}.mp4`} poster={`${m.src}.webp`} muted loop playsInline autoPlay preload="none" aria-label={c.name} className={cls} />
            ) : (
              <img key={m.src} src={m.src} alt={`${c.name} (${k + 1} / ${n})`} loading="lazy" className={cls} />
            );
          })}
          {n > 1 && (
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/55 to-transparent p-4">
              <button type="button" onClick={() => go(i - 1)} aria-label={t("Foto anterior", "Previous photo")} className="flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-primary hover:bg-white">
                <ArrowLeft size={16} />
              </button>
              <div className="flex gap-1.5">
                {c.media.map((m, k) => (
                  <button key={m.src} type="button" onClick={() => setI(k)} aria-label={`${t("Foto", "Photo")} ${k + 1}`} className={`h-2 rounded-full bg-white transition-all ${k === i ? "w-6" : "w-2 opacity-60"}`} />
                ))}
              </div>
              <button type="button" onClick={() => go(i + 1)} aria-label={t("Foto siguiente", "Next photo")} className="flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-primary hover:bg-white">
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
        <p className="mt-6 text-sm font-semibold text-[#4f9d8b]">{c.tag[L]}</p>
        <h3 className="display mt-1 text-4xl leading-none md:text-5xl">{c.name}</h3>
        <p className="mt-4 max-w-md flex-1 leading-7 text-muted-foreground">{c.text[L]}</p>
        <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(c.msg)}`} target="_blank" rel="noopener noreferrer" data-track={`Caso ${c.id}`} className={buttonVariants({ variant: "outline", size: "lg", className: "mt-6 w-fit" })}>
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
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <h2 className="display text-5xl leading-none md:text-6xl">{t("Casos reales", "Real cases")}</h2>
          <p className="mt-4 max-w-xl text-muted-foreground">{t("Empresas, restaurantes y marcas que ya trabajan con piezas CRISIL.", "Companies, restaurants and brands already working with CRISIL pieces.")}</p>
        </Reveal>
        <div className="mt-12 grid gap-14 md:grid-cols-2 md:gap-x-12 md:gap-y-20">
          {cases.map((c) => (
            <Case key={c.id} c={c} />
          ))}
        </div>

        <Reveal>
          <h3 className="display mt-24 text-4xl leading-none md:text-5xl">{t("Nuestros envases, en góndola", "Our jars, on the shelf")}</h3>
          <p className="mt-4 max-w-xl text-muted-foreground">{t("Marcas bolivianas que venden sus productos en frascos y botellas CRISIL.", "Bolivian brands that sell their products in CRISIL jars and bottles.")}</p>
        </Reveal>
        <div className="-mx-5 mt-8 flex snap-x gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {shelf.map((m) => (
            <figure key={m.src} className="w-[72vw] shrink-0 snap-start md:w-auto">
              <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-muted">
                {m.video ? (
                  <video src={`${m.src}.mp4`} poster={`${m.src}.webp`} muted loop playsInline autoPlay preload="none" aria-label={m.brand} className="h-full w-full object-cover" />
                ) : (
                  <img src={m.src} alt={m.brand} loading="lazy" className="h-full w-full object-cover" />
                )}
              </div>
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
