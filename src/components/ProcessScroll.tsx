import { useEffect, useRef, useState } from "react";
import { Check, MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { WHATSAPP } from "@/lib/offers";
import { useLang } from "@/lib/i18n";

const steps = [
  { t: "Elige tus piezas", te: "Choose your pieces", d: "Mira los más pedidos o todo el catálogo y elige qué quieres regalar.", de: "Browse the bestsellers or the full catalog and pick what you want to gift.", img: "/images/pasos/01-elige.webp", pos: "object-right" },
  { t: "Personaliza con tu marca", te: "Add your brand", d: "Envíanos tu logo por WhatsApp. Lo ponemos en el vidrio y, si quieres, también en la caja.", de: "Send us your logo on WhatsApp. We put it on the glass and, if you like, on the box too.", img: "/images/pasos/02-personaliza.webp", pos: "object-[75%_50%]" },
  { t: "Aprueba tu cotización", te: "Approve your quote", d: "Te enviamos precio, muestra del diseño y fecha de entrega. Confirmas y empezamos.", de: "We send you the price, a design preview and delivery date. You confirm and we start.", img: "/images/pasos/03-propuesta.webp", pos: "object-center" },
  { t: "Recibe tu pedido", te: "Receive your order", d: "Producimos, empacamos y enviamos a toda Bolivia. Sigues cada etapa con tu código de pedido.", de: "We produce, pack and ship across Bolivia. Follow every stage with your order code.", img: "/images/pasos/04-recibe.webp", pos: "object-[90%_10%]" },
];

export function ProcessScroll() {
  const [active, setActive] = useState(0);
  const { lang, t: tr } = useLang();
  const en = lang === "en";
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    const rootMargin = isDesktop ? "-45% 0px -45% 0px" : "-65% 0px -25% 0px";

    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset["i"]));
        }),
      { rootMargin },
    );
    refs.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="proceso" className="px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-10 grid gap-6 md:mb-14 md:grid-cols-2">
          <div>
                        <h2 className="display text-5xl leading-none md:text-6xl">{tr("Cómo pedir", "How to order")}</h2>
          </div>
          <p className="max-w-md self-end text-muted-foreground">
            {tr("Cuatro pasos, todo por WhatsApp. Te acompañamos desde la idea hasta la entrega.", "Four steps, all on WhatsApp. We guide you from idea to delivery.")}
          </p>
        </div>

        <div className="md:grid md:grid-cols-2 md:items-start md:gap-16">
          <div className="sticky top-3 z-10 h-[42svh] overflow-hidden rounded-3xl bg-secondary/40 md:order-2 md:top-10 md:h-[75vh]">
            {steps.map((s, i) => (
              <img
                key={s.t}
                src={s.img}
                alt={en ? s.te : s.t}
                loading={i === 0 ? "eager" : "lazy"}
                className={`absolute inset-0 h-full w-full object-cover ${s.pos} transition-[opacity,transform] duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${
                  i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
                }`}
              />
            ))}
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {steps.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full bg-white/90 transition-all duration-300 ${
                    i === active ? "w-5" : "w-1.5 opacity-50"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="md:order-1">
            {steps.map(({ t, te, d, de }, i) => (
              <article
                key={t}
                data-i={i}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                className={`flex min-h-[60svh] flex-col items-center justify-center border-b border-border px-2 py-10 text-center transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] last:border-0 md:min-h-[75vh] ${
                  i === active ? "translate-y-0 opacity-100" : "translate-y-5 opacity-25"
                }`}
              >
                <p className="mb-3 text-sm font-semibold text-[#4f9d8b]">{tr("Paso", "Step")} {i + 1} {tr("de", "of")} {steps.length}</p>
                <h3 className="display mb-4 text-4xl md:text-5xl">{en ? te : t}</h3>
                <p className="mx-auto max-w-sm text-lg leading-8 text-muted-foreground">{en ? de : d}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hola, quisiera hacer un pedido con el logo de mi empresa. Producto y cantidad: ")}`} target="_blank" rel="noopener noreferrer" data-track="Cómo pedir" className={buttonVariants({ size: "lg" })}>
            <MessageCircle size={18} /> {tr("Empezar mi pedido", "Start my order")}
          </a>
          <span className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <Check size={16} className="text-[#4f9d8b]" /> {tr("Pedido corporativo mínimo: 25 unidades", "Minimum corporate order: 25 units")}
          </span>
        </div>
      </div>
    </section>
  );
}
