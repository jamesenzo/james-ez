import React, { FormEvent, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bath,
  Check,
  Home,
  LampDesk,
  Mail,
  MapPin,
  Menu,
  Ruler,
  Sparkles,
  Hammer,
  Award,
  Phone,
  X,
  ExternalLink,
} from "lucide-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";
import { Logo } from "./Logo";

const BRAND = "Pinnacle Build Systems";
const EMAIL = "hello@pinnaclebuild.com";

const heroVideo =
  "https://videos.pexels.com/video-files/19227875/19227875-hd_1920_1080_30fps.mp4";
const heroPoster =
  "https://images.pexels.com/photos/15867752/pexels-photo-15867752.png?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920";

const projectImages = [
  "https://images.pexels.com/photos/5853834/pexels-photo-5853834.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  "https://images.pexels.com/photos/8092177/pexels-photo-8092177.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  "https://images.pexels.com/photos/8089166/pexels-photo-8089166.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  "https://images.pexels.com/photos/18470967/pexels-photo-18470967.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  "https://images.pexels.com/photos/34016409/pexels-photo-34016409.png?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  "https://images.pexels.com/photos/15867752/pexels-photo-15867752.png?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
];

const portfolioItems = [
  { title: "The Harlow Residence", category: "Residential · Whole Home", year: "2025", image: projectImages[0] },
  { title: "Cedar Ridge Kitchen", category: "Kitchen · Millwork", year: "2025", image: projectImages[1] },
  { title: "Mercer Bath Suite", category: "Bath · Marble", year: "2024", image: projectImages[2] },
  { title: "Lakeside Lounge", category: "Living Room · Warm Modern", year: "2024", image: projectImages[3] },
  { title: "Atelier Reading Room", category: "Library · Bespoke", year: "2024", image: projectImages[4] },
  { title: "Hearth House", category: "Residential · Renovation", year: "2023", image: projectImages[5] },
  { title: "Oakwood Dining Hall", category: "Dining · Custom", year: "2023", image: projectImages[6] },
  { title: "Stonehaven Bedroom", category: "Bedroom · Master", year: "2023", image: projectImages[7] },
  { title: "Whitehall Office", category: "Office · Executive", year: "2022", image: projectImages[8] },
];

const services = [
  {
    icon: Home,
    title: "Whole-home remodeling",
    text: "Structural updates, layout planning, finishes, and final styling managed as one calm process.",
  },
  {
    icon: Bath,
    title: "Kitchen and bath transformations",
    text: "Precise material palettes, smart storage, durable surfaces, and spaces that feel effortless every day.",
  },
  {
    icon: LampDesk,
    title: "Interior design direction",
    text: "Furniture, lighting, textiles, color stories, and art placement for a complete lived-in finish.",
  },
  {
    icon: Hammer,
    title: "Custom millwork & cabinetry",
    text: "Architect-grade built-ins, paneling, and bespoke cabinetry crafted to exact specification.",
  },
];

const questions = [
  "Which room or area needs the most attention?",
  "Are you hoping for cosmetic updates, a full remodel, or both?",
  "What feeling should the finished space create?",
  "Do you already have a budget range and timeline in mind?",
];

const stats = [
  { num: "120+", label: "Homes delivered" },
  { num: "18", label: "Years of craft" },
  { num: "42", label: "Design awards" },
  { num: "98%", label: "Referral rate" },
];

type Page = "home" | "about" | "services" | "portfolio" | "contact";

const pageList: { id: Page; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
];

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState<Page>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const go = (p: Page) => {
    setPage(p);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#f4efe4] font-sans text-[#17140f] selection:bg-[#17140f] selection:text-[#f4efe4]">
      <CursorGlow />
      <Navigation page={page} setPage={go} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {page === "home" && <HomePage go={go} />}
          {page === "about" && <AboutPage />}
          {page === "services" && <ServicesPage />}
          {page === "portfolio" && <PortfolioPage />}
          {page === "contact" && <ContactPage />}
        </motion.div>
      </AnimatePresence>

      <Footer go={go} />
    </div>
  );
}

