import { yearsExperience } from "./profile";

/**
 * Copy for work.tito.website — services for local businesses (Spanish only).
 * Concept: the whole landing is one chat between local business owners and Tito.
 * The owners are fictional characters that voice real, common problems.
 * Every value marked TODO(tito) is a placeholder that renders a safe fallback until filled.
 */

/** WhatsApp number in international format, digits only (e.g. "573001234567"). */
export const NEGOCIOS_WHATSAPP: string | null = "573012022984";

export const NEGOCIOS_ORIGIN = "https://work.tito.website";

export const NEGOCIOS_WHATSAPP_GREETING = "Hola Tito, vi tu página y quiero cotizar un proyecto para mi negocio.";

export type ServiceVisual = "web" | "app" | "chat" | "shop" | "dashboard";
export type AccentColor = "orange" | "purple" | "sky" | "green" | "pink" | "yellow";

export interface ChatPerson {
  readonly id: string;
  readonly name: string;
  readonly business: string;
  readonly initials: string;
  readonly color: AccentColor;
}

export interface NegocioPlan {
  readonly id: string;
  readonly name: string;
  readonly forWho: string;
  /** Price shown as "Desde …". null hides the amount and shows "Cotiza tu proyecto". */
  readonly fromPrice: string | null;
  readonly includes: readonly string[];
  readonly featured?: boolean;
}

/** Fictional local owners who "write" in the chat. */
export const PEOPLE = {
  marta: { id: "marta", name: "Doña Marta", business: "Panadería La Espiga", initials: "M", color: "orange" },
  andres: { id: "andres", name: "Andrés", business: "Taller Moto Express", initials: "A", color: "sky" },
  laura: { id: "laura", name: "Laura", business: "Consultorio Sonrisa", initials: "L", color: "pink" },
  camilo: { id: "camilo", name: "Camilo", business: "Emprendedor", initials: "C", color: "purple" },
} as const satisfies Record<string, ChatPerson>;

