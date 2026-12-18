/** Copy for /contact. */
export const CONTACT_PAGE = {
  meta: {
    title: "Contact — hire a senior software engineer",
    description: "Contact Tito Agudelo about a full-time role, a contract or a project: React Native, web platforms and AI products, remote from Bogotá, Colombia.",
  },
  heading: "Let’s work together",
  lead: "Tell me about the role or the product. I work remotely from Bogotá and overlap US time zones.",
  linksLabel: "Direct links",
  links: { email: "Email", linkedin: "LinkedIn", whatsapp: "WhatsApp", resume: "Résumé (PDF)", github: "GitHub" },
  form: {
    label: "Send me a message",
    name: "Name",
    email: "Email",
    message: "Message",
    topicLegend: "What is it about? (optional)",
    topics: ["Full-time role", "Contract", "Project", "Just saying hi"],
    defaultSubject: "Website message",
    honeypot: "Leave this empty",
    submit: "Send message",
    sending: "Sending…",
    success: "Thanks — I’ll reply within 24 hours.",
    errors: {
      name: "Tell me your name.",
      email: "Enter a valid email address.",
      message: "Write a short message.",
      failed: "Your message could not be sent. What you typed is still here; try again or email me directly.",
      network: "No connection. Try again or email me directly.",
    },
  },
} as const;
