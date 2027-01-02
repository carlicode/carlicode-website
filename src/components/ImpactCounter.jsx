import Reveal from "./Reveal";
import { useLanguage } from "./LanguageProvider";
import { CountUp } from "./motion";
import { impact } from "../data/profile";

const copy = {
  es: { label: "MI IMPACTO EN LATAM", total: "personas alcanzadas", note: "Suma de charlas, eventos, podcasts, cursos de Platzi, talleres en Twitch y seguidores de mis cinco redes." },
  en: { label: "MY IMPACT IN LATAM", total: "people reached", note: "Talks, events, podcasts, Platzi courses, Twitch workshops and followers across my five social channels, combined." },
};

export default function ImpactCounter() {
  const { language } = useLanguage();
  const t = copy[language];
  return <section className="impact-counter" aria-label={t.label}>
    <Reveal>
      <p className="eyebrow"><span /> {t.label}</p>
      <p className="impact-total"><strong>≈ <CountUp to={impact.total} duration={1900} /></strong><span>{t.total}</span></p>
      <small>{t.note}</small>
    </Reveal>
  </section>;
}
