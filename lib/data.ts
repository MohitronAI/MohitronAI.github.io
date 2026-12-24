export const profile = {
  name: "Mohit Nagarkar",
  shortName: "Mohit",
  role: "Full-stack & AI engineer",
  email: "mohitnagarkar2005@gmail.com",
  github: "https://github.com/MohitronAI",
  linkedin: "https://www.linkedin.com/in/mohit-nagarkar/",
  location: "Pune, India",
  // Placeholder lines — replace when Mohit provides final copy.
  intro:
    "Full-stack & AI engineer in Pune. Interfaces, systems and intelligence built end to end.",
  aboutLead:
    "Full-stack and AI engineer building interfaces, systems and intelligence end to end.",
  aboutBody: [
    "Placeholder — add your story here. I work across the web stack and applied AI, from interfaces people touch to the models and services behind them.",
    "Placeholder — add what you care about, how you work and what kinds of problems you like to solve.",
    "Currently studying Electronics & Telecommunication Engineering at SPPU and leading finance teams while shipping projects on the side.",
  ],
  replies: "Placeholder — within two working days",
  booking: "Open to projects and collaborations",
};

export type DesktopIconId = "work" | "about" | "services" | "journal" | "contact" | "cv";

export const desktopIcons: Array<{
  id: DesktopIconId;
  label: string;
  href: string;
  aria: string;
}> = [
  { id: "work", label: "Work", href: "/work", aria: "Open Work" },
  { id: "about", label: "About me", href: "/about", aria: "Open About me" },
  { id: "services", label: "Services", href: "/services", aria: "Open Services" },
  { id: "journal", label: "Journal", href: "/journal", aria: "Open Journal" },
  { id: "contact", label: "Contact", href: "/contact", aria: "Open Contact" },
  { id: "cv", label: "CV", href: "/cv", aria: "Open CV" },
];

export const skills = {
  languages: ["JavaScript (ES6+)", "TypeScript", "Python", "Java", "C++", "SQL"],
  frontend: ["React.js", "Next.js", "Vite", "HTML5", "CSS3", "Responsive design"],
  backend: ["Node.js", "Express.js", "FastAPI", "REST APIs", "JWT", "OAuth", "bcrypt", "RBAC"],
  databases: ["PostgreSQL", "MongoDB", "MySQL", "SQLite"],
  ai: ["OpenCV", "YOLO", "PyTorch", "PaddleOCR", "Faster-Whisper", "Gemini API", "LLM APIs"],
  cloud: ["AWS", "Docker", "Linux", "Vercel", "Render", "Git", "GitHub", "Postman"],
};

export type Project = {
  id: string;
  title: string;
  kind: string;
  year: string;
  href: string;
  note: string;
  glyph: "agreement" | "vision" | "green" | "generic";
};

export const projects: Project[] = [
  {
    id: "P-01",
    title: "DAgreement",
    kind: "Digital agreement & e-signature tracker",
    year: "2026",
    href: "https://d-aagreement.vercel.app/",
    note: "Live build · Vercel",
    glyph: "agreement",
  },
  {
    id: "P-02",
    title: "VisionGuide",
    kind: "AI wearable vision assistance system",
    year: "2026",
    href: "https://github.com/MohitronAI/VisionGuide",
    note: "Open source · GitHub",
    glyph: "vision",
  },
  {
    id: "P-03",
    title: "Green Model Advisor",
    kind: "Carbon-aware LLM orchestration",
    year: "2025",
    href: "#contact",
    note: "Case study · details on request",
    glyph: "green",
  },
  {
    id: "P-04",
    title: "Project 04",
    kind: "Placeholder — project details to be added",
    year: "TBA",
    href: "#contact",
    note: "Placeholder",
    glyph: "generic",
  },
  {
    id: "P-05",
    title: "Project 05",
    kind: "Placeholder — project details to be added",
    year: "TBA",
    href: "#contact",
    note: "Placeholder",
    glyph: "generic",
  },
];

