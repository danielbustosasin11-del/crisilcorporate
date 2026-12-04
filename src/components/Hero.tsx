import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import { WHATSAPP } from "@/lib/offers";

// PORTADA: anuncios a pantalla completa que van rotando.
// Para cambiar un anuncio, editar `slides` (foto, título, texto y botón, en español e inglés).
// `mobileImage` es opcional: una versión vertical para celular.
type Slide = {
  tag: [string, string];
  title: [string, string];
  text: [string, string];
  cta: [string, string];
  href: string;
  image: string;
  mobileImage?: string;
  // Video corto sin sonido; `image` se usa como portada mientras carga
  video?: string;
  alt: string;
  position?: string;
};

const wa = (msg: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

const slides: Slide[] = [
  {
    tag: ["Piezas de autor", "Signature pieces"],
    title: ["Vidrio soplado a mano para tu mesa", "Hand-blown glass for your table"],
    text: [
      "Bowls, copas y vasos únicos para restaurantes, chefs y hoteles. Cada pieza se sopla a mano en Cochabamba.",
      "Unique bowls, goblets and glasses for restaurants, chefs and hotels. Every piece is hand-blown in Cochabamba.",
    ],
    cta: ["Cotizar para mi restaurante", "Quote for my restaurant"],
    href: wa("Hola, tengo un restaurante u hotel y quisiera cotizar piezas de vidrio soplado como el bowl globo. Nombre y cantidad: "),
    image: "/images/casos/portada-bowl.webp",
    mobileImage: "/images/casos/portada-bowl-movil.webp",
    alt: "Bowl globo de vidrio soplado a mano con un plato de alta cocina servido",
  },
  {
    tag: ["Caso real · Yango", "Real case · Yango"],
    title: ["Tu logo en cada brindis", "Your logo in every toast"],
    text: [
      "Copas y vasos de vidrio soplado con la marca de tu empresa, para eventos y regalos de fin de año.",
      "Hand-blown flutes and glasses carrying your company brand, for year-end events and gifts.",
    ],
    cta: ["Cotizar con mi logo", "Quote with my logo"],
    href: wa("Hola, vi las copas de Yango y quisiera cotizar piezas con el logo de mi empresa. Empresa y cantidad: "),
    image: "/images/yango/copas-barra.webp",
    alt: "Copas de vidrio con el logo de Yango servidas sobre una barra de madera",
    position: "object-[50%_55%]",
  },
  {
    tag: ["Mayoristas y envases", "Wholesale and jars"],
    title: ["Producción por volumen, precio de fábrica", "Volume production, factory prices"],
    text: [
      "Vasos, copas, jarras y frascos directo de nuestra planta, con stock y envíos a toda Bolivia. Más volumen, mejor precio.",
      "Glasses, goblets, pitchers and jars straight from our plant, in stock and shipped across Bolivia. More volume, better price.",
    ],
    cta: ["Pedir precio mayorista", "Get wholesale price"],
    href: wa("Hola, quisiera el precio de fábrica para mayoristas. Producto y cantidad: "),
    image: "/videos/fabrica.webp",
    video: "/videos/fabrica.mp4",
    alt: "Equipo de la planta de CRISIL trabajando junto al horno de vidrio",
  },
  {
    tag: ["Regalos corporativos · Fin de año", "Corporate gifts · Year-end"],
    title: ["Kits de regalo con tu marca", "Gift kits with your brand"],
    text: [
      "Vasos, floreros y frascos con tu logo, en cajas y bolsas personalizadas. Para clientes y equipos, desde 25 unidades.",
      "Glasses, vases and jars with your logo, in branded boxes and bags. For clients and teams, from 25 units.",
    ],
    cta: ["Armar mi kit", "Build my kit"],
    href: wa("Hola, quisiera armar un kit de regalo corporativo con mi logo. Empresa y cantidad: "),
    image: "/images/navidad/kit-regalos.webp",
    mobileImage: "/images/navidad/kit-regalos-movil.webp",
    alt: "Vasos, floreros y frascos de vidrio CRISIL junto a cajas y bolsas de regalo con un logo",
    position: "object-[70%_50%]",
  },
  {
    tag: ["Economía circular", "Circular economy"],
    title: ["El vidrio de Bolivia vuelve a nacer", "Bolivian glass, born again"],
    text: [
      "Le damos una segunda vida al vidrio de todo el país: lo reciclamos y lo soplamos a mano en Cochabamba, creando trabajo local en cada pieza.",
      "We give glass from across the country a second life: we recycle it and hand-blow it in Cochabamba, creating local jobs with every piece.",
    ],
    cta: ["Conocer cómo lo hacemos", "See how we do it"],
    href: "#historia",
    image: "/videos/portada-fuego.webp",
    video: "/videos/portada-fuego.mp4",
    alt: "Artesano de CRISIL con vidrio al rojo vivo en la caña de soplado",
    position: "object-[50%_30%]",
  },
];

const SECONDS = 7;

export function Hero() {
  const { lang, t } = useLang();
  const L = lang === "en" ? 1 : 0;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touchX, setTouchX] = useState<number | null>(null);
  const go = (n: number) => setI((n + slides.length) % slides.length);

  useEffect(() => {
    let reduce = false;
    try {
      reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch {
      reduce = false;
    }
    if (paused || reduce) return;
    const id = window.setTimeout(() => setI((c) => (c + 1) % slides.length), SECONDS * 1000);
    return () => window.clearTimeout(id);
  }, [paused, i]);

  return (
    <section
      id="inicio"
      aria-roledescription="carrusel"
      aria-label={t("Anuncios", "Announcements")}
      className="relative h-[100svh] min-h-[600px] overflow-hidden bg-[#0b1a33] text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => setTouchX(e.touches[0]?.clientX ?? null)}
      onTouchEnd={(e) => {
        if (touchX === null) return;
        const d = touchX - (e.changedTouches[0]?.clientX ?? touchX);
        if (d > 40) go(i + 1);
        else if (d < -40) go(i - 1);
        setTouchX(null);
      }}
    >
      {slides.map((s, n) => {
        const active = n === i;
        const external = s.href.startsWith("http");
        return (
          <div key={s.image} aria-hidden={!active} className={`absolute inset-0 transition-opacity duration-1000 ease-out motion-reduce:transition-none ${active ? "z-10 opacity-100" : "z-0 opacity-0"}`}>
            {s.video ? (
              <video
                src={s.video}
                poster={s.image}
                muted
                loop
                playsInline
                autoPlay
                preload={active ? "auto" : "none"}
                aria-label={s.alt}
                className={`absolute inset-0 h-full w-full object-cover ${s.position ?? "object-center"}`}
              />
            ) : (
            <picture>
              {s.mobileImage && <source media="(max-width: 767px)" srcSet={s.mobileImage} />}
              <img
                src={s.image}
                alt={s.alt}
                loading={n === 0 ? "eager" : "lazy"}
                fetchPriority={n === 0 ? "high" : "auto"}
                className={`absolute inset-0 h-full w-full object-cover ${s.position ?? "object-center"} transition-transform duration-[8000ms] ease-out motion-reduce:transition-none ${active ? "scale-100" : "scale-[1.04]"}`}
              />
            </picture>
            )}
            {/* Sombra suave para que el texto se lea sobre cualquier foto */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/35 md:bg-gradient-to-r md:from-black/80 md:via-black/45 md:to-black/5" />
            <div className="relative mx-auto flex h-full max-w-[1400px] items-end px-5 pb-28 md:items-center md:px-10 md:pb-0">
              <div className="max-w-xl">
                <p className="text-sm font-semibold text-white/80">{s.tag[L]}</p>
                <h1 className="display mt-3 text-[2.9rem] leading-[1] md:text-7xl">{s.title[L]}</h1>
                <p className="mt-4 max-w-md text-base leading-7 text-white/85 md:text-lg md:leading-8">{s.text[L]}</p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={s.href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer", "data-track": `Portada: ${s.title[0]}` } : {})}
                    tabIndex={active ? 0 : -1}
                    className={buttonVariants({ variant: "light", size: "lg" })}
                  >
                    {external && <MessageCircle size={18} />} {s.cta[L]}
                  </a>
                  <a href="#regalos" tabIndex={active ? 0 : -1} className={buttonVariants({ variant: "glass", size: "lg" })}>
                    {t("Ver el catálogo", "See the catalog")}
                  </a>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Controles: flechas y puntos */}
      <div className="absolute inset-x-0 bottom-6 z-20 mx-auto flex max-w-[1400px] items-center gap-4 px-5 md:bottom-10 md:px-10">
        <button type="button" onClick={() => go(i - 1)} aria-label={t("Anuncio anterior", "Previous")} className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition hover:bg-white/15 md:flex">
          <ChevronLeft size={18} />
        </button>
        <div className="flex gap-2">
          {slides.map((s, n) => (
            <button key={s.image} type="button" onClick={() => setI(n)} aria-label={`${t("Anuncio", "Slide")} ${n + 1}`} aria-current={n === i} className={`h-1.5 rounded-full bg-white transition-all ${n === i ? "w-8" : "w-1.5 opacity-50 hover:opacity-80"}`} />
          ))}
        </div>
        <button type="button" onClick={() => go(i + 1)} aria-label={t("Anuncio siguiente", "Next")} className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition hover:bg-white/15 md:flex">
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}