/* ===================== LOADING SCREEN ===================== */
function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);

  React.useEffect(() => {
    const start = Date.now();
    const duration = 2700;

    const raf = () => {
      const progress = Math.min((Date.now() - start) / duration, 1);
      const current = Math.floor(progress * 100);
      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(raf);
      } else {
        setTimeout(onComplete, 400);
      }
    };

    const id = requestAnimationFrame(raf);
    return () => cancelAnimationFrame(id);
  }, [onComplete]);

  const words = ["Design", "Craft", "Build", "Deliver"];
  const [wordIndex, setWordIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 900);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col bg-[#17140f] text-[#f4efe4]">
      {/* Top label */}
      <div className="px-6 pt-8">
        <div className="text-xs uppercase tracking-[0.3em] text-[#b7ac9c]">Pinnacle Build Systems</div>
      </div>

      {/* Center logo + cycling words */}
      <div className="flex flex-1 flex-col items-center justify-center gap-8">
        <div className="scale-125 opacity-90">
          <Logo size={110} showText white />
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={wordIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="font-serif text-6xl italic tracking-[-0.04em] text-white/90 md:text-7xl lg:text-8xl"
          >
            {words[wordIndex]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom-right counter */}
      <div className="absolute bottom-12 right-6 text-right md:bottom-16 md:right-10">
        <div className="font-serif text-[72px] leading-none text-white tabular-nums md:text-[110px] lg:text-[130px]">
          {String(count).padStart(3, "0")}
        </div>
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#3a3328]">
        <div
          className="h-full bg-white transition-all duration-75 ease-out"
          style={{ width: `${count}%`, boxShadow: "0 0 12px rgba(255,255,255,0.4)" }}
        />
      </div>
    </div>
  );
}

/* ===================== CURSOR ===================== */
function CursorGlow() {
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 200, damping: 30 });
  const sy = useSpring(y, { stiffness: 200, damping: 30 });

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[5] hidden h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.12),transparent_60%)] md:block"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[5] hidden md:block"
        onMouseMove={(e) => {
          x.set(e.clientX - 260);
          y.set(e.clientY - 260);
        }}
      />
    </>
  );
}