export const services = [
  {
    title: "Web apps",
    description:
      "Full-stack products designed and built end to end, quick on a phone and easy to maintain.",
    price: "Placeholder — pricing to be added",
    duration: "Placeholder — timeline to be added",
    deliverables: [
      "React / Next.js front end",
      "Node.js or FastAPI back end",
      "REST APIs & authentication",
      "Deployment on Vercel or Render",
    ],
    cta: "Book a web app",
  },
  {
    title: "AI systems",
    description:
      "Applied AI pipelines: computer vision, document reading, speech and LLM integrations.",
    price: "Placeholder — pricing to be added",
    duration: "Placeholder — timeline to be added",
    deliverables: [
      "OpenCV / YOLO / PyTorch models",
      "PaddleOCR & Faster-Whisper pipelines",
      "Gemini & LLM API integration",
      "Evaluation and handover notes",
    ],
    cta: "Book an AI system",
  },
  {
    title: "Cloud & DevOps",
    description:
      "Containerised services, CI pipelines and practical production setups on Linux and AWS.",
    price: "Placeholder — pricing to be added",
    duration: "Placeholder — timeline to be added",
    deliverables: [
      "Docker containers & compose",
      "Linux server setup",
      "AWS / Vercel / Render deploys",
      "Git workflow & documentation",
    ],
    cta: "Book cloud setup",
  },
  {
    title: "Code review",
    description:
      "A focused pass over an existing codebase with clear notes on bugs, security and structure.",
    price: "Placeholder — pricing to be added",
    duration: "Placeholder — timeline to be added",
    deliverables: [
      "Architecture & API review",
      "Auth / RBAC checks",
      "Performance summary",
      "Prioritised fix list",
    ],
    cta: "Book a review",
  },
];

export const processSteps = [
  {
    title: "Brief",
    timing: "Placeholder",
    detail:
      "Placeholder — a short call or message about what you want to build, who it is for and what has to exist by when.",
    youGet: "Placeholder — a one-page plan and a fixed scope.",
  },
  {
    title: "Design",
    timing: "Placeholder",
    detail:
      "Placeholder — wireframes, screen flows and a visual direction agreed before any heavy build begins.",
    youGet: "Placeholder — clickable screens and a shared component list.",
  },
  {
    title: "Build",
    timing: "Placeholder",
    detail:
      "Placeholder — front end, back end, APIs and AI pieces implemented in clear, reviewable increments.",
    youGet: "Placeholder — a running preview you can test as it grows.",
  },
  {
    title: "Ship",
    timing: "Placeholder",
    detail:
      "Placeholder — production deploy, smoke checks and a short handover so you can run it yourself.",
    youGet: "Placeholder — live URL, repository access and handover notes.",
  },
];

export const journalEntries = [
  {
    date: "Placeholder",
    title: "Placeholder — first journal entry",
    excerpt: "Placeholder — a short note about building for the web.",
    tag: "Web",
  },
  {
    date: "Placeholder",
    title: "Placeholder — second journal entry",
    excerpt: "Placeholder — notes from an applied AI build.",
    tag: "AI",
  },
  {
    date: "Placeholder",
    title: "Placeholder — third journal entry",
    excerpt: "Placeholder — what I learnt shipping a full-stack product.",
    tag: "Process",
  },
  {
    date: "Placeholder",
    title: "Placeholder — fourth journal entry",
    excerpt: "Placeholder — tools and workflows I keep coming back to.",
    tag: "Tools",
  },
  {
    date: "Placeholder",
    title: "Placeholder — fifth journal entry",
    excerpt: "Placeholder — behind the scenes on a student project.",
    tag: "Notes",
  },
];

export const leadership = [
  { role: "Finance Head", org: "Departmental Forum, GP Nagpur", period: "2022 – 2024" },
  { role: "Finance Head", org: "ECESA, APCOER Pune", period: "2024 – Present" },
];

export const education = [
  {
    degree: "B.E., Electronics & Telecommunication Engineering",
    school: "Savitribai Phule Pune University (SPPU)",
    period: "2024 – 2027 (Expected)",
    year: "2027",
  },
  {
    degree: "Diploma in Information Technology",
    school: "Government Polytechnic, Nagpur",
    period: "2021 – 2024",
    year: "2024",
  },
];

export const certification = {
  title: "DevOps Engineering with AI: Planning to Production",
  issuer: "GeeksforGeeks",
  href: "https://media.geeksforgeeks.org/courses/certificates/674f970d509b8f4478b79a28ef0be590.pdf",
};

export const timeline = [
  { year: "2021", text: "Diploma in Information Technology, Government Polytechnic, Nagpur." },
  { year: "2022", text: "Finance Head, Departmental Forum, GP Nagpur." },
  { year: "2024", text: "Started B.E. at SPPU; Finance Head, ECESA, APCOER Pune." },
  { year: "2025", text: "DevOps Engineering with AI certification, GeeksforGeeks." },
  { year: "2026", text: "Shipping DAgreement, VisionGuide and Green Model Advisor." },
];

export const aboutFacts = [
  { label: "Based in", value: profile.location },
  { label: "Working since", value: "Placeholder — add start year" },
  { label: "Languages", value: "Placeholder — add spoken languages" },
  { label: "Focus", value: "Full-stack web & applied AI" },
  { label: "Replies", value: "Placeholder — add reply time" },
];

export const kindWords = [
  {
    from: "Placeholder",
    org: "Placeholder — client or collaborator",
    text: "Placeholder — a short note about working together will go here.",
  },
  {
    from: "Placeholder",
    org: "Placeholder — client or collaborator",
    text: "Placeholder — a second note will go here.",
  },
];
