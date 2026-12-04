import { useLang } from "@/lib/i18n";
import { CountUp, Reveal } from "@/components/Reveal";

// NUESTRA HISTORIA: quiénes somos, cómo se hace el vidrio, impacto, misión y visión.
// Los textos vienen de la misión/visión de CRISIL y del catálogo CRISIL COLLECTION 3.

type Pair = [string, string];

const facts: { value: string; to?: number; suffix?: string; label: Pair }[] = [
  { value: "1991", label: ["año en que se fundó CRISIL", "year CRISIL was founded"] },
  { value: "2001", label: ["empezamos a exportar", "we started exporting"] },
  { value: "80", to: 80, suffix: "+", label: ["personas con empleo directo", "people directly employed"] },
  { value: "500", to: 500, suffix: "+", label: ["familias recolectoras con las que trabajamos", "collector families we work with"] },
];

const process: { image: string; title: Pair; text: Pair }[] = [
  {
    image: "/images/historia/proceso-1.webp",
    title: ["Rotura y lavado", "Breaking and washing"],
    text: [
      "El vidrio de los centros de acopio se rompe en trozos pequeños y se lava con agua. Todo el trabajo es a mano.",
      "Glass from collection centers is broken into small pieces and washed with water. All of it is done by hand.",
    ],
  },
  {
    image: "/images/historia/proceso-2.webp",
    title: ["Fundición", "Melting"],
    text: [
      "El vidrio se funde hasta volverse una masa viscosa, mientras el equipo alimenta el horno sin parar.",
      "The glass melts into a viscous mass while the team keeps feeding the furnace.",
    ],
  },
  {
    image: "/images/historia/proceso-3.webp",
    title: ["Transformación", "Shaping"],
    text: [
      "Del vidrio fundido se sopla y se moldea cada pieza: vasos, jarras, copas y envases. El proceso es manual.",
      "Each piece is blown and shaped from the molten glass: glasses, pitchers, goblets and jars. The process is manual.",
    ],
  },
  {
    image: "/images/historia/proceso-5.webp",
    title: ["Templado y control de calidad", "Tempering and quality control"],
    text: [
      "Las piezas pasan por otro horno que les da resistencia y después por un control de calidad riguroso.",
      "Pieces go through a second furnace that gives them strength, then a strict quality check.",
    ],
  },
];

const commitments: { image: string; title: Pair; text: Pair }[] = [
  {
    image: "/images/historia/reciclado.webp",
    title: ["Cuidamos el medio ambiente", "We look after the environment"],
    text: [
      "Nuestra materia prima es vidrio blanco recuperado, seleccionado y lavado con cuidado. Los hornos funcionan solo con gas natural producido en Bolivia y usamos el mínimo de agua en cada proceso.",
      "Our raw material is recovered white glass, carefully sorted and washed. Our furnaces run only on natural gas produced in Bolivia, and we use as little water as possible in every process.",
    ],
  },
  {
    image: "/images/historia/artesanos.webp",
    title: ["Trabajo y familias", "Work and families"],
    text: [
      "Damos empleo directo a más de 80 personas y trabajamos con unas 500 familias de bajos ingresos de la región: recolectores de vidrio y papel, revendedores y otros. Capacitamos a nuestros artesanos, cuidamos la seguridad industrial y todos tienen seguro contra accidentes. También gestionamos un seguro de salud completo para ellos y sus familias.",
      "We directly employ more than 80 people and work with about 500 low-income families in the region: glass and paper collectors, resellers and others. We train our artisans, look after industrial safety, and everyone has accident insurance. We also work to get full health coverage for them and their families.",
    ],
  },
];

