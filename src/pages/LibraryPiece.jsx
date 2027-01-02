import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Seo from "../components/Seo";
import { useLanguage } from "../components/LanguageProvider";
import { campaignCover, formatDate, getPiece, localized, photo, pieceLogo, pieceThumb, shelfOf } from "../data/biblioteca";
import "./Library.css";
import NotFound from "./NotFound";

const copy = {
  es: { back: "Mi biblioteca", link: "Ver enlace", site: "Biblioteca de Carli Code", seo: "Una pieza de la biblioteca de Carli Code: charlas, comunidad, mentorías, educación y código.", original: "Título original", room: "Estante", private: "Este repositorio es privado.", ask: "Pide acceso", date: "Fecha", noDate: "Sin fecha", event: "Evento", role: "Rol", place: "Lugar", metric: "Dato" },
  en: { back: "My library", link: "View link", site: "Carli Code’s library", seo: "A piece from Carli Code’s library: talks, community, mentoring, education and code.", original: "Original title", room: "Shelf", private: "This repository is private.", ask: "Request access", date: "Date", noDate: "Undated", event: "Event", role: "Role", place: "Place", metric: "Detail" },
};

export default function LibraryPiece() {
  const { id } = useParams();
  const { language } = useLanguage();
  const t = copy[language];
  const piece = getPiece(id);
  if (!piece) return <NotFound />;
  const shelf = shelfOf(piece.sala);
  const [cover, ...extra] = piece.images ?? [];
  const video = !cover && piece.youtubeId ? pieceThumb(piece) : null;
  const campaign = campaignCover(piece);
  const logo = pieceLogo(piece);
  const facts = [[t.room, shelf.name[language]], [t.date, formatDate(piece.date, language) ?? t.noDate], [t.event, localized(piece.event, language)], [t.role, localized(piece.role, language)], [t.place, localized(piece.place, language)], [t.metric, localized(piece.metric, language)]].filter(([, value]) => value);
  const title = localized(piece.title, language);
  const original = typeof piece.title === "object" && piece.title.es !== title ? piece.title.es : null;
  return <main className="library library-detail">
    <Seo title={`${title} — ${t.site}`} description={piece.text?.[language] ?? t.seo} />
    <Link className="text-link" to={`/biblioteca?estante=${shelf.id}`}><ArrowLeft size={16} /> {t.back} · {shelf.name[language]}</Link>
    <article>
      <div className="library-photos">
        {cover && <img src={photo(cover)} alt={title} />}
        {video && <img src={video} alt={title} />}
        {campaign && <img className="library-campaign" src={campaign} alt={title} />}
        {logo && <span className={`book-logo book-${shelf.id}`}><img src={logo} alt="" /></span>}
        {extra.map((name) => <img key={name} src={photo(name)} alt={title} loading="lazy" />)}
      </div>
      <div>
        <p className="eyebrow"><span /> {shelf.name[language].toUpperCase()}</p>
        <h1>{title}</h1>
        {original && <p className="library-original">{t.original}: {original}</p>}
        <dl>{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        {piece.text && <p>{piece.text[language]}</p>}
        {piece.isPrivate && <p>{t.private} <Link className="text-link" to="/contacto">{t.ask}</Link></p>}
        {piece.href && !piece.isPrivate && <a className="button button-primary" href={piece.href} target="_blank" rel="noreferrer">{t.link} <ArrowUpRight size={17} /></a>}
      </div>
    </article>
  </main>;
}
