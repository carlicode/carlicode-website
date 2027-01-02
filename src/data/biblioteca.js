// Datos de la biblioteca (/biblioteca, antes /museo). Las piezas vienen de content/aportes/aportes.csv (A001–A087) vía `npm run museo:build`,
// que genera src/data/aportes.json y las fotos WebP en public/museo/. Los hitos de abajo se escriben a mano.
// date: "AAAA", "AAAA-MM" o "AAAA-MM-DD"; null = sin fecha (va al final de la línea de tiempo).
import aportes from "./aportes.json";
import * as en from "./biblioteca.en";
import aws from "../assets/marcas/aws.svg";
import google from "../assets/marcas/google-g.svg";
import microsoft from "../assets/marcas/microsoft.svg";
import n8n from "../assets/marcas/n8n.svg";
import platzi from "../assets/marcas/platzi.svg";
import pycon from "../assets/marcas/pycon.svg";

// Los estantes agrupan las "salas" de los aportes. Los links viejos con ?sala= se traducen con shelfOf.
export const shelves = [
  { id: "charlas", salas: ["escenarios"], name: { es: "Charlas y conferencias", en: "Talks and conferences" } },
  { id: "videos", salas: ["contenido"], name: { es: "Podcasts, videos y artículos", en: "Podcasts, videos and articles" } },
  { id: "talleres", salas: ["educacion", "mentorias"], name: { es: "Talleres, cursos y mentorías", en: "Workshops, courses and mentoring" } },
  { id: "comunidad", salas: ["comunidad"], name: { es: "Comunidad", en: "Community" } },
  { id: "proyectos", salas: ["codigo", "vida"], name: { es: "Proyectos", en: "Projects" } },
];
export const shelfOf = (idOrSala) => shelves.find(({ id, salas }) => id === idOrSala || salas.includes(idOrSala)) ?? null;

// Lo que se muestra primero. Todas tienen imagen horizontal.
const featuredIds = ["A014", "A010", "A007", "A087", "A012", "A050"];

// Repos privados: el link daría 404, así que la ficha invita a pedir acceso.
const privateRepos = ["A071", "A075"];

const milestones = [
  { id: "hito-2013-universidad", sala: "vida", date: "2013", title: { es: "Entro a la universidad", en: "I start university" }, text: null, images: [] },
  { id: "hito-2016-curso-ia", sala: "educacion", date: "2016", title: { es: "Curso de IA con Eduardo Di Santi", en: "AI course with Eduardo Di Santi" }, text: null, images: [] },
  { id: "hito-2016-acm-icpc", sala: "codigo", date: "2016", title: { es: "ACM-ICPC: 3.er lugar", en: "ACM-ICPC: 3rd place" }, text: null, images: [] },
];

// Los aportes están en español; biblioteca.en.js trae el inglés. Lo que no tiene traducción se muestra tal cual (nombres propios).
const tr = (map, value) => (value ? { es: value, en: map[value] ?? value } : null);
const fromAportes = aportes.map((piece) => ({
  ...piece,
  title: { es: piece.title, en: en.titles[piece.id] ?? piece.title },
  text: piece.text ? { es: piece.text, en: en.texts[piece.id] ?? piece.text } : null,
  event: tr(en.events, piece.event),
  role: tr(en.roles, piece.role),
  place: tr(en.places, piece.place),
  metric: tr(en.metrics, piece.metric),
  isPrivate: privateRepos.includes(piece.id),
}));

export const pieces = [...milestones, ...fromAportes];
export const isMilestone = (piece) => milestones.includes(piece);

export const getPiece = (id) => pieces.find((piece) => piece.id === id);
export const featured = featuredIds.map(getPiece);
export const localized = (value, language) => (typeof value === "string" ? value : value?.[language]);
export const photo = (name, thumb = false) => `/museo/${name}${thumb ? "-thumb" : ""}.webp`;
// Piezas sin foto: el logo (en blanco) de la organización, o la portada del video si es una campaña.
const logos = {
  A013: pycon, A045: platzi, A046: platzi, A047: platzi, A048: platzi, A049: platzi,
  A052: n8n, A053: aws, A054: aws, A055: n8n, A056: google, A057: google, A058: microsoft, A079: aws, A096: aws, A098: aws,
};
const campaignCovers = { A060: "wallbit-app", A061: "wallbit-pagos", A062: "greencloud-google", A063: "global-tecno-academy", A064: "assuresoft" };
export const pieceLogo = (piece) => logos[piece.id] ?? null;
export const campaignCover = (piece) => (campaignCovers[piece.id] ? `/casos/${campaignCovers[piece.id]}.webp` : null);
// Imagen de portada: primera foto, o la miniatura del video de YouTube si no hay foto.
export const pieceThumb = (piece) => piece.images?.[0] ? photo(piece.images[0], true) : piece.youtubeId ? `https://i.ytimg.com/vi/${piece.youtubeId}/mqdefault.jpg` : campaignCover(piece);

// Año como número, o null si la pieza no tiene fecha.
export const yearOf = (piece) => (piece.date ? Number(piece.date.slice(0, 4)) : null);

export function formatDate(date, language) {
  if (!date) return null;
  const [year, month] = date.split("-").map(Number);
  if (!month) return String(year);
  return new Date(year, month - 1).toLocaleDateString(language === "es" ? "es" : "en", { month: "short", year: "numeric" });
}

// Años de más reciente a más antiguo; las piezas sin fecha forman el último grupo (year: null).
export function groupByYear(list) {
  const groups = new Map();
  for (const piece of [...list].sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""))) {
    const year = yearOf(piece);
    if (!groups.has(year)) groups.set(year, []);
    groups.get(year).push(piece);
  }
  const dated = [...groups].filter(([year]) => year !== null);
  return groups.has(null) ? [...dated, [null, groups.get(null)]] : dated;
}