export function StorySection() {
  const { lang, t } = useLang();
  const L = lang === "en" ? 1 : 0;

  return (
    <section id="historia" className="scroll-mt-4 bg-background px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <h2 className="display max-w-4xl text-5xl leading-none md:text-6xl">{t("Hecho a mano en Cochabamba, con vidrio 100% reciclado", "Handmade in Cochabamba, from 100% recycled glass")}</h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            {t(
              "CRISIL es una empresa social que opera en Cochabamba, Bolivia. Hacemos cristalería de mesa con vidrio reciclado. Nos fundamos en 1991 y empezamos a exportar en 2001.",
              "CRISIL is a social enterprise based in Cochabamba, Bolivia. We make tableware from recycled glass. We were founded in 1991 and started exporting in 2001.",
            )}
          </p>
        </Reveal>

        <Reveal className="relative mt-10 overflow-hidden rounded-3xl" delay={100}>
          <video src="/videos/fabrica.mp4" poster="/videos/fabrica.webp" autoPlay muted loop playsInline preload="metadata" aria-label={t("Artesanos trabajando en la fábrica de CRISIL", "Artisans at work in the CRISIL factory")} className="aspect-[16/9] w-full object-cover object-center md:aspect-[21/9]" />
        </Reveal>

        <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-border md:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal key={f.value} delay={i * 120} className="bg-card p-6 md:p-8">
              <p className="display text-5xl tabular-nums text-primary [font-variant-numeric:lining-nums_tabular-nums] md:text-6xl">
                {f.to ? <CountUp to={f.to} suffix={f.suffix} /> : f.value}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{f.label[L]}</p>
            </Reveal>
          ))}
        </div>

        {/* Cómo se hace: cuatro pasos en orden */}
        <Reveal className="mt-20 md:mt-28">
          <h3 className="display text-4xl leading-none md:text-5xl">{t("Cómo se hace cada pieza", "How every piece is made")}</h3>
        </Reveal>
        <div className="-mx-5 mt-8 flex scroll-pl-5 snap-x gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:px-0">
          {process.map((s, i) => (
            <Reveal key={s.image} delay={i * 120} className="w-[68vw] shrink-0 snap-start sm:w-[44vw] md:w-auto">
              <article>
                <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
                  <img src={s.image} alt={s.title[L]} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <p className="mt-4 text-sm font-semibold text-[#4f9d8b]">{t("Paso", "Step")} {i + 1}</p>
                <h4 className="display mt-1 text-2xl leading-tight">{s.title[L]}</h4>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{s.text[L]}</p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Compromisos */}
        <div className="mt-20 grid gap-12 md:mt-28 md:grid-cols-2 md:gap-14">
          {commitments.map((c, i) => (
            <Reveal key={c.image} delay={i * 150}>
              <article>
                <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-muted">
                  <img src={c.image} alt={c.title[L]} loading="lazy" className="h-full w-full object-cover object-[50%_35%]" />
                </div>
                <h3 className="display mt-6 text-3xl leading-tight md:text-4xl">{c.title[L]}</h3>
                <p className="mt-3 max-w-xl leading-7 text-muted-foreground">{c.text[L]}</p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Misión y visión */}
        <div className="mt-20 grid gap-10 border-t border-border pt-12 md:mt-28 md:grid-cols-2 md:gap-14">
          <Reveal>
            <h3 className="display text-3xl md:text-4xl">{t("Misión", "Mission")}</h3>
            <p className="mt-4 max-w-xl leading-7 text-muted-foreground">
              {t(
                "Fabricar cristalería de mesa de forma artesanal y ecológica para el mercado nacional e internacional, con materia prima reciclada y con mano de obra calificada que formamos nosotros. Garantizamos su estabilidad laboral, sin distinción de género ni clase social, y entregamos productos de excelente calidad.",
                "To craft tableware by hand and with care for the planet, for national and international markets, using recycled raw material and a skilled workforce we train ourselves. We guarantee their job stability, regardless of gender or social class, and deliver excellent quality products.",
              )}
            </p>
          </Reveal>
          <Reveal delay={150}>
            <h3 className="display text-3xl md:text-4xl">{t("Visión", "Vision")}</h3>
            <p className="mt-4 max-w-xl leading-7 text-muted-foreground">
              {t(
                "Ser líderes en el mercado nacional popular con cristalería de mesa de buena calidad, y participar en el mercado internacional con cristalería de clase reconocida.",
                "To lead the national mass market with good-quality tableware, and to take part in the international market with tableware of recognized class.",
              )}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