export const NEGOCIOS_COPY = {
  meta: {
    title: "Páginas web, apps y asistentes de IA para empresas | Tito Agudelo",
    description:
      "Desarrollo de páginas web, apps móviles, asistentes de IA para WhatsApp y sistemas a medida para empresas en Bogotá y Colombia. Ingeniero senior con más de 13 años de experiencia.",
  },
  brand: "Tito Agudelo",
  brandTag: "Soluciones digitales para empresas",
  portfolioLabel: "Portafolio",
  nav: [
    { href: "/#servicios", label: "Servicios" },
    { href: "/#confianza", label: "Por qué yo" },
    { href: "/#proceso", label: "Proceso" },
    { href: "/#planes", label: "Planes" },
    { href: "/#preguntas", label: "Preguntas" },
  ],

  chat: {
    title: "Tito Agudelo",
    status: "en línea · responde en menos de 24 h",
    today: "Hoy",
    notice: "Esta página es una conversación de verdad: así trabajo, hablando claro y sin tecnicismos.",
    composerPlaceholder: "Cuéntame qué necesitas…",
    composerSend: "Enviar",
    typing: "Tito está escribiendo",
  },

  /** Desktop index: the conversation as a timeline; each entry jumps to its part of the thread. */
  topics: [
    { href: "#inicio", label: "Hola", preview: "Tito se presenta", time: "9:00" },
    { href: "#servicios", label: "Lo que hago", preview: "Doña Marta: nadie me encuentra en Google", time: "9:02" },
    { href: "#confianza", label: "Por qué confiar", preview: "Laura quiere pruebas", time: "9:10" },
    { href: "#proceso", label: "Cómo trabajo", preview: "4 notas de voz", time: "9:14" },
    { href: "#planes", label: "Planes", preview: "Camilo pide cotización", time: "9:20" },
    { href: "#preguntas", label: "Preguntas", preview: "Lo que más me preguntan", time: "9:25" },
  ] as readonly { href: string; label: string; preview: string; time: string }[],

  hero: {
    greeting: "Hola 👋 Soy Tito.",
    intro: "Hago páginas web, apps, asistentes de IA y sistemas a medida para negocios como el tuyo.",
    headline: ["Haz crecer", "tu negocio."],
    sticker: "Hecho en Bogotá",
    followUp: "He construido producto para Gametime, Fanatics y TaskRabbit. Ahora quiero ayudar a negocios de aquí. ¿Qué necesitas?",
    quickRepliesLabel: "Respuestas rápidas",
    quickReplies: [
      { label: "Necesito una página web", need: "web" },
      { label: "Quiero una app", need: "app" },
      { label: "Atender WhatsApp con IA", need: "ia" },
      { label: "Vender en línea", need: "tienda" },
      { label: "Algo a medida", need: "sistema" },
    ],
    card: {
      title: "Tito Agudelo",
      subtitle: "Ingeniero de software senior · Bogotá",
      stats: [
        { value: yearsExperience, label: "años en software" },
        { value: "2016", label: "en Toptal" },
        { value: "24 h", label: "para responderte" },
      ],
    },
    formCta: "Cuéntame tu proyecto",
  },

  problem: {
    person: "marta",
    messages: ["Tito, hago el mejor pan de Chía pero nadie me encuentra en Google 😩", "Y por WhatsApp no alcanzo a contestarle a todo el mundo."],
    reply: "Te entiendo, Doña Marta. No necesita más herramientas: necesita tecnología que trabaje por usted mientras hornea.",
    pillarsIntro: "Esto es lo que conecto para tu negocio:",
    pillars: [
      { title: "Presencia", detail: "Que te encuentren en Google y te recuerden.", color: "orange" },
      { title: "Ventas", detail: "Que te compren desde el celular, a cualquier hora.", color: "purple" },
      { title: "Atención", detail: "Que nadie se quede sin respuesta.", color: "sky" },
      { title: "Operación", detail: "Menos Excel, menos errores.", color: "green" },
      { title: "Crecimiento", detail: "Datos claros para decidir.", color: "pink" },
    ] as readonly { title: string; detail: string; color: AccentColor }[],
  },

  services: {
    person: "andres",
    question: "¿Y qué es lo que haces exactamente? 🤔",
    reply: "Todo esto 👇 Te mando ejemplos:",
    items: [
      { id: "web", visual: "web", title: "Páginas web", detail: "Rápidas, bonitas en el celular y listas para Google.", file: "pagina-web" },
      { id: "app", visual: "app", title: "Apps móviles", detail: "Pedidos, reservas o fidelización en Android y iPhone.", file: "app-movil" },
      { id: "ia", visual: "chat", title: "IA y WhatsApp", detail: "Un asistente que responde y toma pedidos 24/7.", file: "asistente-ia" },
      { id: "tienda", visual: "shop", title: "Tiendas en línea", detail: "Catálogo, carrito y pagos sin intermediarios.", file: "tienda-online" },
      { id: "sistemas", visual: "dashboard", title: "Sistemas a medida", detail: "Inventarios, CRM y paneles a tu manera.", file: "sistema-a-medida" },
    ] as readonly { id: string; visual: ServiceVisual; title: string; detail: string; file: string }[],
    audienceIntro: "Y trabajo con negocios como estos:",
    audience: [
      { icon: "store", title: "Restaurantes y comercios" },
      { icon: "health", title: "Salud y servicios" },
      { icon: "rocket", title: "Emprendedores" },
      { icon: "building", title: "Empresas establecidas" },
    ] as readonly { icon: "store" | "health" | "rocket" | "building"; title: string }[],
    reaction: "😮",
  },

  trust: {
    person: "laura",
    question: "Suena bien… pero ¿por qué debería confiar en ti?",
    reply: "Pregunta justa 🙌 Desde 2012 construyo software para empresas de Estados Unidos y Latinoamérica. Ese mismo nivel de calidad es el que recibe tu proyecto.",
    forwardedLabel: "Reenviado",
    clientsLabel: "Empresas y equipos con los que he trabajado",
    /**
     * logo: path under /public. Drop the official SVG/PNG there (e.g. public/logos/gametime.svg)
     * and set it here; while null, a neutral monogram tile is shown.
     */
    clients: [
      { name: "Gametime", logo: null },
      { name: "Fanatics", logo: null },
      { name: "TaskRabbit", logo: null },
      { name: "Google Fiber", logo: null },
      { name: "Toptal", logo: null },
      { name: "Huge", logo: null },
      { name: "ConsumerAffairs", logo: null },
      { name: "EPAM Systems", logo: null, monogram: "E" },
      { name: "Huckberry", logo: null },
    ] as readonly { readonly name: string; readonly logo: string | null; readonly monogram?: string }[],
    othersLabel: "y muchos otros clientes",
    reasons: [
      { title: "Experiencia comprobada", detail: `${yearsExperience} años en producción: web, apps e IA.` },
      { title: "Calidad verificada", detail: "Miembro de Toptal, la red de talento donde trabajo con clientes desde 2016." },
      { title: "Compromiso por escrito", detail: "Alcance, tiempos y precio acordados antes de empezar." },
    ],
    toptal: {
      label: "Ingeniero verificado en Toptal",
      detail: "Miembro de la red desde enero de 2016.",
      cta: "Ver mi perfil",
      url: "https://www.toptal.com/resume/tito-arturo-agudelo-florez",
      domain: "toptal.com",
    },
    reaction: "❤️",
  },

  process: {
    person: "andres",
    question: "Ok, me convenciste. ¿Cómo sería trabajar contigo?",
    reply: "Te lo explico en 4 notas de voz 🎙",
    steps: [
      { title: "Conversamos", detail: "Me cuentas tu negocio y qué quieres lograr. Sin costo.", duration: "0:28" },
      { title: "Propuesta", detail: "Alcance, tiempos y precio por escrito antes de empezar.", duration: "0:35" },
      { title: "Construcción", detail: "Avances que puedes ver y probar cada semana.", duration: "0:42" },
      { title: "Lanzamiento", detail: "Publicamos, te enseño a usarlo y quedo de soporte.", duration: "0:31" },
    ],
    transcriptLabel: "Transcripción",
    closing: "No empiezo preguntando de qué color quieres la página. Empiezo entendiendo qué necesita tu negocio para vender más.",
  },

  plans: {
    person: "camilo",
    question: "¿Y cuánto cuesta más o menos? 💸",
    reply: "Depende de lo que necesites. Te dejo los 3 planes con los que normalmente empiezo:",
    docLabel: "Cotización",
    note: "Precios en pesos colombianos. El valor final de tu proyecto siempre queda por escrito antes de empezar.",
    fromLabel: "Desde",
    quoteLabel: "Precio según tu proyecto",
    cta: "Quiero este plan",
    featuredLabel: "Más elegido",
    items: [
      {
        id: "presencia",
        name: "Presencia",
        forWho: "Para negocios que aún no tienen página o necesitan renovarla.",
        // TODO(tito): precio desde, p. ej. "$1.500.000".
        fromPrice: null,
        includes: ["Landing de una página", "Diseño adaptado al celular", "Botón de WhatsApp y Google Maps", "SEO básico y dominio configurado"],
      },
      {
        id: "negocio",
        name: "Negocio",
        forWho: "Para empresas que quieren vender o captar clientes en línea.",
        // TODO(tito): precio desde.
        fromPrice: null,
        includes: ["Sitio de varias secciones", "Administrador para editar contenido", "Catálogo o tienda", "Asistente de IA para preguntas frecuentes"],
        featured: true,
      },
      {
        id: "medida",
        name: "A la medida",
        forWho: "Para procesos propios: apps móviles, sistemas internos o integraciones.",
        // TODO(tito): precio desde.
        fromPrice: null,
        includes: ["App móvil o sistema web", "Integración con WhatsApp, pagos u otros sistemas", "Entregas por etapas", "Soporte y mejoras continuas"],
      },
    ] satisfies readonly NegocioPlan[],
  },

  faq: {
    intro: "Estas son las preguntas que más me hacen. Toca una para ver mi respuesta:",
    items: [
      { q: "¿Cuánto tarda una página web?", a: "Una landing suele estar lista en 1 a 2 semanas; un sitio con más secciones o tienda, entre 3 y 6 semanas. Una app o sistema a medida se entrega por etapas." },
      { q: "¿Podré cambiar textos y fotos yo mismo?", a: "Sí. En los planes con administrador puedes editar el contenido sin saber programar, y te enseño a usarlo." },
      { q: "¿Incluye dominio y hosting?", a: "Te ayudo a comprar el dominio y lo dejo configurado; el hosting y su costo quedan claros en la propuesta." },
      { q: "¿Qué pasa después de la entrega?", a: "Ofrezco soporte y mantenimiento mensual para que todo siga funcionando y mejorando." },
      { q: "¿Trabajas solo en Bogotá?", a: "Trabajo con negocios de todo Colombia. Casi todo se puede hacer por videollamada y WhatsApp; si estás en Bogotá o la Sabana, también podemos vernos." },
    ],
  },

  closing: {
    message: "¿Y tu negocio? Cuéntame qué necesitas y en menos de 24 horas te digo cómo lo resolvería y cuánto costaría.",
    cta: "Cuéntame tu proyecto",
    alt: "o escríbeme por WhatsApp",
  },

  /** Small UI strings used across the landing, form shell and chat primitives. */
  ui: {
    skipToContent: "Saltar al contenido",
    headerCtaShort: "Cotizar",
    sideCta: { time: "9:30 · tu turno", label: "Cuéntame de tu negocio" },
    sideIndexLabel: "Índice de la conversación",
    sectionsLabel: "Secciones",
    privacy: "Privacidad",
    privacyFull: "Política de tratamiento de datos",
    back: "← Volver",
    backLong: " a la conversación",
    composerLabel: "Escríbeme",
    composerWhatsapp: "Escribir por WhatsApp",
    contactCardSend: "Enviar mensaje",
    contactCardWhatsapp: "WhatsApp",
    servicesLabel: "Servicios",
    read: "Leído",
    reaction: "Reacción",
    voiceTranscript: "Ver transcripción",
    faqHint: "Toca para ver la respuesta",
    docMeta: "1 página · PDF",
    email: "Correo",
    location: "Bogotá, Colombia.",
  },

  footer: {
    title: "¿Hablamos?",
    servicesTitle: "Servicios",
    exploreTitle: "Explora",
    contactTitle: "Contacto",
  },

} as const;
