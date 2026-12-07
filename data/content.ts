// All text and links for the site live here.
// Edit this file to change copy without touching any component.

export const site = {
  name: "Elite Verse Agency",
  firstName: "Elite",
  lastName: "Verse",
  initials: "EV",
  tagline: "Software, web design, AI and growth",
  availability: "Now booking new projects",
  email: "eliteverseagency@gmail.com",
  address: "TechnoLab, DHA Phase1, Islamabad Pakistan",
  mapUrl:
    "https://www.google.com/maps/search/33.528872,+73.108083?entry=tts&g_ep=EgoyMDI2MDIwNC4wIPu8ASoASAFQAw%3D%3D&skid=b73c8fd5-60a6-4b45-9f10-b0f3cc08fb1e",
  url: "https://your-domain.com",
  seoTitle: "Elite Verse Agency | Software, Web Design, AI & Growth",
  seoDescription:
    "Elite Verse Agency builds custom software, high-converting websites and AI automations, and runs the outreach that fills your pipeline. It's our business to grow yours.",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export const socials = [
  { label: "Instagram", short: "IG", href: "https://www.instagram.com/eliteverseagency/" },
  { label: "LinkedIn", short: "IN", href: "https://www.linkedin.com/company/elite-verse-agency/" },
  { label: "Facebook", short: "FB", href: "https://www.facebook.com/people/Elite-Verse-Agency/61562747960704/" },
];

export const marqueeItems = [
  "Custom Software",
  "SaaS Development",
  "AI Automations & Workflows",
  "Web Design",
  "R&D",
  "Growth Strategy",
];

export const badgeText = "SOFTWARE • WEB DESIGN • AI AUTOMATION • GROWTH • ";

export const about = {
  heading: "A growth partner that builds, not just advises.",
  lead: "Elite Verse is a full-service digital agency. We design and build the software, websites and automations, then run the outreach that brings your next customers.",
  blocks: [
    {
      title: "Who we are",
      text: "A tight team of developers, designers and marketers working directly with founders and business owners in the US, the UK and beyond.",
    },
    {
      title: "How we work",
      text: "One team from first call to launch. No hand-offs, no jargon, and updates you can actually follow.",
    },
    {
      title: "What we do",
      text: "Custom software and SaaS, web design, AI automations and workflows, and business development that keeps your pipeline full.",
    },
  ],
  journeyTitle: "How we work with you",
  journey: [
    { title: "Discover", text: "We learn your business, your customers and what growth means for you." },
    { title: "Design", text: "A clear plan and a sharp design, agreed before we write a line of code." },
    { title: "Build", text: "Fast, clean development with regular demos so nothing surprises you." },
    { title: "Grow", text: "We launch, measure and keep improving, with outreach that brings in customers." },
  ],
};

// TODO: add or remove tools once your detailed document is shared.
export const expertise = {
  heading: "What we work with",
  intro:
    "Software, design, automation and growth, all under one roof.",
  groups: [
    {
      title: "Software development",
      text: "Custom software, SaaS products and internal tools built around how a business actually works.",
      tools: ["Custom software", "SaaS platforms", "Dashboards", "APIs and integrations"],
    },
    {
      title: "Web design",
      text: "Fast, modern websites and online stores designed to look sharp and convert visitors.",
      tools: ["Websites", "E-commerce", "Landing pages", "UI and UX design"],
    },
    {
      title: "AI and automation",
      text: "Automations and AI assistants that take repetitive work off your team's plate.",
      tools: ["Workflow automation", "AI assistants", "Integrations"],
    },
    {
      title: "Business development",
      text: "Outreach and client acquisition systems that keep the pipeline full.",
      tools: ["Lead generation", "Outreach", "Client acquisition"],
    },
    {
      title: "Research and growth",
      text: "Market research, product experiments and growth strategy that turn ideas into results.",
      tools: ["R&D", "Growth strategy", "Marketing"],
    },
  ],
};

// TODO: personalise these once your detailed document is shared.
export const experience = {
  heading: "What we offer",
  intro:
    "Years of working directly with local and international clients, from the first idea to a live product.",
  cards: {
    software: {
      title: "Software Development",
      text: "Custom software, SaaS products and internal tools built around how your business actually works.",
      tags: ["SaaS products", "Custom software", "Dashboards", "APIs"],
    },
    web: {
      title: "Web Design & Development",
      text: "Fast, responsive websites and online stores that look sharp and turn visitors into customers.",
      tags: ["Websites", "E-commerce", "Landing pages", "UI/UX"],
    },
    ai: {
      title: "AI & Automation",
      text: "AI automations and workflows that take repetitive work off your team's plate.",
      tags: ["Workflow automation", "AI assistants", "Integrations"],
    },
    bizdev: {
      title: "Business Development",
      text: "Outreach and client acquisition systems that keep the pipeline full.",
      tags: ["Lead generation", "Outreach", "Client acquisition"],
    },
    growth: {
      title: "Marketing & Growth",
      text: "Strategy, research and campaigns that turn visitors into customers and keep them coming.",
      tags: ["Growth strategy", "SEO", "Campaigns"],
    },
  },
};

export type Project = {
  slug: string;
  name: string;
  subtitle: string;
  location: string;
  description: string;
  tags: string[];
};

export const projectsSection = {
  heading: "Selected work",
  intro:
    "Real projects for real clients in the US, the UK and beyond. Hover a card to preview it, click to read more.",
};

// Videos and posters live in /public/projects/<slug>.mp4 and <slug>.jpg
export const projects: Project[] = [
  {
    slug: "quantum-edge",
    name: "Quantum Edge",
    subtitle: "Cold Calling & Outreach Tracker",
    location: "Custom web app",
    description:
      "Developed a custom outreach management system to track cold calls, manage leads, monitor follow-ups, and analyze sales performance through an intuitive dashboard.",
    tags: ["Custom dashboard", "Lead tracking", "Sales analytics"],
  },
  {
    slug: "technolab",
    name: "TechnoLab",
    subtitle: "Coworking Space",
    location: "Coworking website",
    description:
      "Developed a modern coworking space website featuring interactive workspace booking, pricing plans, floor mapping, and an AI-powered virtual assistant.",
    tags: ["Workspace booking", "Pricing plans", "Floor map", "AI assistant"],
  },
  {
    slug: "medixhub",
    name: "MedixHub",
    subtitle: "Healthcare Business Website",
    location: "United States",
    description:
      "Designed and developed a professional business website for a US-based healthcare company, focusing on service presentation, user experience, and brand credibility.",
    tags: ["Business website", "Healthcare", "UX design"],
  },
  {
    slug: "rodwealth",
    name: "Rodwealth Construction",
    subtitle: "Texas, USA",
    location: "Texas, USA",
    description:
      "Designed and developed a professional website for a Texas-based construction and real estate company, showcasing its services, projects, and expertise.",
    tags: ["Business website", "Construction", "Real estate"],
  },
  {
    slug: "sara-flipping-homes",
    name: "Sara Flipping Homes",
    subtitle: "Texas, USA",
    location: "Texas, USA",
    description:
      "Developed a modern website for a Texas-based home building and remodeling business, highlighting its renovation services, property transformations, and project portfolio.",
    tags: ["Business website", "Home remodeling", "Project portfolio"],
  },
  {
    slug: "inframe-kitchen",
    name: "Inframe Kitchen Company",
    subtitle: "Manchester, UK",
    location: "Manchester, UK",
    description:
      "Designed and developed a premium business website for a Manchester-based kitchen renovation company, showcasing its kitchen designs, remodeling services, and completed projects.",
    tags: ["Business website", "Kitchen design", "Remodeling"],
  },
];

export const process = {
  heading: "Our working process",
  intro:
    "A clear path from the first call to a live product, so you always know what happens next.",
  steps: [
    {
      title: "Discover",
      text: "We talk through your goals, audience and constraints so the project starts with the right problem.",
      output: "Clear scope",
    },
    {
      title: "Plan",
      text: "We map out the features, tech stack, milestones and timeline, so you know what happens and when.",
      output: "Roadmap and timeline",
    },
    {
      title: "Design",
      text: "Layouts and interactions are shaped around your brand and reviewed with you before any code.",
      output: "Approved designs",
    },
    {
      title: "Build",
      text: "Clean, fast, responsive development with regular updates and demos along the way.",
      output: "Working product",
    },
    {
      title: "Launch and grow",
      text: "Testing, deployment and handover, then ongoing support and improvements as the business grows.",
      output: "Live and supported",
    },
  ],
};

export const contact = {
  heading: "Let's build something great",
  intro:
    "Got a project or a goal in mind? Answer five quick questions and it lands straight in our inbox.",
  steps: [
    {
      id: "name",
      kind: "text",
      question: "First things first, what's your name?",
      placeholder: "Type your name",
    },
    {
      id: "intent",
      kind: "choice",
      question: "Nice to meet you, {name}. What can we help you with?",
      options: [
        "A website or web app",
        "Custom software or AI",
        "Marketing and growth",
        "Something else",
      ],
    },
    {
      id: "message",
      kind: "long",
      question: "Tell us a bit more",
      placeholder: "Your project, your goals, or whatever is on your mind...",
    },
    {
      id: "timeline",
      kind: "choice",
      question: "When would you like to get started?",
      options: [
        "As soon as possible",
        "Within a month",
        "In 1 to 3 months",
        "Just exploring",
      ],
    },
    {
      id: "email",
      kind: "email",
      question: "Last one. Where can we reach you?",
      placeholder: "you@company.com",
    },
  ],
} as const;

export type Client = {
  name: string;
  file: string;
  w: number;
  h: number;
  tone: "light" | "dark"; // background the original colors read best on
  mono: "silhouette" | "gray"; // how the logo looks before hover
};

export const clientsSection = {
  heading: "Trusted by growing brands",
  intro:
    "From startups to established companies, these are some of the teams we've built websites, software and systems for.",
};

// Logos live in /public/clients/<file>.png
export const clients: Client[] = [
  {
    "name": "Quantum Edge",
    "file": "quantum-edge",
    "w": 416,
    "h": 111,
    "tone": "dark",
    "mono": "silhouette"
  },
  {
    "name": "Sphinx Dynamics",
    "file": "sphinx-dynamics",
    "w": 416,
    "h": 95,
    "tone": "light",
    "mono": "silhouette"
  },
  {
    "name": "TechnoLab",
    "file": "technolab",
    "w": 375,
    "h": 80,
    "tone": "dark",
    "mono": "silhouette"
  },
  {
    "name": "MedixHub",
    "file": "medixhub",
    "w": 427,
    "h": 122,
    "tone": "light",
    "mono": "silhouette"
  },
  {
    "name": "Six Sense Technologies",
    "file": "six-sense",
    "w": 421,
    "h": 132,
    "tone": "light",
    "mono": "silhouette"
  },
  {
    "name": "Logitech Pakistan",
    "file": "logitech-pakistan",
    "w": 433,
    "h": 92,
    "tone": "dark",
    "mono": "silhouette"
  },
  {
    "name": "Rodwealth Construction",
    "file": "rodwealth",
    "w": 357,
    "h": 235,
    "tone": "light",
    "mono": "silhouette"
  },
  {
    "name": "Snubb",
    "file": "snubb",
    "w": 329,
    "h": 95,
    "tone": "dark",
    "mono": "silhouette"
  },
  {
    "name": "Cafe 74",
    "file": "cafe-74",
    "w": 230,
    "h": 230,
    "tone": "dark",
    "mono": "gray"
  },
  {
    "name": "Al Masar Interior",
    "file": "al-masar-interior",
    "w": 402,
    "h": 105,
    "tone": "light",
    "mono": "silhouette"
  },
  {
    "name": "12 Star Travel & Tours",
    "file": "twelve-star-travel",
    "w": 392,
    "h": 118,
    "tone": "dark",
    "mono": "silhouette"
  },
  {
    "name": "ZeroDust Cleaning Services",
    "file": "zerodust",
    "w": 331,
    "h": 82,
    "tone": "light",
    "mono": "silhouette"
  },
  {
    "name": "Book Aussie",
    "file": "book-aussie",
    "w": 386,
    "h": 87,
    "tone": "dark",
    "mono": "silhouette"
  },
  {
    "name": "Mehmanly",
    "file": "mehmanly",
    "w": 384,
    "h": 62,
    "tone": "light",
    "mono": "silhouette"
  }
];
