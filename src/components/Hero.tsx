import { MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import { WHATSAPP } from "@/lib/offers";

// PORTADA: una sola imagen, un mensaje y dos botones. Para cambiar la foto o el texto, editar este archivo.
const MSG = encodeURIComponent(
  "Hola, vi las copas de Yango y quisiera cotizar piezas con el logo de mi empresa. Empresa y cantidad: ",
);

export function Hero() {
  const { t } = useLang();
  const facts = [
    t("Desde 25 unidades", "From 25 units"),
    t("Vidrio reciclado, soplado a mano", "Hand-blown recycled glass"),
    t("Envíos a toda Bolivia", "Shipping across Bolivia"),
  ];
  return (
    <section id="inicio" className="px-5 pb-16 md:px-10 md:pb-20">
      <div className="mx-auto grid max-w-[1320px] gap-8 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
        <figure className="relative lg:order-2">
          <img
            src="/images/yango/copas-primer-plano.webp"
            alt={t("Copas de vidrio con el logo de Yango servidas sobre una barra de madera", "Glass flutes with the Yango logo served on a wooden bar")}
            fetchPriority="high"
            className="h-[44svh] min-h-72 w-full rounded-3xl object-cover object-[50%_48%] lg:h-[min(76vh,720px)]"
          />
          <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-primary shadow-sm backdrop-blur">
            {t("Copas personalizadas para Yango", "Custom flutes made for Yango")}
          </figcaption>
        </figure>

        <div className="lg:order-1">
          <h1 className="display text-[3.25rem] leading-[0.98] text-primary md:text-7xl xl:text-[5.5rem]">
            {t("Tu logo en cada brindis", "Your logo in every toast")}
          </h1>
          <p className="mt-5 max-w-md text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
            {t(
              "Copas, vasos y regalos de vidrio con la marca de tu empresa, para clientes, equipos y eventos de fin de año.",
              "Flutes, glasses and gifts carrying your company brand, for clients, teams and year-end events.",
            )}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href={`https://wa.me/${WHATSAPP}?text=${MSG}`} target="_blank" rel="noopener noreferrer" data-track="Portada Yango" className={buttonVariants({ size: "lg" })}>
              <MessageCircle size={18} /> {t("Cotizar por WhatsApp", "Quote on WhatsApp")}
            </a>
            <a href="#regalos" className={buttonVariants({ variant: "outline", size: "lg" })}>
              {t("Ver el catálogo", "See the catalog")}
            </a>
          </div>
          <ul className="mt-8 flex flex-col gap-2 border-t border-border pt-5 text-sm font-medium text-foreground/80 sm:flex-row sm:flex-wrap sm:gap-x-7">
            {facts.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#4f9d8b]" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
