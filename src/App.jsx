import { useEffect } from "react";
import { ArrowRight, ArrowUpRight, GraduationCap, Megaphone, Play } from "lucide-react";
import portrait from "./assets/home/carli-neon.webp";
import BrandStrip from "./components/BrandStrip";
import Reveal from "./components/Reveal";
import Seo from "./components/Seo";
import { useLanguage } from "./components/LanguageProvider";
import { metrics } from "./data/profile";
import "./App.css";
import "./Home.css";

// El inicio sigue un solo recorrido: quién soy → elige tu camino → por dónde empezar → números y marcas → contacto.
const thumbnail = (id) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
const youtube = (id) => `https://www.youtube.com/watch?v=${id}`;

const copy = {
  es: {
    title: "Carli Code — Tech en español",
    seo: "Carli Code: contenido de tecnología en español. Inteligencia artificial, AWS, Python y automatización explicados en lenguaje natural.",
    eyebrow: "HOLA, SOY CARLI",
    headline: <>Tech en español, <em>más fácil de lo que crees.</em></>,
    lede: "Programo y enseño inteligencia artificial, AWS y Python en lenguaje natural.",
    pathsLabel: "Elige tu camino",
    learn: { title: "Quiero aprender", text: "Videos, cursos y charlas para empezar hoy." },
    work: { title: "Soy marca o evento", text: "Resultados, formatos y precios para trabajar conmigo." },
    startLabel: "APRENDE",
    startTitle: <>Empieza <em>por aquí.</em></>,
    pieces: [
      { kind: "Video", title: "Crea tu primer agente de IA en 2 líneas de código", text: "Con Python y AWS Strands Agents.", cta: "Ver video" },
      { kind: "Cursos", title: "Mis cursos en Platzi", text: "Para aprender paso a paso y a tu ritmo.", cta: "Ver cursos" },
      { kind: "Charla TEDx", title: "Rompiendo el molde con IA", text: "Una charla sobre inteligencia artificial.", cta: "Ver charla" },
    ],
    topics: ["Python", "Agentes de IA", "Chatbots", "Ciencia de datos", "Anaconda y Jupyter"],
    more: "Ver toda mi biblioteca",
    proofLabel: "Comunidad y marcas",
    brands: "Marcas que confiaron en mí",
    contactTitle: <>¿Hacemos algo <em>juntos?</em></>,
    contactText: "Cuéntame tu idea: una campaña, una charla o un taller.",
    contact: "Escríbeme",
  },
  en: {
    title: "Carli Code — Tech in Spanish",
    seo: "Carli Code: tech content in Spanish. Artificial intelligence, AWS, Python and automation explained in plain language.",
    eyebrow: "HI, I’M CARLI",
    headline: <>Tech in Spanish, <em>easier than you think.</em></>,
    lede: "I code and teach artificial intelligence, AWS and Python in plain language.",
    pathsLabel: "Choose your path",
    learn: { title: "I want to learn", text: "Videos, courses and talks to start today." },
    work: { title: "I’m a brand or event", text: "Results, formats and rates to work with me." },
    startLabel: "LEARN",
    startTitle: <>Start <em>here.</em></>,
    pieces: [
      { kind: "Video", title: "Build your first AI agent in 2 lines of code", text: "With Python and AWS Strands Agents. In Spanish.", cta: "Watch video" },
      { kind: "Courses", title: "My courses on Platzi", text: "Learn step by step, at your own pace. In Spanish.", cta: "See courses" },
      { kind: "TEDx talk", title: "Breaking the mold with AI", text: "A talk about artificial intelligence. In Spanish.", cta: "Watch talk" },
    ],
    topics: ["Python", "AI agents", "Chatbots", "Data science", "Anaconda and Jupyter"],
    more: "See my whole library",
    proofLabel: "Community and brands",
    brands: "Brands that trusted me",
    contactTitle: <>Shall we make something <em>together?</em></>,
    contactText: "Tell me your idea: a campaign, a talk or a workshop.",
    contact: "Get in touch",
  },
};

const pieceLinks = [
  { href: youtube("msMoNLbroF4"), image: thumbnail("msMoNLbroF4") },
  { href: "https://platzi.com/profes/carlicode/" },
  { href: youtube("9Q-G55HgvHE"), image: thumbnail("9Q-G55HgvHE") },
];

// Solo las tres cifras más fuertes; el resto vive en el media kit.
const headlineMetrics = metrics.items.slice(0, 3);

export default function App() {
  const { language } = useLanguage();
  const t = copy[language];

  // Al llegar desde otra página a /#aprende, la sección aún no existe cuando el navegador busca el ancla.
  useEffect(() => {
    if (window.location.hash === "#aprende") document.getElementById("aprende")?.scrollIntoView({ behavior: "instant" });
  }, []);

  return <main className="home">
    <Seo title={t.title} description={t.seo} />

    <section className="home-hero">
      <div className="home-hero-copy">
        <p className="eyebrow"><span /> {t.eyebrow}</p>
        <h1>{t.headline}</h1>
        <p className="home-lede">{t.lede}</p>
      </div>
      <figure className="home-portrait"><img src={portrait} alt="Carli Code" width="1000" height="1000" fetchPriority="high" /></figure>
      <nav className="home-paths" aria-label={t.pathsLabel}>
        <a className="home-path home-path-learn" href="#aprende"><GraduationCap size={30} /><span><strong>{t.learn.title}</strong><small>{t.learn.text}</small></span><ArrowRight size={22} /></a>
        <a className="home-path" href="/media-kit"><Megaphone size={30} /><span><strong>{t.work.title}</strong><small>{t.work.text}</small></span><ArrowRight size={22} /></a>
      </nav>
    </section>

    <section className="home-start" id="aprende">
      <Reveal><p className="eyebrow"><span /> {t.startLabel}</p><h2>{t.startTitle}</h2></Reveal>
      <div className="home-pieces">{t.pieces.map((piece, index) => {
        const { href, image } = pieceLinks[index];
        return <Reveal delay={index * 90} key={href}><a className="home-piece" href={href} target="_blank" rel="noreferrer">
          {image
            ? <img src={image} alt="" loading="lazy" width="1280" height="720" />
            : <ul className="home-piece-topics">{t.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>}
          <div><p className="home-piece-kind">{piece.kind}</p><h3>{piece.title}</h3><p>{piece.text}</p><span className="home-piece-cta">{image ? <Play size={15} fill="currentColor" /> : <ArrowUpRight size={17} />} {piece.cta}</span></div>
        </a></Reveal>;
      })}</div>
      <a className="text-link" href="/biblioteca">{t.more} <ArrowRight size={17} /></a>
    </section>

    <section className="home-proof" aria-label={t.proofLabel}>
      <dl>{headlineMetrics.map(({ platform, value, label }) => <div key={`${platform}-${value}`}><dt>{label[language]} · {platform}</dt><dd>{value}</dd></div>)}</dl>
      <BrandStrip label={t.brands} />
    </section>

    <section className="home-contact">
      <h2>{t.contactTitle}</h2>
      <p>{t.contactText}</p>
      <a className="button button-primary" href="/contacto">{t.contact} <ArrowRight size={18} /></a>
    </section>
  </main>;
}
