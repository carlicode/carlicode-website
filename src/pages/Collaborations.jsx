import { useEffect, useState } from "react";
import { ArrowUpRight, Download, Mail, Send, X } from "lucide-react";
import Seo from "../components/Seo";
import BrandStrip from "../components/BrandStrip";
import ImpactCounter from "../components/ImpactCounter";
import { useLanguage } from "../components/LanguageProvider";
import { Build, CountUp, ScrollProgress } from "../components/motion";
import { reducedMotion, useNearScreen } from "../components/motionHooks";
import { cases, mediaKitPdf, packageItems, packages, services, socialChannels } from "../data/mediaKit";
import { brand, contact, impact } from "../data/profile";
import portrait from "../assets/home/carli-neon.webp";
import pyladies from "../assets/home/pyladies-ucb.webp";
import agentics from "../assets/home/agentics-upsa.webp";
import builderLoft from "../assets/home/aws-builder-loft.webp";
import selfie from "../assets/home/selfie-evento.webp";
import "./MediaKit.css";

const credentials = ["AWS Community Builder", "n8n Ambassador", "Women Techmakers Ambassador", "PyLadies Santa Cruz Lead"];
const photos = [pyladies, agentics, builderLoft, selfie];
const maxFollowers = Math.max(...socialChannels.map((c) => c.count));

const copy = {
  es: {
    seo: "Media kit de Carli Code: métricas, casos con marcas y tarifas públicas para colaboraciones de contenido tech en español.",
    kit: "CARLI CODE / MEDIA KIT 2026", hero: <>Tech en español para <em>tu marca.</em></>,
    heroText: "Creo contenido enseñando sobre tecnología y transformo conceptos complejos en lenguaje natural: inteligencia artificial, AWS, Python y automatización.",
    start: "Empecemos una colaboración", pdf: "Descargar PDF", rates: "Ver precios ↓", reached: "personas alcanzadas",
    about: "SOBRE MÍ", aboutTitle: <>Una programadora que <em>enseña.</em></>,
    aboutOne: "Soy Carli, programadora de inteligencia artificial en Bolivia. Empecé a crear contenido porque me gusta enseñar y quería que entrar a la programación fuera más fácil para más personas.",
    aboutTwo: `Creo en español para ${brand.community}: una comunidad curiosa, práctica y con ganas de construir. También soy embajadora y speaker en comunidades como Women Techmakers, AWS y PyLadies.`,
    aboutCta: "Si tu marca tiene algo que explicar, hablemos.",
    socialLabel: "DÓNDE ESTÁ LA COMUNIDAD", socialTitle: <>Una comunidad que <em>crece.</em></>, socialText: "Seguidores en cada red, con datos confirmados.",
    casesLabel: "CASOS CON MARCAS", casesTitle: <>Campañas que <em>ya hicimos.</em></>, casesText: "Seis videos reales que suman más de 279 mil vistas en TikTok. Toca cualquiera para verlo completo.", watch: "Ver en TikTok",
    selected: "Marcas que confiaron en mí",
    pricing: "PRECIOS", pricingTitle: <>Cuánto cuesta <em>trabajar conmigo.</em></>,
    pricingText: "Elige un paquete o pide una sola pieza. Todos los precios están en dólares (USD).",
    packages: "Paquetes", featured: "Recomendado", orderPack: "Pedir paquete", usd: "USD",
    single: "¿Solo necesitas una pieza?", bestSeller: "Más vendido", order: "Pedir",
    together: "TRABAJEMOS JUNTAS", contactTitle: <>¿Hablamos de <em>tu campaña?</em></>, contactText: "Cuéntame sobre tu marca, evento o proyecto. Respondo en menos de 48 horas.",
    chosen: "Formato elegido", remove: "Quitar", interested: "Me interesa",
    name: "Tu nombre", email: "Tu email", company: "Empresa / marca", type: "Tipo de colaboración", message: "Cuéntame más", choose: "Elige una opción", send: "Enviar mensaje", talk: "Hablemos",
    options: ["Campaña de marca", "Contenido patrocinado", "Charla o evento", "Proyecto de comunidad", "Otro"],
  },
  en: {
    seo: "Carli Code media kit: metrics, brand case studies and public rates for Spanish-language tech content collaborations.",
    kit: "CARLI CODE / MEDIA KIT 2026", hero: <>Tech in Spanish for <em>your brand.</em></>,
    heroText: "I create content that teaches technology and I turn complex concepts into plain language: artificial intelligence, AWS, Python and automation.",
    start: "Start a collaboration", pdf: "Download PDF", rates: "See prices ↓", reached: "people reached",
    about: "ABOUT ME", aboutTitle: <>A developer who <em>teaches.</em></>,
    aboutOne: "I’m Carli, an artificial intelligence developer based in Bolivia. I started creating content because I love teaching and I wanted getting into programming to be easier for more people.",
    aboutTwo: `I create in Spanish for ${brand.community}: a curious, practical community that wants to build. I’m also an ambassador and speaker in communities such as Women Techmakers, AWS and PyLadies.`,
    aboutCta: "If your brand has something to explain, let’s talk.",
    socialLabel: "WHERE THE COMMUNITY IS", socialTitle: <>A community that <em>grows.</em></>, socialText: "Followers on each platform, with confirmed numbers.",
    casesLabel: "BRAND CASE STUDIES", casesTitle: <>Campaigns we’ve <em>already made.</em></>, casesText: "Six real videos with more than 279K views combined on TikTok. Tap any of them to watch it in full.", watch: "Watch on TikTok",
    selected: "Brands that trusted me",
    pricing: "PRICES", pricingTitle: <>What it costs to <em>work with me.</em></>,
    pricingText: "Choose a package or request a single piece. All prices are in US dollars (USD).",
    packages: "Packages", featured: "Recommended", orderPack: "Request package", usd: "USD",
    single: "Just need one piece?", bestSeller: "Best seller", order: "Request",
    together: "LET’S WORK TOGETHER", contactTitle: <>Let’s talk about <em>your campaign.</em></>, contactText: "Tell me about your brand, event or project. I’ll get back to you within 48 hours.",
    chosen: "Chosen format", remove: "Remove", interested: "I’m interested in",
    name: "Your name", email: "Your email", company: "Company / brand", type: "Type of collaboration", message: "Tell me more", choose: "Select an option", send: "Send message", talk: "Let’s talk",
    options: ["Brand campaign", "Sponsored content", "Speaking engagement", "Community project", "Other"],
  },
};