/* ===================== NAVIGATION ===================== */
function Navigation({
  page,
  setPage,
  mobileOpen,
  setMobileOpen,
}: {
  page: Page;
  setPage: (p: Page) => void;
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
}) {
  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-4 py-4 sm:px-8 lg:px-10"
    >
      <button
        onClick={() => setPage("home")}
        className="group flex items-center gap-3 rounded-full bg-[#17140f]/85 py-2 pl-3 pr-5 text-[#f4efe4] backdrop-blur-md transition hover:bg-[#17140f]"
      >
        <span className="grid h-10 w-10 place-items-center">
          <Logo size={34} showText={false} white />
        </span>
        <span className="hidden text-xs font-semibold uppercase tracking-[0.22em] sm:block">Pinnacle Build</span>
      </button>

      <div className="hidden items-center gap-1 rounded-full border border-[#17140f]/10 bg-[#f4efe4]/85 p-2 text-sm font-semibold text-[#17140f] shadow-xl shadow-[#17140f]/5 backdrop-blur-md md:flex">
        {pageList.map((p) => (
          <button
            key={p.id}
            onClick={() => setPage(p.id)}
            className={`rounded-full px-4 py-2 transition ${
              page === p.id
                ? "bg-[#17140f] text-[#f4efe4]"
                : "hover:bg-[#17140f]/10"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <button
        onClick={() => setPage("contact")}
        className="hidden items-center gap-2 rounded-full bg-[#17140f] px-5 py-3 text-sm font-semibold text-[#f4efe4] transition hover:scale-[1.03] hover:bg-black md:inline-flex"
      >
        Start project
        <ArrowUpRight className="h-4 w-4" />
      </button>

      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="grid h-11 w-11 place-items-center rounded-full bg-[#17140f] text-[#f4efe4] md:hidden"
        aria-label="Menu"
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="absolute left-4 right-4 top-20 flex flex-col gap-1 rounded-3xl border border-[#17140f]/10 bg-[#f4efe4] p-3 text-sm font-semibold text-[#17140f] shadow-xl md:hidden"
          >
            {pageList.map((p) => (
              <button
                key={p.id}
                onClick={() => setPage(p.id)}
                className={`rounded-full px-4 py-3 text-left transition ${
                  page === p.id ? "bg-[#17140f] text-[#f4efe4]" : "hover:bg-[#17140f]/10"
                }`}
              >
                {p.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

/* ===================== HOME ===================== */
function HomePage({ go }: { go: (p: Page) => void }) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <>
      {/* HERO */}
      <section ref={heroRef} className="relative flex min-h-screen items-end overflow-hidden bg-[#17140f] px-5 pb-10 pt-28 text-white sm:px-8 lg:px-12">
        <motion.div style={{ scale: videoScale }} className="absolute inset-0">
          <video className="h-full w-full object-cover" src={heroVideo} poster={heroPoster} autoPlay muted loop playsInline />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/75" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#17140f] to-transparent" aria-hidden />

        <motion.div style={{ y: contentY, opacity: contentOpacity }} className="relative z-10 grid w-full items-end gap-10 lg:grid-cols-[1fr_420px]">
          <div className="max-w-5xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="mb-5 text-xs font-semibold uppercase tracking-[0.34em] text-[#e8c469]"
            >
              — Est. 2007 · Remodeling & Interiors
            </motion.p>
            <h1 className="font-serif text-[clamp(3.5rem,12vw,10.5rem)] font-medium italic leading-[0.8] tracking-[-0.06em]">
              <motion.span initial={{ opacity: 0, y: 40, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0)" }} transition={{ delay: 0.3, duration: 1 }} className="block">
                Built to the
              </motion.span>
              <motion.span initial={{ opacity: 0, y: 40, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0)" }} transition={{ delay: 0.45, duration: 1 }} className="block not-italic">
                <span className="gold-gradient-text italic">pinnacle</span> standard.
              </motion.span>
            </h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.9 }}
            className="max-w-md space-y-6 justify-self-start lg:justify-self-end"
          >
            <p className="text-base leading-7 text-white/82">
              {BRAND} delivers architect-grade remodeling and interior design — warm beige palettes, bespoke millwork, and construction held to a higher standard.
            </p>
            <div className="flex flex-wrap gap-3">
              <button onClick={() => go("portfolio")} className="group inline-flex items-center gap-2 rounded-full bg-[#f4efe4] px-6 py-3 text-sm font-semibold text-[#17140f] transition hover:scale-[1.03] hover:bg-white">
                View portfolio
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </button>
              <button onClick={() => go("contact")} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#e8c469] hover:bg-white/10">
                Book consult
              </button>
            </div>
          </motion.div>
        </motion.div>

        {/* scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/60"
        >
          <span>Scroll</span>
          <span className="h-10 w-px bg-gradient-to-b from-white/60 to-transparent" />
        </motion.div>
      </section>

      {/* MARQUEE */}
      <div className="relative overflow-hidden border-y border-[#17140f]/10 bg-[#17140f] py-6 text-[#f4efe4]">
        <div className="flex w-max animate-marquee gap-16 pr-16 whitespace-nowrap">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="flex items-center gap-16 font-serif text-5xl italic">
              Pinnacle Build Systems
              <Sparkles className="h-5 w-5 text-[#e8c469]" />
            </span>
          ))}
        </div>
      </div>

      {/* STATS */}
      <section className="px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.7 }}
              className="group rounded-3xl border border-[#17140f]/10 bg-[#fffaf0] p-8 transition-all hover:-translate-y-1 hover:scale-[1.02] hover:shadow-2xl hover:shadow-[#17140f]/5 hover:border-[#e8c469]/40"
            >
              <p className="font-serif text-6xl italic leading-none tracking-[-0.05em] text-[#17140f]">{s.num}</p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#7a6f5e]">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="bg-[#17140f] px-5 py-24 text-[#f4efe4] sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#e8c469]">Craft</p>
              <h2 className="max-w-2xl font-serif text-5xl italic leading-[0.95] tracking-[-0.05em] sm:text-7xl">
                Four disciplines, one uncompromising studio.
              </h2>
            </div>
            <button onClick={() => go("services")} className="group inline-flex items-center gap-2 self-start rounded-full border border-white/20 px-6 py-3 text-sm font-semibold transition hover:border-[#e8c469]">
              All services
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </button>
          </motion.div>

          <div className="grid gap-5 lg:grid-cols-4">
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.8 }}
                  whileHover={{ y: -12, scale: 1.015 }}
                  className="group relative overflow-hidden rounded-3xl border border-[#3a3328] p-8 transition-all hover:border-[#e8c469] hover:shadow-2xl hover:shadow-[#e8c469]/10"
                >
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#e8c469]/0 blur-2xl transition duration-500 group-hover:bg-[#e8c469]/25" />
                  <div className="mb-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e8c469]/10 transition-all group-hover:scale-110 group-hover:bg-[#e8c469]/20">
                    <Icon className="h-7 w-7 text-[#e8c469] transition-all group-hover:scale-110 group-hover:-rotate-6" />
                  </div>
                  <h3 className="text-xl font-semibold tracking-[-0.03em] transition group-hover:text-[#e8c469]">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#b7ac9c] transition group-hover:text-white">{service.text}</p>
                  <div className="mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#e8c469] opacity-0 transition-all group-hover:opacity-100">
                    LEARN MORE <ArrowRight className="h-3 w-3" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-24 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="mx-auto grid max-w-7xl items-center gap-10 rounded-[2.5rem] bg-[#17140f] p-10 text-[#f4efe4] md:p-16 lg:grid-cols-[1.3fr_1fr]"
        >
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#e8c469]">Let's build</p>
            <h2 className="font-serif text-4xl italic leading-[0.95] tracking-[-0.05em] sm:text-6xl">
              A home this considered begins with a single conversation.
            </h2>
          </div>
          <div className="flex flex-col gap-3 lg:items-end">
            <button onClick={() => go("contact")} className="group inline-flex items-center gap-2 rounded-full bg-[#e8c469] px-7 py-4 text-sm font-semibold text-[#17140f] transition hover:scale-[1.03] hover:bg-[#f3dfa6]">
              Start a project
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <a href={`mailto:${EMAIL}`} className="text-sm text-white/70 hover:text-white">{EMAIL}</a>
          </div>
        </motion.div>
      </section>
    </>
  );
}

/* ===================== ABOUT ===================== */
function AboutPage() {
  return (
    <main className="pt-32 pb-24">
      <section className="px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#7a6f5e]"
          >
            The studio
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.1 }}
            className="font-serif text-5xl italic leading-[0.95] tracking-[-0.05em] sm:text-7xl lg:text-8xl"
          >
            Founded by craftsmen,<br />
            <span className="not-italic">refined by designers.</span>
          </motion.h1>

          <div className="mt-16 grid gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}
              className="relative overflow-hidden rounded-[2rem]"
            >
              <img src={projectImages[4]} alt="Studio interior" className="h-[520px] w-full object-cover" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-2xl bg-[#f4efe4]/90 p-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#17140f] backdrop-blur">
                <span>Chicago · Studio</span>
                <span>Est. 2007</span>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.1 }}
              className="flex flex-col justify-center"
            >
              <p className="text-lg leading-8 text-[#3a3328]">
                Pinnacle Build Systems began as a small millwork shop focused on one thing — joinery that lasts a lifetime. Nearly two decades later, that discipline has grown into a full studio offering architecture-grade remodeling, interior design, and bespoke cabinetry under one roof.
              </p>
              <p className="mt-6 leading-7 text-[#5f564a]">
                We don't chase trends. We build homes that hold together, in structure and in spirit, for the people who actually live in them.
              </p>
              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                {[
                  { icon: Award, title: "Award winning", text: "42 regional and national design awards since 2015." },
                  { icon: Ruler, title: "Measured approach", text: "Every project begins with precise site documentation." },
                ].map(({ icon: Icon, title, text }) => (
                  <div key={title} className="flex gap-4">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#17140f] text-[#e8c469]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{title}</h3>
                      <p className="mt-1 text-sm leading-6 text-[#5f564a]">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="mt-24 bg-[#e7dcc8] px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <motion.h2
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="mb-14 font-serif text-5xl italic leading-none tracking-[-0.05em] sm:text-6xl"
          >
            What we hold to.
          </motion.h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { n: "01", t: "Honest materials", d: "Stone, oak, plaster, linen — we let materials look like themselves." },
              { n: "02", t: "Longevity first", d: "We specify for the next thirty years, not the next trend cycle." },
              { n: "03", t: "Calm process", d: "Clear estimates, honest timelines, and a single point of contact." },
            ].map((v, i) => (
              <motion.div
                key={v.n}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.8 }}
                className="group rounded-3xl bg-[#f4efe4] p-8 transition hover:-translate-y-1"
              >
                <p className="font-serif text-4xl italic text-[#c99a3d]">{v.n}</p>
                <h3 className="mt-6 text-xl font-semibold tracking-[-0.03em]">{v.t}</h3>
                <p className="mt-3 text-sm leading-7 text-[#5f564a]">{v.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

/* ===================== SERVICES ===================== */
function ServicesPage() {
  return (
    <main className="pt-32 pb-24">
      <section className="px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#7a6f5e]">
            Services
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}
            className="max-w-4xl font-serif text-5xl italic leading-[0.95] tracking-[-0.05em] sm:text-7xl"
          >
            A full studio, from <span className="not-italic">first drawing</span> to final lamp.
          </motion.h1>
        </div>
      </section>

      <section className="mt-20 bg-[#17140f] px-5 py-24 text-[#f4efe4] sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className="group relative overflow-hidden rounded-3xl border border-[#3a3328] p-10 transition hover:border-[#e8c469]/60"
              >
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#e8c469]/0 blur-3xl transition duration-500 group-hover:bg-[#e8c469]/20" />
                <div className="flex items-start justify-between">
                  <Icon className="h-8 w-8 text-[#e8c469]" />
                  <span className="font-serif text-xl italic text-[#b7ac9c]">0{i + 1}</span>
                </div>
                <h3 className="mt-10 text-3xl font-semibold tracking-[-0.04em]">{s.title}</h3>
                <p className="mt-4 max-w-md text-sm leading-7 text-[#b7ac9c]">{s.text}</p>
                <div className="mt-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#e8c469]">
                  <span>Enquire</span>
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </main>
  );
}

/* ===================== PORTFOLIO ===================== */
function PortfolioPage() {
  const [filter, setFilter] = useState<string>("All");
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(portfolioItems.map((p) => p.category.split(" · ")[0])))],
    []
  );
  const filtered = filter === "All" ? portfolioItems : portfolioItems.filter((p) => p.category.startsWith(filter));

  return (
    <main className="pt-32 pb-24">
      <section className="px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#7a6f5e]">
            Portfolio
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}
            className="font-serif text-5xl italic leading-[0.95] tracking-[-0.05em] sm:text-7xl lg:text-8xl"
          >
            Selected <span className="not-italic">work.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="mt-10 flex flex-wrap gap-2"
          >
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`rounded-full border px-5 py-2 text-sm font-semibold transition ${
                  filter === c
                    ? "border-[#17140f] bg-[#17140f] text-[#f4efe4]"
                    : "border-[#17140f]/15 text-[#17140f] hover:border-[#17140f]/40"
                }`}
              >
                {c}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="mt-14 px-5 sm:px-8 lg:px-12">
        <motion.div layout className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.a
                layout
                key={project.title}
                href="#"
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ delay: (i % 4) * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -12, scale: 1.01 }}
                className={`group relative block overflow-hidden rounded-[2rem] bg-[#17140f] ${i % 3 === 0 ? "md:col-span-2" : ""}`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className={`w-full object-cover transition-all duration-[900ms] group-hover:scale-125 group-hover:brightness-110 ${i % 3 === 0 ? "h-[520px]" : "h-[440px]"}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#17140f] via-[#17140f]/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute inset-0 bg-gradient-to-br from-[#e8c469]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="absolute left-0 right-0 top-0 flex items-center justify-between p-6 text-white">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] backdrop-blur-md transition-all group-hover:bg-[#e8c469] group-hover:text-[#17140f]">
                    {project.year}
                  </span>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#17140f] opacity-0 transition-all group-hover:opacity-100 group-hover:scale-110 group-hover:rotate-12">
                    <ExternalLink className="h-4 w-4" />
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e8c469] transition-all group-hover:text-white">{project.category}</p>
                  <h3 className="mt-3 font-serif text-4xl italic leading-none tracking-[-0.04em] transition-all group-hover:translate-x-1">{project.title}</h3>
                  <div className="mt-2 flex items-center gap-2 text-xs font-semibold text-white/50 transition-all group-hover:text-[#e8c469]">
                    VIEW PROJECT <ArrowRight className="h-3 w-3" />
                  </div>
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </main>
  );
}

/* ===================== CONTACT ===================== */
function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
  };

  return (
    <main className="pt-32 pb-24">
      <section className="px-5 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#7a6f5e]">Contact</p>
            <h1 className="font-serif text-5xl italic leading-[0.95] tracking-[-0.05em] sm:text-7xl">
              Begin a conversation.
            </h1>
            <p className="mt-6 max-w-md text-base leading-7 text-[#5f564a]">
              Share a few details about your project and we'll reply within two business days with availability, approach, and an estimate.
            </p>

            <div className="mt-10 space-y-5">
              {[
                { icon: Mail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
                { icon: Phone, label: "Phone", value: "+1 (312) 555-0182", href: "tel:+13125550182" },
                { icon: MapPin, label: "Studio", value: "218 N Carpenter St, Chicago IL", href: "#" },
              ].map(({ icon: Icon, label, value, href }) => (
                <a key={label} href={href} className="group flex items-center gap-4 rounded-2xl border border-[#17140f]/10 bg-[#fffaf0] p-4 transition hover:border-[#17140f]">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-[#17140f] text-[#e8c469] transition group-hover:rotate-6">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.25em] text-[#7a6f5e]">{label}</span>
                    <span className="block font-semibold">{value}</span>
                  </span>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.9 }}
            onSubmit={handleSubmit}
            className="rounded-[2rem] border border-[#d3c7b2] bg-[#fffaf0] p-6 shadow-2xl shadow-[#17140f]/5 sm:p-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-semibold">
                Full name
                <input required className="w-full rounded-full border border-[#d3c7b2] bg-[#f4efe4] px-5 py-3 font-normal outline-none transition focus:border-[#17140f]" name="name" placeholder="Jane Doe" />
              </label>
              <label className="space-y-2 text-sm font-semibold">
                Email
                <input required type="email" className="w-full rounded-full border border-[#d3c7b2] bg-[#f4efe4] px-5 py-3 font-normal outline-none transition focus:border-[#17140f]" name="email" placeholder="you@example.com" />
              </label>
              <label className="space-y-2 text-sm font-semibold">
                Phone
                <input className="w-full rounded-full border border-[#d3c7b2] bg-[#f4efe4] px-5 py-3 font-normal outline-none transition focus:border-[#17140f]" name="phone" placeholder="Optional" />
              </label>
              <label className="space-y-2 text-sm font-semibold">
                Project type
                <select className="w-full rounded-full border border-[#d3c7b2] bg-[#f4efe4] px-5 py-3 font-normal outline-none transition focus:border-[#17140f]" name="project" defaultValue="">
                  <option value="" disabled>Select one</option>
                  <option>Whole-home remodel</option>
                  <option>Kitchen remodel</option>
                  <option>Bath remodel</option>
                  <option>Interior design</option>
                  <option>Custom millwork</option>
                </select>
              </label>
            </div>

            <div className="mt-8 space-y-5">
              {questions.map((q, i) => (
                <label key={q} className="block space-y-2 text-sm font-semibold">
                  <span className="flex items-center gap-3">
                    <span className="font-serif text-2xl italic text-[#c99a3d]">0{i + 1}</span>
                    {q}
                  </span>
                  <textarea className="min-h-24 w-full resize-y rounded-3xl border border-[#d3c7b2] bg-[#f4efe4] px-5 py-4 font-normal leading-6 outline-none transition focus:border-[#17140f]" name={`q-${i}`} placeholder="Share details, inspiration, must-haves, concerns." />
                </label>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#17140f] px-8 py-4 text-sm font-semibold text-[#f4efe4] transition hover:scale-[1.02] hover:bg-black active:scale-95" type="submit">
                Send request
                <Mail className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </button>
              {submitted && (
                <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-sm font-semibold text-[#5d6b45]">
                  <Check className="h-4 w-4" /> Message received — we'll be in touch.
                </motion.p>
              )}
            </div>
          </motion.form>
        </div>
      </section>
    </main>
  );
}

/* ===================== FOOTER ===================== */
function Footer({ go }: { go: (p: Page) => void }) {
  return (
    <footer className="bg-[#17140f] px-5 py-14 text-[#f4efe4] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Logo size={70} />
            <p className="mt-6 max-w-md text-sm leading-7 text-[#b7ac9c]">
              {BRAND} — architect-grade remodeling, interior design, and bespoke millwork for homes meant to last.
            </p>
          </div>
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#e8c469]">Navigate</p>
            <ul className="space-y-3 text-sm text-[#d7cdbb]">
              {pageList.map((p) => (
                <li key={p.id}>
                  <button onClick={() => go(p.id)} className="transition hover:text-white">{p.label}</button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#e8c469]">Contact</p>
            <ul className="space-y-3 text-sm text-[#d7cdbb]">
              <li><a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a></li>
              <li><a href="tel:+13125550182" className="hover:text-white">+1 (312) 555-0182</a></li>
              <li className="flex items-center gap-2"><span className="pulse-dot h-2 w-2 rounded-full bg-[#e8c469]" /> Accepting new projects for 2026</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#3a3328] pt-8 text-xs text-[#b7ac9c] sm:flex-row">
          <span>© {new Date().getFullYear()} {BRAND}. All rights reserved.</span>
          <span className="flex items-center gap-2">Crafted in <span className="text-[#e8c469]">Chicago</span></span>
        </div>
      </div>
    </footer>
  );
}
