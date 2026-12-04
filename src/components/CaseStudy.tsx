import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { buttonVariants } from "@/components/ui/button";
import { WHATSAPP } from "@/lib/offers";
import { Reveal } from "@/components/Reveal";

// CRISIL x COFAR: regalo corporativo por el Día del Médico. Las fotos cambian solas o con las flechas.
const cases = [
  {
    id: "yango",
    name: "CRISIL × Yango",
    tag: ["Evento de fin de año", "Year-end event"],
    text: [
      "Copas flauta sopladas a mano con el logo de Yango, servidas en su brindis de fin de año.",
      "Hand-blown flutes with the Yango logo, served at their year-end toast.",
    ],
    photos: ["/images/yango/copas-primer-plano.webp", "/images/yango/copas-barra.webp"],
    msg: "Hola, vi el caso CRISIL x Yango y quisiera copas con el logo de mi empresa. Empresa y cantidad: ",
  },
  {
    id: "cofar",
    name: "CRISIL × COFAR",
    tag: ["Día del Médico", "Doctor's Day"],
    text: [
      "Laboratorios COFAR regaló a médicos de todo el país un vaso soplado a mano con el logo de Novadol Forte, en caja «Feliz día del Médico».",
      "COFAR Laboratories gave doctors across the country a hand-blown glass with the Novadol Forte logo, in a «Happy Doctor's Day» box.",
    ],
    photos: ["/images/cofar/medico-1.webp", "/images/cofar/medico-2.webp", "/images/cofar/medico-3.webp", "/images/cofar/medico-4.webp"],
    msg: "Hola, vi el caso CRISIL x COFAR y quisiera cotizar un regalo corporativo similar para mi empresa. Empresa: ",
  },
];

function Case({ c }: { c: (typeof cases)[number] }) {
  const { lang, t } = useLang();
  const L = lang === "en" ? 1 : 0;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = c.photos.length;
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
          {c.photos.map((src, k) => (
            <img
              key={src}
              src={src}
              alt={`${c.name} (${k + 1} / ${n})`}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ease-out motion-reduce:transition-none ${k === i ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}
            />
          ))}
          {n > 1 && (
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/55 to-transparent p-4">
              <button type="button" onClick={() => go(i - 1)} aria-label={t("Foto anterior", "Previous photo")} className="flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-primary hover:bg-white">
                <ArrowLeft size={16} />
              </button>
              <div className="flex gap-1.5">
                {c.photos.map((src, k) => (
                  <button key={src} type="button" onClick={() => setI(k)} aria-label={`${t("Foto", "Photo")} ${k + 1}`} className={`h-2 rounded-full bg-white transition-all ${k === i ? "w-6" : "w-2 opacity-60"}`} />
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
  const { t } = useLang();
  return (
    <section id="casos" className="scroll-mt-4 bg-card px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <h2 className="display text-5xl leading-none md:text-6xl">{t("Casos reales", "Real cases")}</h2>
          <p className="mt-4 max-w-xl text-muted-foreground">{t("Empresas que ya regalaron y brindaron con piezas CRISIL con su marca.", "Companies that already gifted and toasted with CRISIL pieces carrying their brand.")}</p>
        </Reveal>
        <div className="mt-12 grid gap-14 md:grid-cols-2 md:gap-12">
          {cases.map((c) => (
            <Case key={c.id} c={c} />
          ))}
        </div>
      </div>
    </section>
  );
}
