// Ruta de la página /aprende. Niveles y duraciones leídos de Platzi y YouTube el 2027-01-01.
// Solo va material que se puede ver hoy; los talleres pasados viven en la biblioteca.
const youtube = (id) => ({ href: `https://www.youtube.com/watch?v=${id}`, image: `https://i.ytimg.com/vi/${id}/mqdefault.jpg`, source: "YouTube" });
const platzi = (slug) => ({ href: `https://platzi.com/cursos/${slug}/`, source: "Platzi" });
const basic = { es: "Básico", en: "Beginner" };
const intermediate = { es: "Intermedio", en: "Intermediate" };

export const firstVideo = {
  ...youtube("msMoNLbroF4"), image: "https://i.ytimg.com/vi/msMoNLbroF4/maxresdefault.jpg", time: "6 min",
  title: { es: "Crea tu primer agente de IA en 2 líneas de código", en: "Build your first AI agent in 2 lines of code" },
};

export const steps = [
  {
    id: "empieza",
    title: { es: "Empieza a programar", en: "Start coding" },
    text: { es: "Python es un buen primer lenguaje: se lee casi como una frase.", en: "Python is a good first language: it reads almost like a sentence." },
    items: [
      { ...youtube("3nTopDNpDDo"), time: "59 min", title: { es: "Guía para iniciar en programación", en: "A guide to getting started in programming" }, text: { es: "Conversación en DevLokos sobre cómo empezar y no abandonar en el camino.", en: "A DevLokos conversation about how to start and keep going." } },
      { ...platzi("python-data-science"), level: basic, time: "5 h", title: { es: "Curso de Python para Ciencia de Datos", en: "Python for Data Science course" }, text: { es: "Limpia, analiza y grafica datos con NumPy, Pandas y Matplotlib.", en: "Clean, analyze and chart data with NumPy, Pandas and Matplotlib." } },
    ],
  },
  {
    id: "entorno",
    title: { es: "Ordena tu espacio de trabajo", en: "Set up your workspace" },
    text: { es: "Para que cada proyecto tenga lo suyo y nada se rompa.", en: "So each project has what it needs and nothing breaks." },
    items: [
      { ...platzi("anaconda-jupyter"), level: intermediate, time: "2 h", title: { es: "Curso de Entornos Virtuales con Anaconda y Jupyter", en: "Virtual Environments with Anaconda and Jupyter course" }, text: { es: "Crea entornos, controla versiones y usa plantillas para tus proyectos.", en: "Create environments, control versions and use templates for your projects." } },
    ],
  },
  {
    id: "ia",
    title: { es: "Crea con inteligencia artificial", en: "Build with artificial intelligence" },
    text: { es: "De un chatbot que responde a un agente que hace tareas.", en: "From a chatbot that answers to an agent that gets things done." },
    items: [
      { ...platzi("openai-api-23"), level: intermediate, time: "2 h", title: { es: "Curso de Desarrollo de Chatbots con OpenAI", en: "Building Chatbots with OpenAI course" }, text: { es: "Usa la API de OpenAI para crear chatbots que atienden clientes.", en: "Use the OpenAI API to build chatbots that help customers." } },
      { ...platzi("agentes-ai"), level: intermediate, time: "4 h", title: { es: "Curso de Agentes AI", en: "AI Agents course" }, text: { es: "Agentes con LangChain, memoria y herramientas externas.", en: "Agents with LangChain, memory and external tools." } },
      { ...youtube("fK0dsBXb5Ao"), time: "57 min", title: { es: "Aprendemos a hacer un asistente con Rasa", en: "Let’s build an assistant with Rasa" }, text: { es: "Construcción de un bot paso a paso, en video.", en: "Building a bot step by step, on video." } },
    ],
  },
];

export const inspiration = [
  { ...youtube("9Q-G55HgvHE"), time: "15 min", title: { es: "Que la IA no sea más inteligente que tú", en: "Don’t let AI be smarter than you" }, from: "TEDx Univalle Cochabamba" },
  { ...youtube("5L-8NO-_GZw"), time: "23 min", title: { es: "From zero to AI engineer", en: "From zero to AI engineer" }, from: "Nerdearla" },
  { ...youtube("R_pDTiZ-iOs"), time: "1 h 41 min", title: { es: "¿Cómo comenzar una carrera en IA?", en: "How to start a career in AI" }, from: "De 0 a 1 · Daniiee" },
];

// Artículos en AWS Builder Center: cada título queda en el idioma en que se escribió.
const english = { es: "En inglés", en: "In English" };
const spanish = { es: "En español", en: "In Spanish" };
export const articles = [
  { href: "https://builder.aws.com/content/3NUbaiEa3pPk9zT5cGnFD0CNd7d/amazon-ergo-in-spanish-vs-6-open-weight-models-1679-tests-for-dollar1", date: "2026-12", lang: "en", inLanguage: english, title: "Amazon Ergo in Spanish vs. 6 open-weight models: 1,679 tests for $1", text: { es: "Comparé Amazon Ergo con seis modelos abiertos usando español latinoamericano. Ganó casi todo, a unas 5 veces el costo.", en: "I compared Amazon Ergo with six open-weight models using Latin American Spanish. It won almost everything, at about 5x the cost." } },
  { href: "https://builder.aws.com/content/3L9orftf5wwwYGP6jd7nnY5TGse/bugdojo-un-experimento-lean-en-aws-serverless-que-65-personas-probaron-en-vivo", date: "2026-10", lang: "es", inLanguage: spanish, title: "BugDojo: un experimento Lean en AWS serverless que 65 personas probaron en vivo", text: { es: "Cómo diseñé, publiqué y medí una app de programación durante una charla.", en: "How I designed, shipped and measured a coding app during a talk." } },
  { href: "https://builder.aws.com/content/3GdRHf0GucqKUyoaqORAc8giHOF/aws-strands-agents-vs-langchain-a-practical-guide-to-choosing-the-right-framework", date: "2026-07", lang: "en", inLanguage: english, title: "AWS Strands Agents vs LangChain: A Practical Guide to Choosing the Right Framework", text: { es: "Quién controla la lógica del agente, cuánto código pide cada una y cuándo elegir una u otra.", en: "Who controls the agent’s logic, how much code each one takes and when to choose one or the other." } },
];