// Clip mudo de 7 segundos con la portada real. Solo se descarga y se reproduce cerca de la pantalla.
function VideoCard({ item, language, t, index }) {
  const [ref, near] = useNearScreen("200px");
  const src = `/casos/${item.media}`;
  return <Build as="article" className="mk-case" delay={index * 90}>
    <a className="mk-phone" ref={ref} href={item.href} target="_blank" rel="noreferrer" aria-label={`${t.watch}: ${item.brand}, ${item.topic[language]}`}>
      <img src={`${src}.webp`} alt="" width="450" height="800" loading="lazy" />
      {near && !reducedMotion() && <video src={`${src}.mp4`} poster={`${src}.webp`} autoPlay muted loop playsInline tabIndex={-1} aria-hidden="true" />}
      <span>{t.watch} <ArrowUpRight size={14} /></span>
    </a>
    <div className="mk-case-body">
      <p className="mk-case-views"><strong>{item.results[0].value}</strong> {item.results[0].label[language]}</p>
      <h3>{item.brand}</h3>
      <p>{item.topic[language]}</p>
      <ul>{item.results.slice(1).map((r) => <li key={r.label.en}><strong>{r.value}</strong> {r.label[language]}</li>)}</ul>
    </div>
  </Build>;
}

export default function Collaborations() {
  const { language } = useLanguage();
  const t = copy[language];
  const [request, setRequest] = useState(null);
  const [showFloat, setShowFloat] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const contact = document.getElementById("contact");
      const inContact = contact && contact.getBoundingClientRect().top < window.innerHeight * 0.8;
      setShowFloat(window.scrollY > 520 && !inContact);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const ask = (item, kind) => {
    const name = typeof item.name === "string" ? item.name : item.name[language];
    setRequest({ key: Date.now(), name, nameEn: typeof item.name === "string" ? item.name : item.name.en, price: item.price, kind });
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return <main className="mk">
    <Seo title="Media kit — Carli Code" description={t.seo} />
    <ScrollProgress />

    <section className="mk-hero">
      <div className="mk-wrap mk-hero-grid">
        <div className="mk-hero-copy">
          <p className="eyebrow mk-in" style={{ "--d": "0ms" }}><span /> {t.kit}</p>
          <h1 className="mk-in" style={{ "--d": "120ms" }}>{t.hero}</h1>
          <p className="mk-lead mk-in" style={{ "--d": "260ms" }}>{t.heroText}</p>
          <ul className="mk-chips">{credentials.map((c, i) => <li key={c} className="mk-in" style={{ "--d": `${420 + i * 110}ms` }}>{c}</li>)}</ul>
          <div className="mk-actions mk-in" style={{ "--d": "900ms" }}>
            <a className="button button-primary" href="#contact">{t.start} <ArrowUpRight size={18} /></a>
            <a className="button hero-secondary" href={mediaKitPdf[language]} download>{t.pdf} <Download size={17} /></a>
            <a className="text-link" href="#formats">{t.rates}</a>
          </div>
        </div>
        <div className="mk-hero-art mk-in" style={{ "--d": "300ms" }}>
          <div className="mk-portrait"><img src={portrait} alt="Carli Code" width="900" height="1125" fetchPriority="high" /></div>
          <div className="mk-stat"><strong>≈ <CountUp to={impact.total} /></strong><span>{t.reached}</span></div>
        </div>
      </div>
    </section>

    <section className="mk-section mk-cases">
      <div className="mk-wrap">
        <Build className="mk-head"><div><p className="eyebrow"><span /> {t.casesLabel}</p><h2 className="mk-h">{t.casesTitle}</h2></div><p className="mk-sub">{t.casesText}</p></Build>
        <div className="mk-case-row">{cases.map((item, i) => <VideoCard key={item.media} item={item} language={language} t={t} index={i} />)}</div>
      </div>
      <BrandStrip label={t.selected} />
    </section>

    <section id="formats" className="mk-section mk-prices">
      <div className="mk-wrap">
        <Build className="mk-head"><div><p className="eyebrow"><span /> {t.pricing}</p><h2 className="mk-h">{t.pricingTitle}</h2></div><p className="mk-sub">{t.pricingText}</p></Build>
        <h3 className="mk-prices-h">{t.packages}</h3>
        <div className="mk-pack-grid">{packages.map((p) => <article key={p.name} className={`mk-pack${p.featured ? " is-featured" : ""}`}>
          {p.featured && <span className="mk-pack-tag">{t.featured}</span>}
          <h4>{p.name}</h4>
          <p className="mk-pack-best">{p.best[language]}</p>
          <p className="mk-pack-price"><strong>{p.price}</strong> {t.usd}</p>
          <ul>{packageItems.map(({ id, one, many }) => {
            const count = p.items[id] ?? 0;
            return <li key={id} className={count ? "" : "is-off"} aria-hidden={count ? undefined : true}><b>{count || "–"}</b> {(count > 1 ? many : one)[language]}</li>;
          })}</ul>
          <button type="button" className={`button ${p.featured ? "button-primary" : "hero-secondary"}`} onClick={() => ask(p, "package")} aria-label={`${t.orderPack} ${p.name}`}>{t.orderPack}</button>
        </article>)}</div>

        <h3 className="mk-prices-h">{t.single}</h3>
        <ul className="mk-single">{services.map((s) => <li key={s.id}>
          <div><h4>{s.name[language]}{s.featured && <em>{t.bestSeller}</em>}</h4><p>{s.description[language]}</p></div>
          <strong>{s.price}</strong>
          <button type="button" className="button hero-secondary" onClick={() => ask(s, "format")} aria-label={`${t.order}: ${s.name[language]}`}>{t.order}</button>
        </li>)}</ul>
      </div>
    </section>

    <section className="mk-section mk-reach">
      <div className="mk-wrap">
        <Build><p className="eyebrow"><span /> {t.socialLabel}</p><h2 className="mk-h">{t.socialTitle}</h2><p className="mk-sub">{t.socialText}</p></Build>
        <div className="mk-social">{socialChannels.map((c, i) => <Build as="a" key={c.name} className={`mk-channel ${c.accent}`} delay={i * 110} href={c.href} target="_blank" rel="noreferrer">
          <span className="mk-channel-name">{c.name}</span>
          <strong><CountUp to={c.count} fmt={c.fmt} /></strong>
          <small>{c.detail[language]}</small>
          <span className="mk-bar"><i style={{ "--w": Math.max(0.03, c.count / maxFollowers) }} /></span>
          <span className="mk-channel-handle">{c.handle} <ArrowUpRight size={14} /></span>
        </Build>)}</div>
      </div>
    </section>

    <ImpactCounter />

    <section className="mk-section mk-about">
      <div className="mk-wrap mk-about-grid">
        <Build>
          <p className="eyebrow"><span /> {t.about}</p>
          <h2 className="mk-h">{t.aboutTitle}</h2>
          <p>{t.aboutOne}</p>
          <p>{t.aboutTwo}</p>
          <a className="text-link" href="#contact">{t.aboutCta} <ArrowUpRight size={15} /></a>
        </Build>
        <div className="mk-photos">{photos.map((src, i) => <Build key={src} className={`mk-photo mk-photo-${i}`} delay={i * 130}><img src={src} alt="" loading="lazy" /></Build>)}</div>
      </div>
    </section>

    <section id="contact" className="mk-contact">
      <div className="mk-wrap mk-contact-grid">
        <Build>
          <p className="eyebrow"><span /> {t.together}</p>
          <h2 className="mk-h">{t.contactTitle}</h2>
          <p className="mk-sub">{t.contactText}</p>
          <a className="mk-mail" href={`mailto:${contact.email}`}><Mail size={18} /> {contact.email}</a>
        </Build>
        <Build delay={140}>
          <form className="mk-form" key={request?.key ?? "base"} action={contact.formspree} method="POST">
            <input type="hidden" name="_subject" value="New Carli Code collaboration inquiry" />
            {request && <input type="hidden" name={request.kind === "package" ? "package_of_interest" : "format_of_interest"} value={`${request.nameEn} (${request.price})`} />}
            {request && <p className="mk-chosen"><span>{t.chosen}: <b>{request.name} · {request.price}</b></span><button type="button" onClick={() => setRequest(null)} aria-label={t.remove}><X size={15} /></button></p>}
            <label><span>{t.name}</span><input required name="name" type="text" autoComplete="name" /></label>
            <label><span>{t.email}</span><input required name="email" type="email" autoComplete="email" /></label>
            <label><span>{t.company}</span><input name="company" type="text" autoComplete="organization" /></label>
            <label><span>{t.type}</span><select name="collaboration_type" defaultValue={request ? "Brand campaign" : ""}><option value="" disabled>{t.choose}</option>{["Brand campaign", "Sponsored content", "Speaking engagement", "Community project", "Other"].map((value, i) => <option key={value} value={value}>{t.options[i]}</option>)}</select></label>
            <label className="mk-wide"><span>{t.message}</span><textarea required name="message" rows="5" defaultValue={request ? `${t.interested}: ${request.name} (${request.price}).\n\n` : ""} /></label>
            <button className="button button-primary mk-wide" type="submit">{t.send} <Send size={17} /></button>
          </form>
        </Build>
      </div>
    </section>

    <a className={`mk-float${showFloat ? " is-on" : ""}`} href="#contact" tabIndex={showFloat ? 0 : -1}>{t.talk} <ArrowUpRight size={16} /></a>
  </main>;
}
