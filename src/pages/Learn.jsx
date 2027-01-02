import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, ArrowUpRight, Play } from "lucide-react";
import platziLogo from "../assets/marcas/platzi.svg";
import Seo from "../components/Seo";
import { useLanguage } from "../components/LanguageProvider";
import { formatDate } from "../data/biblioteca";
import { articles, firstVideo, inspiration, steps } from "../data/aprende";
import "./Learn.css";

const copy = {
  es: {
    seo: "Aprende a programar y a crear con inteligencia artificial en español: una ruta con los cursos y videos de Carli Code.",
    name: "Aprende", title: <>Aprende tech <em>desde cero.</em></>,
    text: "Una ruta con mis cursos y videos, en el orden en que te recomiendo verlos. Si ya programas, salta al paso que necesites.",
    cta: "Ver la ruta", first: "¿Tienes 6 minutos? Empieza con este video",
    step: "Paso", free: "Gratis en YouTube", platzi: "Curso en Platzi",
    articles: "¿Ya programas? Lee mis artículos", articlesText: "Comparaciones y experimentos con IA y AWS, publicados en AWS Builder Center.",
    inspiration: "Para darte ánimo", inspirationText: "Charlas sobre cómo llegué hasta aquí y cómo puedes empezar tú.",
    endTitle: "¿Quieres un taller para tu comunidad?", endText: "Mira los que ya di o cuéntame qué necesita tu grupo.", workshops: "Ver talleres", contact: "Escríbeme",
  },
  en: {
    seo: "Learn to code and build with artificial intelligence in Spanish: a path with Carli Code’s courses and videos.",
    name: "Learn", title: <>Learn tech <em>from scratch.</em></>,
    text: "A path through my courses and videos, in the order I recommend. The courses and videos are in Spanish. If you already code, jump to the step you need.",
    cta: "See the path", first: "Got 6 minutes? Start with this video",
    step: "Step", free: "Free on YouTube", platzi: "Course on Platzi",
    articles: "Already coding? Read my articles", articlesText: "Comparisons and experiments with AI and AWS, published on AWS Builder Center.",
    inspiration: "For encouragement", inspirationText: "Talks about how I got here and how you can start too.",
    endTitle: "Want a workshop for your community?", endText: "See the ones I’ve given or tell me what your group needs.", workshops: "See workshops", contact: "Get in touch",
  },
};

const external = { target: "_blank", rel: "noreferrer" };

export default function Learn() {
  const { language } = useLanguage();
  const t = copy[language];
  return <main className="learn">
    <Seo title={`${t.name} — Carli Code`} description={t.seo} />

    <header className="learn-hero">
      <div>
        <h1>{t.title}</h1>
        <p>{t.text}</p>
        <a className="button button-primary" href="#ruta">{t.cta} <ArrowDown size={18} /></a>
      </div>
      <a className="learn-first" href={firstVideo.href} {...external}>
        <p>{t.first}</p>
        <span className="learn-thumb"><img src={firstVideo.image} alt="" width="1280" height="720" /><i><Play size={26} fill="currentColor" /></i></span>
        <strong>{firstVideo.title[language]}</strong>
      </a>
    </header>

    <ol className="learn-path" id="ruta">{steps.map((step, index) => <li key={step.id} id={step.id}>
      <div className="learn-step">
        <span>{t.step} {index + 1}</span>
        <h2>{step.title[language]}</h2>
        <p>{step.text[language]}</p>
      </div>
      <ul>{step.items.map((item) => <li key={item.href}><a className="learn-item" href={item.href} {...external}>
        {item.image
          ? <span className="learn-thumb"><img src={item.image} alt="" loading="lazy" width="320" height="180" /></span>
          : <span className="learn-thumb learn-platzi"><img src={platziLogo} alt="" /></span>}
        <div>
          <h3>{item.title[language]}</h3>
          <p>{item.text[language]}</p>
          <small>{[item.source === "Platzi" ? t.platzi : t.free, item.level?.[language], item.time.replaceAll(" ", "\u00a0")].filter(Boolean).join(" · ")}</small>
        </div>
        <ArrowUpRight size={20} aria-hidden="true" />
      </a></li>)}</ul>
    </li>)}</ol>

    <section className="learn-articles">
      <div className="learn-step"><h2>{t.articles}</h2><p>{t.articlesText}</p></div>
      <ul>{articles.map((item) => <li key={item.href}><a href={item.href} {...external}>
        <div>
          <h3 lang={item.lang}>{item.title}</h3>
          <p>{item.text[language]}</p>
          <small>{item.inLanguage[language]} · {formatDate(item.date, language)}</small>
        </div>
        <ArrowUpRight size={20} aria-hidden="true" />
      </a></li>)}</ul>
    </section>

    <section className="learn-more">
      <h2>{t.inspiration}</h2>
      <p>{t.inspirationText}</p>
      <ul>{inspiration.map((item) => <li key={item.href}><a href={item.href} {...external}>
        <span className="learn-thumb"><img src={item.image} alt="" loading="lazy" width="320" height="180" /></span>
        <h3>{item.title[language]}</h3>
        <small>{item.from} · {item.time.replaceAll(" ", "\u00a0")}</small>
      </a></li>)}</ul>
    </section>

    <section className="learn-end">
      <div><h2>{t.endTitle}</h2><p>{t.endText}</p></div>
      <div className="learn-end-actions">
        <Link className="button button-primary" to="/contacto">{t.contact} <ArrowRight size={18} /></Link>
        <Link className="text-link" to="/biblioteca?estante=talleres">{t.workshops} <ArrowRight size={16} /></Link>
      </div>
    </section>
  </main>;
}
