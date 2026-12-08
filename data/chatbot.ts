import { site, socials } from "@/data/content";

export type ChatLink = { label: string; href: string };

type Intent = {
  id: string;
  keys: string[];
  answer: string;
  links?: ChatLink[];
  chips?: string[];
};

const social = (name: string) =>
  socials.find((s) => s.label === name)?.href ?? "#";

export const contactLinks: ChatLink[] = [
  { label: "Email us", href: `mailto:${site.email}` },
  { label: "Instagram", href: social("Instagram") },
  { label: "LinkedIn", href: social("LinkedIn") },
  { label: "Facebook", href: social("Facebook") },
];

export const welcome = {
  text: "Hi there! I'm the Elite Verse assistant. Ask me about our services, our founder, where we work, or how to get started.",
  chips: [
    "What do you do?",
    "Our services",
    "Who is the founder?",
    "Where are you located?",
    "Contact us",
  ],
};

export const fallback = {
  text: `That one is a bit outside what I can answer here. Please email us at ${site.email} or message us on our socials, and our team will get back to you.`,
  links: contactLinks,
  chips: ["Our services", "Where do you operate?"],
};

// Order matters: on equal scores the earlier intent wins.
export const intents: Intent[] = [
  {
    id: "thanks",
    keys: ["thanks", "thank", "thx", "appreciate", "shukria"],
    answer: "You're welcome! Anything else you'd like to know?",
    chips: ["Our services", "Become a client"],
  },
  {
    id: "bye",
    keys: ["bye", "goodbye", "see you", "later"],
    answer: "Thanks for stopping by. We're here whenever you're ready to grow your business.",
  },
  {
    id: "greeting",
    keys: ["hi", "hello", "hey", "salam", "assalam", "good morning", "good evening", "good afternoon", "howdy"],
    answer: "Hello! Great to have you here. What would you like to know about Elite Verse?",
    chips: ["What do you do?", "Our services", "Who is the founder?"],
  },
  {
    id: "pricing",
    keys: ["price", "prices", "pricing", "cost", "costs", "how much", "rate", "rates", "budget", "charge", "fee", "fees", "package", "packages", "quote", "affordable", "cheap"],
    answer: "Every project is scoped around your goals, so pricing depends on what you need. Share a few details through the contact form or email us, and we'll come back with a clear quote.",
    links: [
      { label: "Become a Client", href: "#contact" },
      { label: "Email us", href: `mailto:${site.email}` },
    ],
    chips: ["How long does a project take?", "What is your process?"],
  },
  {
    id: "timeline",
    keys: ["how long", "timeline", "deadline", "turnaround", "delivery time", "how fast", "how quickly", "duration", "how soon"],
    answer: "Timelines depend on the scope. A focused website moves faster than a custom software build, and we confirm a clear timeline with you after the discovery step.",
    links: [{ label: "Become a Client", href: "#contact" }],
    chips: ["What is your process?", "Pricing"],
  },
  {
    id: "start",
    keys: ["hire", "become a client", "start a project", "get started", "start", "book", "consultation", "work with you", "work with us", "proposal", "new project", "meeting", "call"],
    answer: "Great, we'd love to hear about your project! Use the short form in the Contact section, or email us directly. We read every message and reply by email.",
    links: [
      { label: "Become a Client", href: "#contact" },
      { label: "Email us", href: `mailto:${site.email}` },
    ],
    chips: ["Pricing", "What is your process?"],
  },
  {
    id: "founder",
    keys: ["founder", "owner", "ceo", "who started", "who runs", "who is behind", "who made", "who built", "shaheer", "aamir", "team", "leader", "behind elite verse"],
    answer: "Elite Verse was founded by Shaheer Aamir, a software developer and entrepreneur from Pakistan. He started in web design, then grew into custom software, AI automation and business development, working with local businesses and international clients. He handles the product, the build and the growth side, so nothing gets lost between roles.",
    links: [
      { label: "LinkedIn", href: social("LinkedIn") },
    ],
    chips: ["Our services", "Where do you operate?"],
  },
  {
    id: "location",
    keys: ["where are you", "located", "location", "address", "office", "based", "find you", "visit", "map", "directions", "islamabad", "dha", "technolab", "headquarter", "hq"],
    answer: `We're based at ${site.address}.`,
    links: [{ label: "Open in Google Maps", href: site.mapUrl }],
    chips: ["Where do you operate?", "Contact us"],
  },
  {
    id: "regions",
    keys: ["operate", "operation", "countries", "country", "where do you work", "work in", "international", "global", "abroad", "overseas", "usa", "america", "united states", "australia", "australian", "pakistan", "pakistani", "worldwide", "remote", "time zone", "timezone"],
    answer: "We operate in Pakistan, Australia and the USA, and we work with clients remotely across time zones. Our home base is TechnoLab in Islamabad, Pakistan.",
    links: [{ label: "Open in Google Maps", href: site.mapUrl }],
    chips: ["Our services", "Become a client"],
  },
  {
    id: "contact",
    keys: ["contact", "email", "mail", "reach", "phone", "whatsapp", "social", "socials", "instagram", "linkedin", "facebook", "get in touch", "dm", "message you", "talk to"],
    answer: `You can reach us at ${site.email}, or message us on our socials. We read everything and reply as soon as we can.`,
    links: contactLinks,
    chips: ["Become a client", "Where are you located?"],
  },
  {
    id: "process",
    keys: ["process", "steps", "how do you work", "how does it work", "methodology", "approach", "stages", "workflow of"],
    answer: "Our process has five steps:\n• Discover: we learn your business and goals\n• Plan: we map out the scope and the simplest path to results\n• Design: a sharp design you approve before we build\n• Build: fast, clean development with regular updates\n• Launch and grow: we go live, measure and keep improving",
    chips: ["Pricing", "How long does a project take?"],
  },
  {
    id: "work",
    keys: ["portfolio", "projects", "project examples", "our work", "your work", "clients", "case study", "case studies", "examples", "previous work", "past work", "reference", "references", "customers"],
    answer: "We've built for clients in Pakistan, the USA and beyond. Recent work includes a cold calling and outreach tracker for Quantum Edge, a coworking platform for TechnoLab, a healthcare website for MedixHub, and sites for Rodwealth Construction and Sara Flipping Homes. Scroll to the Work section to see them.",
    links: [{ label: "See our work", href: "#work" }],
    chips: ["Our services", "Become a client"],
  },
  {
    id: "software",
    keys: ["software", "saas", "dashboard", "dashboards", "apps", "mobile", "api", "apis", "integration", "integrations", "crm", "internal tool", "internal tools", "platform", "platforms", "custom software"],
    answer: "Software development: we build custom software, SaaS products, dashboards, APIs and internal tools around how your business actually works.",
    links: [{ label: "See our services", href: "#services" }],
    chips: ["Web design", "AI and automation", "Become a client"],
  },
  {
    id: "web",
    keys: ["website", "websites", "web design", "web development", "ecommerce", "e-commerce", "online store", "store", "shop", "landing page", "landing pages", "wordpress", "woocommerce", "ui", "ux", "redesign", "web"],
    answer: "Web design and development: fast, modern websites and online stores, landing pages and UI/UX design, all built to look sharp and turn visitors into customers.",
    links: [{ label: "See our work", href: "#work" }],
    chips: ["Software development", "Pricing", "Become a client"],
  },
  {
    id: "ai",
    keys: ["ai", "automation", "automations", "automate", "chatbot", "chatbots", "artificial intelligence", "workflow", "workflows", "assistant", "assistants", "gpt", "zapier", "n8n"],
    answer: "AI and automation: we build automations and AI assistants that take repetitive work off your team's plate, from lead handling and follow-ups to custom workflows and integrations.",
    links: [{ label: "See our services", href: "#services" }],
    chips: ["Business development", "Pricing", "Become a client"],
  },
  {
    id: "bd",
    keys: ["business development", "lead generation", "leads", "lead", "outreach", "cold", "client acquisition", "pipeline", "sales", "prospecting", "customers for me"],
    answer: "Business development: we run outreach and client acquisition systems that keep your pipeline full, so you spend time talking to the right prospects.",
    links: [{ label: "Become a Client", href: "#contact" }],
    chips: ["Marketing and growth", "Pricing"],
  },
  {
    id: "growth",
    keys: ["marketing", "growth", "seo", "research", "r&d", "strategy", "experiments", "advertising", "ads", "branding"],
    answer: "Marketing and growth: market research, product experiments and growth strategy that turn good ideas into results. It's our business to grow yours.",
    chips: ["Our services", "Become a client"],
  },
  {
    id: "availability",
    keys: ["available", "availability", "booking", "taking", "capacity", "busy", "open for"],
    answer: "Yes, we're currently booking new projects. Tell us what you have in mind and we'll take it from there.",
    links: [{ label: "Become a Client", href: "#contact" }],
  },
  {
    id: "services",
    keys: ["service", "services", "offer", "what can you", "what else", "do you build", "help with", "specialize", "specialise", "expertise", "capabilities", "provide"],
    answer: "We offer five core services:\n• Software development\n• Web design and development\n• AI and automation\n• Business development\n• Marketing and growth\nTap one below to learn more.",
    chips: ["Software development", "Web design", "AI and automation", "Business development", "Marketing and growth"],
  },
  {
    id: "about",
    keys: ["what do you do", "what does your agency", "what does elite verse", "about us", "about you", "about elite verse", "about the agency", "about your agency", "who are you", "what is elite verse", "elite verse", "company", "agency"],
    answer: "Elite Verse Agency is a digital agency. We build custom software, high-converting websites and AI automations, and we run the outreach that fills your pipeline. It's our business to grow yours.",
    chips: ["Our services", "Who is the founder?", "Where do you operate?"],
  },
];

const normalize = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9&'\-\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export function getReply(input: string) {
  const text = normalize(input);
  const padded = ` ${text} `;
  const words = text.split(" ");

  let best: Intent | null = null;
  let bestScore = 0;

  for (const intent of intents) {
    let score = 0;
    for (const key of intent.keys) {
      if (key.includes(" ")) {
        if (padded.includes(` ${key} `) || padded.includes(` ${key}`)) score += 3;
      } else if (key.length < 4) {
        if (words.includes(key)) score += 2;
      } else if (words.some((w) => w === key || w.startsWith(key))) {
        score += 2;
      }
    }
    if (score > bestScore) {
      best = intent;
      bestScore = score;
    }
  }

  if (!best) return fallback;
  return { text: best.answer, links: best.links, chips: best.chips };
}
