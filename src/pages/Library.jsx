import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import Seo from "../components/Seo";
import { useLanguage } from "../components/LanguageProvider";
import { featured, formatDate, groupByYear, isMilestone, localized, photo, pieceLogo, pieceThumb, pieces, shelfOf, shelves } from "../data/biblioteca";
import "./Library.css";

const copy = {
  es: {
    name: "Mi biblioteca",
    seo: "La biblioteca de Carli Code: charlas, podcasts, videos, talleres, comunidad y proyectos sobre inteligencia artificial, AWS y Python.",
    title: <>Mi <em>biblioteca.</em></>,
    text: "Charlas, podcasts, talleres y proyectos que fui juntando desde 2013. Elige un estante o busca un tema.",
    search: "Busca un tema, evento o año", featured: "Mis recomendados", seeAll: (n) => `Ver los ${n}`, back: "Todos los estantes", milestones: "Hitos",
    noDate: "Más", results: (n, q) => `${n} ${n === 1 ? "resultado" : "resultados"} para “${q}”`, empty: "Prueba con otra palabra, por ejemplo Python, AWS o 2024.",
  },
  en: {
    name: "My library",
    seo: "Carli Code’s library: talks, podcasts, videos, workshops, community and projects about artificial intelligence, AWS and Python.",
    title: <>My <em>library.</em></>,
    text: "Talks, podcasts, workshops and projects I’ve collected since 2013. Pick a shelf or search for a topic.",
    search: "Search a topic, event or year", featured: "My recommendations", seeAll: (n) => `See all ${n}`, back: "All shelves", milestones: "Milestones",
    noDate: "More", results: (n, q) => `${n} ${n === 1 ? "result" : "results"} for “${q}”`, empty: "Try another word, such as Python, AWS or 2024.",
  },
};

const PREVIEW = 5;
const onShelf = (shelf) => pieces.filter((piece) => shelf.salas.includes(piece.sala));
const newestFirst = (list) => groupByYear(list).flatMap(([, items]) => items);
const normalize = (text) => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
// Busca en los dos idiomas a la vez, sin tildes ni mayúsculas.
const haystack = new Map(pieces.map((piece) => [piece.id, normalize([piece.title, piece.event, piece.text, piece.role, piece.place, shelfOf(piece.sala).name]
  .flatMap((value) => (value ? [value.es, value.en] : [])).concat(piece.date ?? "").join(" "))]));
const search = (query) => {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  return pieces.filter((piece) => words.every((word) => haystack.get(piece.id).includes(word)));
};

function Book({ piece, language }) {
  const image = pieceThumb(piece);
  const isVideo = !piece.images?.[0] && piece.youtubeId;
  const logo = image ? null : pieceLogo(piece);
  const date = formatDate(piece.date, language);
  return <li><Link to={`/biblioteca/${piece.id}`} className={`book book-${shelfOf(piece.sala).id}${image || logo ? "" : " book-plain"}`}>
    {image && <img src={image} alt="" loading="lazy" className={isVideo ? "is-video" : ""} />}
    {logo && <span className="book-logo"><img src={logo} alt="" loading="lazy" /></span>}
    <h3>{localized(piece.title, language)}</h3>
    {!image && !logo && piece.text && <p className="book-text">{piece.text[language]}</p>}
    <p>{[localized(piece.event, language), date].filter(Boolean).join(" · ")}</p>
  </Link></li>;
}

// Los proyectos se entienden por lo que hacen: los que tienen captura van como tarjeta y el resto como lista con su descripción.
function Projects({ list, language }) {
  const cards = list.filter((piece) => piece.images?.[0]);
  const rows = list.filter((piece) => !piece.images?.[0]);
  return <>
    {cards.length > 0 && <ul className="projects">{cards.map((piece) => <li key={piece.id}><Link to={`/biblioteca/${piece.id}`}>
      <img src={photo(piece.images[0])} alt="" loading="lazy" />
      <h3>{localized(piece.title, language)}</h3>
      <p>{piece.text?.[language]}</p>
    </Link></li>)}</ul>}
    {rows.length > 0 && <ul className="project-list">{rows.map((piece) => <li key={piece.id}><Link to={`/biblioteca/${piece.id}`}>
      <div><h3>{localized(piece.title, language)}</h3><p>{piece.text?.[language] ?? formatDate(piece.date, language)}</p></div>
      <ArrowRight size={18} aria-hidden="true" />
    </Link></li>)}</ul>}
  </>;
}

function ByYear({ list, language, noDate }) {
  return groupByYear(list).map(([year, items]) => <section className="library-year" key={year ?? "sin-fecha"}>
    <h2>{year ?? noDate}</h2>
    <ul className="books">{items.map((piece) => <Book key={piece.id} piece={piece} language={language} />)}</ul>
  </section>);
}

export default function Library() {
  const { language } = useLanguage();
  const t = copy[language];
  const [params] = useSearchParams();
  const [query, setQuery] = useState("");
  const shelf = shelfOf(params.get("estante") ?? params.get("sala"));
  const found = query.trim() ? search(query) : null;

  return <main className="library">
    <Seo title={`${shelf ? shelf.name[language] : t.name} — Carli Code`} description={t.seo} />
    <header className="library-hero">
      <div><h1>{t.title}</h1><p>{t.text}</p></div>
      <label className="library-search"><Search size={20} aria-hidden="true" /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.search} aria-label={t.search} /></label>
    </header>

    {found ? <div className="library-list">
      <p className="library-count" role="status">{t.results(found.length, query.trim())}</p>
      {found.length ? <ByYear list={found} language={language} noDate={t.noDate} /> : <p>{t.empty}</p>}
    </div> : shelf ? <div className="library-list">
      <Link className="text-link" to="/biblioteca"><ArrowLeft size={16} /> {t.back}</Link>
      <h2 className="library-shelf-title">{shelf.name[language]} <span>{onShelf(shelf).length}</span></h2>
      {shelf.id === "proyectos" ? <>
        <div className="library-projects"><Projects list={newestFirst(onShelf(shelf)).filter((piece) => !isMilestone(piece))} language={language} /></div>
        <section className="library-year"><h2>{t.milestones}</h2><Projects list={onShelf(shelf).filter(isMilestone)} language={language} /></section>
      </> : <ByYear list={onShelf(shelf)} language={language} noDate={t.noDate} />}
    </div> : <>
      <section className="library-featured">
        <h2>{t.featured}</h2>
        <ul>{featured.map((piece) => <li key={piece.id}><Link to={`/biblioteca/${piece.id}`}>
          <img src={piece.youtubeId ? `https://i.ytimg.com/vi/${piece.youtubeId}/maxresdefault.jpg` : photo(piece.images[0])} alt="" loading="lazy" />
          <h3>{localized(piece.title, language)}</h3>
          <p>{localized(piece.event, language)}</p>
        </Link></li>)}</ul>
      </section>
      {shelves.map((item) => {
        const list = newestFirst(onShelf(item));
        return <section className="library-shelf" key={item.id}>
          <div className="library-shelf-head"><h2>{item.name[language]}</h2><Link className="text-link" to={`?estante=${item.id}`}>{t.seeAll(list.length)} <ArrowRight size={16} /></Link></div>
          {item.id === "proyectos" ? <Projects list={list.filter((piece) => piece.images?.[0] || (piece.text && !piece.href))} language={language} /> : <ul className="books books-row">{list.slice(0, PREVIEW).map((piece) => <Book key={piece.id} piece={piece} language={language} />)}</ul>}
        </section>;
      })}
    </>}
  </main>;
}
