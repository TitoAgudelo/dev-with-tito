/**
 * Options for the project request form on work.tito.website.
 * Values (ids) are stored in the database; labels are what clients see.
 * Change labels freely; change ids only together with existing data.
 */

export interface Option {
  readonly id: string;
  readonly label: string;
}

export const NEED_OPTIONS = [
  { id: "web", label: "Página web" },
  { id: "app", label: "App móvil" },
  { id: "ia", label: "Asistente IA / WhatsApp" },
  { id: "sistema", label: "Sistema a medida" },
  { id: "tienda", label: "Tienda en línea" },
  { id: "no_seguro", label: "No estoy seguro" },
] as const satisfies readonly Option[];

export const TIMELINE_OPTIONS = [
  { id: "pronto", label: "Lo antes posible" },
  { id: "1_3_meses", label: "En 1 a 3 meses" },
  { id: "explorando", label: "Solo estoy explorando" },
] as const satisfies readonly Option[];

/**
 * Budget ranges in COP; they bracket the plan prices in content/negocios.ts.
 */
export const BUDGET_OPTIONS = [
  { id: "menos_2m", label: "Hasta $2 millones" },
  { id: "2_5m", label: "$2 a $5 millones" },
  { id: "5_12m", label: "$5 a $12 millones" },
  { id: "mas_12m", label: "Más de $12 millones" },
  { id: "no_se", label: "Aún no lo sé" },
] as const satisfies readonly Option[];

/**
 * Shown under the budget step so expectations are clear before submitting.
 * Keep in sync with the "Presencia" plan price. null hides the line.
 */
export const WEB_MINIMUM_NOTE: string | null = "Las páginas web empiezan desde $1.500.000.";

export const SECTOR_OPTIONS = [
  { id: "comida", label: "Restaurante / comida" },
  { id: "salud", label: "Salud" },
  { id: "comercio", label: "Comercio / tienda" },
  { id: "servicios", label: "Servicios profesionales" },
  { id: "educacion", label: "Educación" },
  { id: "construccion", label: "Construcción / inmobiliaria" },
  { id: "transporte", label: "Transporte / logística" },
  { id: "otro", label: "Otro" },
] as const satisfies readonly Option[];

/** The six steps of the form. */
export const FORM_STEPS = [
  { title: "¿Qué necesitas?", hint: "Puedes elegir varias opciones." },
  { title: "Cuéntame qué quieres lograr", hint: "Una o dos frases bastan." },
  { title: "¿Para cuándo lo necesitas?", hint: "Si tienes una fecha en mente, agrégala." },
  { title: "¿Qué presupuesto tienes en mente?", hint: "Es aproximado; me ayuda a proponerte lo que mejor encaja." },
  { title: "Sobre tu negocio", hint: "Opcional, pero me ayuda a llegar preparado." },
  { title: "¿Cómo te contacto?", hint: "Te escribo por WhatsApp en menos de 24 horas." },
] as const;

/** Needs pre-selected by `/solicitud?plan=<id>` (ids from the plans in content/negocios.ts). */
export const PLAN_TO_NEEDS: Readonly<Record<string, readonly string[]>> = {
  presencia: ["web"],
  negocio: ["web", "ia"],
  medida: ["sistema"],
};

/** Form labels, validation messages and the success screen. */
export const FORM_COPY = {
  stepOf: (step: number, total: number) => `Paso ${step} de ${total}`,
  descriptionPlaceholder: "Ej.: Quiero que mis clientes puedan hacer pedidos desde el celular y que me lleguen por WhatsApp.",
  optional: "(opcional)",
  dateLabel: "Fecha ideal de lanzamiento",
  businessLabel: "Nombre del negocio",
  sectorLabel: "Sector",
  nameLabel: "Tu nombre",
  whatsappLabel: "WhatsApp",
  whatsappPlaceholder: "300 123 4567",
  emailLabel: "Correo",
  consentBefore: "Autorizo el tratamiento de mis datos para responder esta solicitud, según la",
  consentLink: "política de tratamiento de datos",
  honeypotLabel: "No llenar",
  back: "Atrás",
  next: "Continuar",
  send: "Enviar solicitud",
  sending: "Enviando…",
  errors: {
    needs: "Elige al menos una opción.",
    description: "Cuéntame un poco más.",
    choose: "Elige una opción.",
    budget: "Elige un rango, o \"Aún no lo sé\".",
    name: "Escribe tu nombre.",
    whatsapp: "Revisa tu número de WhatsApp.",
    email: "Revisa tu correo.",
    consent: "Necesito tu autorización para el tratamiento de datos.",
    server: "No pude enviar tu solicitud. Intenta de nuevo.",
    network: "Sin conexión. Intenta de nuevo o escríbeme por WhatsApp.",
  },
  success: {
    title: (firstName: string) => `¡Listo, ${firstName}!`,
    body: "Recibí tu solicitud. Te escribo por WhatsApp en menos de 24 horas para conversar sobre tu proyecto.",
    whatsapp: "Escribirme ya por WhatsApp",
    home: "Volver al inicio",
    whatsappMessage: (name: string) => `Hola Tito, soy ${name} y acabo de enviarte una solicitud desde tu página.`,
  },
} as const;

/** Intro screen shown before the form. */
export const INTRO_COPY = {
  pill: "Cotiza tu proyecto",
  title: "Tu proyecto a tiempo y dentro del presupuesto",
  lead: "Responde 6 preguntas rápidas (unos 2 minutos) y te envío una propuesta clara: qué haremos, cuándo y cuánto cuesta.",
  start: "Empezar",
  points: [
    { id: "alcance", title: "Alcance claro", detail: "Definimos juntos qué incluye y qué no, antes de escribir una línea de código." },
    { id: "cronograma", title: "Cronograma por semanas", detail: "Sabes qué se entrega cada semana y cuándo sale a producción." },
    { id: "presupuesto", title: "Precio por escrito", detail: "Un valor acordado desde el inicio. Sin cobros sorpresa al final." },
    { id: "avances", title: "Avances que puedes ver", detail: "Un enlace de prueba que se actualiza para que revises y opines." },
    { id: "soporte", title: "Soporte después del lanzamiento", detail: "Te enseño a usarlo y sigo disponible para ajustes y mejoras." },
  ],
  states: { done: "Listo", doing: "En curso", todo: "Pendiente" },
} as const;

/** Bump when the privacy policy text changes; stored with each consent. */
export const CONSENT_VERSION = "2026-12-10";

export function optionLabel(options: readonly Option[], id: string | null | undefined): string {
  if (!id) return "—";
  return options.find((option) => option.id === id)?.label ?? id;
}
