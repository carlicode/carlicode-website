// Datos del media kit. Los usan /media-kit, el inicio y scripts/media-kit-pdf.mjs (el PDF descargable).
// Solo métricas confirmadas con capturas; si no hay dato, el campo queda en null y no se muestra.
export const socialChannels = [
  { name: "TikTok", handle: "@carli.code", followers: "163.9K", count: 163900, fmt: "k1", detail: { es: "2.2M me gusta", en: "2.2M likes" }, href: "https://www.tiktok.com/@carli.code", accent: "pink" },
  { name: "Instagram", handle: "@carli.code", followers: "42.2K", count: 42200, fmt: "k1", detail: { es: "seguidores", en: "followers" }, href: "https://www.instagram.com/carli.code/", accent: "orange" },
  { name: "YouTube", handle: "@CarliCode", followers: "1.61K", count: 1610, fmt: "k2", detail: { es: "suscriptores", en: "subscribers" }, href: "https://www.youtube.com/@CarliCode", accent: "red" },
  { name: "Twitch", handle: "carlicode", followers: "3.1K", count: 3100, fmt: "k1", detail: { es: "seguidores", en: "followers" }, href: "https://www.twitch.tv/carlicode", accent: "violet" },
  { name: "LinkedIn", handle: "carlicode", followers: "3,614", count: 3614, fmt: "full", detail: { es: "seguidores", en: "followers" }, href: "https://www.linkedin.com/in/carlicode/", accent: "blue" },
];

export const services = [
  { id: "live", name: { es: "Live colaborativo / transmisión", en: "Collaborative Live / Livestream" }, description: { es: "Hasta 60 minutos con interacción y demostración.", en: "Up to 60 minutes with interaction and demonstration." }, price: "$200" },
  { id: "main", name: { es: "Video principal", en: "Main Video" }, description: { es: "31–90 segundos, con guion, edición y llamado a la acción.", en: "31–90 seconds, including script, editing and a call to action." }, price: "$90" },
  { id: "short", name: { es: "Video corto", en: "Short Video" }, description: { es: "Gancho de 30 segundos, demo rápida o formato best seller.", en: "30-second hook, quick demo or best-seller format." }, price: "$80", featured: true },
  { id: "mini", name: { es: "Mini clip / teaser", en: "Mini clip / teaser" }, description: { es: "Menos de 29 segundos, pensado para audio viral o en tendencia.", en: "Under 29 seconds, designed for viral or trending audio." }, price: "$60" },
  { id: "carousel", name: { es: "Carrusel educativo", en: "Educational carousel" }, description: { es: "3–5 imágenes o clips verticales para TikTok e Instagram.", en: "3–5 vertical images or clips adapted for TikTok and Instagram." }, price: "$50" },
  { id: "story", name: { es: "Historia con mención", en: "Story with mention" }, description: { es: "Hasta 3 historias con enlace o etiqueta.", en: "Up to 3 story frames or clips, including a link or tag." }, price: "$20" },
];

// Qué puede traer un paquete, en el orden en que se muestra. Cada paquete dice cuántos en `items`.
export const packageItems = [
  { id: "short", one: { es: "video corto", en: "short video" }, many: { es: "videos cortos", en: "short videos" } },
  { id: "main", one: { es: "video principal", en: "main video" }, many: { es: "videos principales", en: "main videos" } },
  { id: "carousel", one: { es: "carrusel educativo", en: "educational carousel" }, many: { es: "carruseles educativos", en: "educational carousels" } },
  { id: "live", one: { es: "live colaborativo", en: "collaborative live" }, many: { es: "lives colaborativos", en: "collaborative lives" } },
  { id: "story", one: { es: "mención en historias", en: "story mention" }, many: { es: "menciones en historias", en: "story mentions" } },
];

export const packages = [
  { name: "Start", description: { es: "1 video corto (30–40 s, gancho/demo) + 2 menciones en historias. Ideal para una primera colaboración.", en: "1 short video (30–40s, hook/demo) + 2 story mentions. Ideal for first collaborations." }, price: "$100",
    items: { short: 1, story: 2 },
    best: { es: "Una primera colaboración para conocernos.", en: "A first collaboration to get to know each other." } },
  { name: "Impact", description: { es: "2 videos cortos (gancho/demo) + 1 mención en historias. Pensado para impacto y conversión rápidos.", en: "2 short videos (hook/demo) + 1 story mention. Designed for quick impact and conversion." }, price: "$150", featured: true,
    items: { short: 2, story: 1 },
    best: { es: "Impacto y conversión rápidos.", en: "Quick impact and conversion." } },
  { name: "Educational", description: { es: "1 video principal (31–90 s) + 1 carrusel educativo + 2 menciones en historias.", en: "1 main video (31–90s) + 1 educational carousel + 2 story mentions." }, price: "$150",
    items: { main: 1, carousel: 1, story: 2 },
    best: { es: "Cuando tu audiencia necesita entender antes de decidir.", en: "When your audience needs to understand before deciding." } },
  { name: "Launch", description: { es: "2 videos cortos + 1 video principal + 3 menciones en historias. Ideal para lanzamientos.", en: "2 short videos + 1 main video + 3 story mentions. Ideal for launches or campaigns." }, price: "$230",
    items: { short: 2, main: 1, story: 3 },
    best: { es: "Lanzamientos y campañas.", en: "Launches and campaigns." } },
  { name: "Authority", description: { es: "1 live colaborativo + 1 video principal + 2 videos cortos + 5 menciones en historias.", en: "1 collaborative live + 1 main video + 2 short videos + 5 story mentions." }, price: "$500",
    items: { short: 2, main: 1, live: 1, story: 5 },
    best: { es: "La campaña completa: en vivo, en video y en historias.", en: "The full campaign: live, on video and in stories." } },
];

export const brands = ["HONOR", "Wallbit", "Google Partner", "GreenCloud", "AssureSoft", "Global Tecno Academy"];

const tiktok = (id) => `https://www.tiktok.com/@carli.code/video/${id}`;
const results = (views, likes, saves) => [
  { value: views, label: { es: "vistas", en: "views" } },
  { value: likes, label: { es: "me gusta", en: "likes" } },
  { value: saves, label: { es: "guardados", en: "saves" } },
];

// Cifras leídas de cada video en TikTok el 2027-01-01. `media` es el clip mudo y la portada en public/casos/.
// Cada marca se confirmó con el audio del video.
export const cases = [
  { brand: "GreenCloud · Google Partner", media: "greencloud-google", href: tiktok("7551670056627801355"), topic: { es: "Gen AI Zero to Hero Academy, curso gratuito de IA", en: "Gen AI Zero to Hero Academy, a free AI course" }, results: results("135.2K", "11.7K", "6,505") },
  { brand: "HONOR", media: "honor", href: tiktok("7718186189760531730"), topic: { es: "HONOR 600 Elite: resistencia al agua, polvo y caídas", en: "HONOR 600 Elite: water, dust and drop resistance" }, results: results("4,260", "113", "17") },
  { brand: "AssureSoft", media: "assuresoft", href: tiktok("7560506772188908811"), topic: { es: "Cómo postular a sus vacantes de software", en: "How to apply for its software jobs" }, results: results("66.5K", "3,153", "1,365") },
  { brand: "Global Tecno Academy", media: "global-tecno-academy", href: tiktok("7448006686490561798"), topic: { es: "Becas para estudiar programación", en: "Scholarships to study programming" }, results: results("32.5K", "2,363", "1,095") },
  { brand: "Wallbit", media: "wallbit-pagos", href: tiktok("7594863165230304523"), topic: { es: "Cobrar del exterior trabajando remoto", en: "Getting paid from abroad as a remote worker" }, results: results("21.1K", "1,152", "482") },
  { brand: "Wallbit", media: "wallbit-app", href: tiktok("7559053295520582968"), topic: { es: "Mi app favorita para ahorrar mi sueldo", en: "My favorite app to save my salary" }, results: results("19.6K", "1,333", "593") },
];

export const mediaKitPdf = { es: "/downloads/carli-code-media-kit-2026-es.pdf", en: "/downloads/carli-code-media-kit-2026-en.pdf" };
