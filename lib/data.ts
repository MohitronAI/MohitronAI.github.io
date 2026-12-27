export const profile = {
  name: "Mohit Nagarkar",
  shortName: "Mohit",
  role: "AI/ML Engineer & Backend Developer",
  email: "mohitnagarkar2005@gmail.com",
  github: "https://github.com/MohitronAI",
  linkedin: "https://www.linkedin.com/in/mohit-nagarkar/",
  location: "Pune, India",
  intro:
    "AI/ML Engineer & Backend Developer in Pune. I build practical AI-powered applications, backend systems and the interfaces that connect them.",
  replies: "Send a message using the form or email directly.",
  booking: "Open to projects and collaborations",
};

export const masterResume = {
  href: "/downloads/Mohit_Nagarkar_Master_Resume.pdf",
  filename: "Mohit_Nagarkar_Master_Resume.pdf",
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

export type SkillCategory = {
  id: string;
  number: string;
  title: string;
  primary?: boolean;
  items: readonly string[];
};

export const skillCategories: readonly SkillCategory[] = [
  {
    id: "ai-ml",
    number: "01",
    title: "AI / ML",
    primary: true,
    items: [
      "Artificial Intelligence",
      "Machine Learning",
      "Generative AI",
      "LLMs",
      "Agentic AI and AI Agents",
      "RAG",
      "Computer Vision",
      "Intelligent Automation",
      "OpenCV",
      "YOLO",
      "PyTorch",
      "Faster-Whisper",
      "Gemini API",
    ],
  },
  {
    id: "backend",
    number: "02",
    title: "Backend Development",
    items: ["Python", "Node.js", "Express.js", "FastAPI", "Django", "Flask", "Backend Architecture"],
  },
  {
    id: "frontend",
    number: "03",
    title: "Frontend Development",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React.js", "Next.js"],
  },
  {
    id: "api",
    number: "04",
    title: "API & Integration",
    items: [
      "REST APIs",
      "API Integration",
      "Authentication",
      "Authorization",
      "Third-party API Integration",
    ],
  },
  {
    id: "databases",
    number: "05",
    title: "Databases",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Firebase",
      "Firebase Realtime Database",
      "SQLite",
    ],
  },
  {
    id: "tools",
    number: "06",
    title: "Tools & Platforms",
    items: ["Git", "GitHub", "VS Code", "Postman", "Linux", "Figma", "Arduino IDE"],
  },
];

type ProjectImage = {
  src: string;
  alt: string;
};

type ProjectExternalUrl = `https://${string}` | `http://${string}`;

export type Project = {
  id: string;
  slug: string;
  title: string;
  year?: number;
  category?: string;
  shortDescription?: string;
  status?: "in-development" | "released" | "archived";
  glyph: "agreement" | "vision" | "green" | "generic";
  gallery?: {
    cover?: ProjectImage;
    featuredOrder?: number;
  };
  caseStudy?: {
    overview?: string;
    problem?: string;
    solution?: string;
    keyFeatures?: readonly string[];
    technologyStack?: readonly string[];
    architecture?: string;
    developmentProcess?: string;
    challenges?: readonly string[];
    outcomes?: readonly string[];
    screenshots?: readonly ProjectImage[];
  };
  links?: {
    repository?: ProjectExternalUrl;
    liveDemo?: ProjectExternalUrl;
    documentation?: ProjectExternalUrl;
    demoVideo?: ProjectExternalUrl;
  };
};

export const projects: readonly Project[] = [
  {
    id: "P-01",
    slug: "dagreement",
    title: "DAgreement",
    shortDescription: "Digital agreement & e-signature tracker",
    year: 2026,
    category: "Full-Stack Web App",
    status: "released",
    glyph: "agreement",
    gallery: {
      cover: {
        src: "/covers/dagreement.webp",
        alt: "Editorial cover for DAgreement: overlapping paper folios, a sweeping ink stroke and a terracotta seal",
      },
    },
    links: {
      repository: "https://github.com/MohitronAI/DAgreement",
      liveDemo: "https://d-aagreement.vercel.app/",
    },
    caseStudy: {
      overview: "A full-stack application for managing digital agreements, collecting electronic signatures, and tracking the complete agreement lifecycle.",
      problem: "Managing agreements digitally often lacks transparent tracking, secure signature verification, automated multi-channel notifications, and audit-ready document generation.",
      solution: "A robust client-server application offering user authentication (Google OAuth / JWT), secure agreement drafting, PDF generation, automated delivery via multiple email providers, and real-time status tracking.",
      keyFeatures: [
        "Agreement Creation & Drafting with custom recipient routing",
        "Secure Electronic Signatures and digital consent collection",
        "Automated PDF Generation using PDFKit for audit-ready records",
        "Multi-Provider Email Dispatch via Brevo, SendGrid, Mailgun, Resend, and Nodemailer",
        "Real-time Lifecycle Status Tracking (Draft, Sent, Signed, Completed)"
      ],
      technologyStack: [
        "React 18", "TypeScript", "Vite", "Node.js", "Express", "PostgreSQL", "SQLite", "Google Auth", "PDFKit", "Brevo / SendGrid"
      ],
      architecture: "Client-server architecture where a Vite/React SPA communicates via REST APIs with an Express backend connected to PostgreSQL/SQLite databases and external email/PDF services.",
      developmentProcess: "Primary developer across planning, implementation, and integration.",
      challenges: [
        "Ensuring reliable multi-channel email delivery fallback across different provider APIs",
        "Managing robust agreement state transitions across multi-party signing workflows"
      ],
      outcomes: [
        "Functional portfolio/demo application. Further security verification and hardening are required before confidential or legally consequential use."
      ],
    },
  },
  {
    id: "P-02",
    slug: "visionguide",
    title: "VisionGuide",
    shortDescription: "AI computer vision assistance system",
    year: 2026,
    category: "AI & Computer Vision",
    status: "in-development",
    glyph: "vision",
    gallery: {
      cover: {
        src: "/covers/visionguide.webp",
        alt: "Editorial cover for VisionGuide: concentric optical aperture, directional light wedge and amber crescent",
      },
    },
    links: {
      repository: "https://github.com/MohitronAI/VisionGuide",
    },
    caseStudy: {
      overview: "An AI-powered desktop/laptop computer vision assistance prototype designed to help users perceive surroundings through real-time object detection and natural-language voice interaction. Wearable hardware is an intended direction, not an implemented prototype.",
      problem: "Real-time visual assistance requires low-latency computer vision processing and intuitive voice interaction without cumbersome software setups.",
      solution: "A Python-based desktop/laptop prototype architecture integrating OpenCV webcam adapters, Ultralytics YOLO object detection models, PyTorch acceleration, Faster-Whisper, and Google GenAI / OpenAI APIs.",
      keyFeatures: [
        "Stable video frame ingestion via OpenCV camera adapter implementing standardized Camera protocol",
        "Real-time object detection and scene analysis powered by Ultralytics YOLO and PyTorch",
        "Speech-to-text audio command processing using Faster-Whisper and SoundDevice",
        "Contextual natural-language audio feedback via Google GenAI and OpenAI integrations"
      ],
      technologyStack: [
        "Python 3.10+", "OpenCV", "Ultralytics YOLO", "PyTorch", "Faster-Whisper", "Google GenAI SDK", "OpenAI SDK", "SoundDevice"
      ],
      architecture: "Modular Python package separating hardware-independent protocols, camera managers, frame queues, AI detection pipelines, and speech/audio interfaces.",
      developmentProcess: "Primary developer across planning, implementation, and integration of the desktop prototype pipeline.",
      challenges: [
        "Minimizing camera stream latency and stabilizing frame capture rates on varying hardware setups"
      ],
      outcomes: [
        "Current work focuses on desktop/laptop camera stability, response latency and natural-language commands; wearable hardware remains a planned direction."
      ],
    },
  },
  {
    id: "P-03",
    slug: "green-model-advisor",
    title: "Green Model Advisor",
    shortDescription: "Carbon-aware LLM orchestration",
    year: 2025,
    category: "Full-Stack AI & Sustainability",
    status: "released",
    glyph: "green",
    gallery: {
      cover: {
        src: "/covers/green-model-advisor.webp",
        alt: "Editorial cover for Green Model Advisor: layered sage terrain strata beneath a pale balanced orb",
      },
    },
    links: {
      repository: "https://github.com/cokefloat07/final-techM-EDAI",
    },
    caseStudy: {
      overview: "A full-stack platform that automatically selects the best-performing AI models while monitoring carbon footprint and energy consumption in real time.",
      problem: "Large Language Model inference incurs significant energy consumption and carbon footprints, yet applications rarely factor carbon impact into model selection.",
      solution: "A FastAPI and React platform that benchmarks LLMs (Google Gemini, Mistral, NVIDIA Qwen) across accuracy and performance while tracking local compute emissions with CodeCarbon during execution workflows. Remote API benchmarking is not presented as direct measurement of a remote provider's physical energy consumption.",
      keyFeatures: [
        "Multi-model LLM benchmarking across Google Gemini, Mistral, and NVIDIA Qwen",
        "Carbon footprint and energy tracking in execution workflows using CodeCarbon",
        "Intelligent auto-selection algorithm balancing accuracy and carbon-emission signals",
        "Interactive dashboard for performance visualization and code quality metrics"
      ],
      technologyStack: [
        "React", "Vite", "FastAPI 0.109", "Uvicorn", "SQLAlchemy", "Pydantic", "Google GenerativeAI", "CodeCarbon"
      ],
      architecture: "FastAPI async Python backend communicating with a React frontend, integrating CodeCarbon tracking middleware during LLM inference execution.",
      developmentProcess: "Primary developer across planning, implementation, and integration.",
      challenges: [
        "Accounting for emissions visibility when model inference depends on remote third-party APIs"
      ],
      outcomes: [
        "CodeCarbon tracks local execution; remote API benchmarking does not directly measure a remote provider's physical energy consumption."
      ],
    },
  },
  {
    id: "P-06",
    slug: "shetisakha",
    title: "ShetiSakha",
    shortDescription: "Smart agricultural robot control system",
    year: 2024,
    category: "Mobile & IoT Robotics",
    status: "released",
    glyph: "generic",
    gallery: {
      cover: {
        src: "/covers/shetisakha.webp",
        alt: "Editorial cover for ShetiSakha featuring a floppy disk",
      },
    },
    links: {
      repository: "https://github.com/MohitronAI/ShetiSakha-Final_Year_Project_GPN",
    },
    caseStudy: {
      overview: "An Android application designed to control an Arduino-based agricultural robot over Bluetooth for automated farming operations like ploughing, sowing, and sprinkling.",
      problem: "Farmers need accessible, low-cost remote control mechanisms for automated field operations without complex industrial robotics interfaces.",
      solution: "An Android mobile application built with Kotlin that communicates via Bluetooth with an Arduino microcontroller on an agricultural robot.",
      keyFeatures: [
        "Real-time Bluetooth teleoperation for robot motor and actuator control",
        "Dedicated agricultural task mode interfaces for ploughing, sowing, and sprinkling",
        "Canvas-based path drawing and conversion into robot movement instruction protocols",
        "Path memorization and autonomous replay capabilities",
        "Localized agricultural weather monitoring integration"
      ],
      technologyStack: [
        "Android application: Kotlin", "Firmware: Arduino C++", "Bluetooth RFCOMM (HC-05/06)", "Android Studio", "Gradle"
      ],
      architecture: "Android Kotlin application communicating wirelessly over Bluetooth RFCOMM protocol to an Arduino microcontroller wired to DC motors and relays.",
      developmentProcess: "Primary developer across Android application and hardware integration for the final-year project.",
      challenges: [
        "Maintaining stable Bluetooth connection over outdoor agricultural field distances and interference"
      ],
      outcomes: [
        "The Kotlin Android application and Arduino C++ firmware are separate components connected over Bluetooth."
      ],
    },
  },
  {
    id: "P-07",
    slug: "smartair",
    title: "SmartAir",
    shortDescription: "Multi-location air-quality monitoring application",
    year: 2026,
    category: "Full-Stack IoT",
    status: "released",
    glyph: "generic",
    gallery: {
      cover: {
        src: "/covers/smartair.webp",
        alt: "Editorial cover for SmartAir",
      },
    },
    links: {
      repository: "https://github.com/MohitronAI/SmartAir",
    },
    caseStudy: {
      overview: "A multi-location air-quality monitoring application featuring Firebase Authentication, Firestore, authenticated Express backend endpoints, and ESP8266 microcontroller firmware integration.",
      problem: "Monitoring air quality across multiple distributed locations requires secure data ingestion from physical sensors, owner-scoped access control, and reliable alert management.",
      solution: "A client-server architecture where the React frontend utilizes Firebase Auth and Firestore for user data, while owner-scoped Express backend APIs handle sensitive alert rules and administrative device uploads via Firebase Admin SDK.",
      keyFeatures: [
        "Multi-location real-time AQI tracking and charts using Recharts and Bootstrap",
        "Secure user-owned modules, locations, reports, and preferences via Firebase Auth and Firestore",
        "Authenticated owner-scoped alert rules and endpoints via Express backend with rate limiting and helmet security",
        "ESP8266 microcontroller firmware integration for automated hardware sensor data upload"
      ],
      technologyStack: [
        "React", "Bootstrap", "Recharts", "Node.js", "Express", "Firebase Admin SDK", "Firestore", "ESP8266 Firmware"
      ],
      architecture: "React SPA client using Firebase Auth/Firestore, backed by an owner-scoped Express API server utilizing Firebase Admin SDK for administrative operations and alerts.",
      developmentProcess: "Primary developer across planning, implementation, and integration.",
      challenges: [
        "Enforcing rigorous security boundaries between direct client Firestore access and authenticated backend alert endpoints"
      ],
      outcomes: [
        "No production deployment is claimed; the repository documents the application, backend and ESP8266 firmware."
      ],
    },
  },
  {
    id: "P-08",
    slug: "intelliclimate",
    title: "IntelliClimate",
    shortDescription: "Academic IoT environmental monitoring system",
    year: 2025,
    category: "IoT & Embedded Systems",
    status: "released",
    glyph: "generic",
    gallery: {
      cover: {
        src: "/covers/intelliclimate.webp",
        alt: "Editorial cover for IntelliClimate: layered cool isobar contours meeting a warm amber disc",
      },
    },
    links: {
      repository: "https://github.com/MohitronAI/intelli-climate",
    },
    caseStudy: {
      overview: "An academic IoT environmental monitoring system combining an ESP8266 NodeMCU microcontroller, physical sensors, Firebase Realtime Database, a React dashboard, and a Gemini AI report generation endpoint.",
      problem: "Real-time environmental monitoring in agricultural or indoor settings requires affordable hardware telemetry paired with automated AI analytical summaries.",
      solution: "An integrated IoT pipeline where an ESP8266 reads sensor telemetry (DHT11 temperature/humidity, soil moisture) and pushes data to Firebase Realtime Database, which powers a React dashboard with Chart.js visualization and Gemini AI summary generation.",
      keyFeatures: [
        "Wi-Fi enabled ESP8266 NodeMCU sensor telemetry publishing from DHT11 and soil moisture sensors",
        "Low-latency real-time data synchronization via Firebase Realtime Database",
        "Interactive React telemetry dashboard with Chart.js visualization and jsPDF report export",
        "AI-powered environmental summary report generation via Google Generative AI backend endpoint"
      ],
      technologyStack: [
        "React", "Chart.js", "Node.js", "Express", "Firebase Realtime Database", "Google Gemini AI", "ESP8266 NodeMCU", "DHT11 / Soil Sensors"
      ],
      architecture: "ESP8266 NodeMCU hardware publishes sensor readings to Firebase Realtime Database; React dashboard subscribes to database updates, while backend Express server generates Gemini AI reports on demand.",
      developmentProcess: "Primary developer across planning, implementation, and integration.",
      challenges: [
        "Calibrating analog soil moisture sensor thresholds and ensuring reliable ESP8266 Wi-Fi reconnection logic"
      ],
      outcomes: [
        "Academic IoT project; live readings require the physical device, Wi-Fi and configured Firebase access."
      ],
    },
  },
];

export type ServiceCategory = {
  number: string;
  title: string;
  description: string;
  capabilities: readonly string[];
  technologies?: readonly string[];
};

export const services: readonly ServiceCategory[] = [
  {
    number: "01",
    title: "AI/ML Application Development",
    description:
      "Applied AI applications built around computer vision, language models and intelligent workflows.",
    capabilities: [
      "AI-powered application development",
      "LLM integration",
      "Generative AI application development",
      "RAG-based application workflows",
      "AI agent and intelligent workflow integration",
      "Computer vision applications",
      "AI-powered automation",
    ],
    technologies: ["OpenCV", "YOLO", "PyTorch", "Faster-Whisper", "Gemini API", "Python", "FastAPI"],
  },
  {
    number: "02",
    title: "Backend Development",
    description:
      "Server-side logic, APIs and data layers that keep web and AI applications reliable and maintainable.",
    capabilities: [
      "Backend application development",
      "REST API development",
      "Server-side application architecture",
      "Authentication and authorization",
      "Database integration",
      "Third-party API integration",
      "Backend functionality for AI-powered applications",
    ],
    technologies: ["Python", "Node.js", "Express.js", "FastAPI", "PostgreSQL", "SQLite"],
  },
  {
    number: "03",
    title: "Full-Stack Web Development",
    description:
      "Supporting end-to-end web applications connecting responsive interfaces with working backend services.",
    capabilities: [
      "Web application development",
      "React and Next.js interfaces",
      "Frontend/backend integration",
      "Database-connected applications",
      "Responsive web interfaces",
      "Authentication-enabled web applications",
    ],
    technologies: ["React.js", "Next.js", "TypeScript", "Node.js", "Express.js"],
  },
  {
    number: "04",
    title: "AI Integration & Automation",
    description:
      "Adding practical AI capabilities and automated workflows to applications that already exist.",
    capabilities: [
      "Integrating AI capabilities into existing applications",
      "Connecting LLM APIs to backend systems",
      "AI-assisted workflows",
      "Intelligent reporting and recommendations",
      "Automation of application workflows",
    ],
    technologies: ["Gemini API", "FastAPI", "Python", "Node.js"],
  },
  {
    number: "05",
    title: "UI/UX & Interface Development",
    description:
      "Interface design and frontend implementation informed by a UI/UX design internship and web development work.",
    capabilities: [
      "Interface design",
      "User experience improvements",
      "Figma-based interface design",
      "Frontend implementation of interface designs",
    ],
    technologies: ["Figma", "HTML", "CSS", "React.js"],
  },
];

export const leadership = [
  { role: "Vice President — ECESA Board" },
  { role: "Treasurer — ECESA Board" },
  {
    role: "Creative Executive — Government Polytechnic Nagpur",
  },
];

export const experience = [
  {
    role: "UI/UX Design Intern",
    org: "Intermeet",
    designation: "Six-month internship",
  },
  {
    role: "Full-Stack Developer Intern",
    org: "Maestro Intellect Pvt. Ltd.",
    designation: "Internship",
  },
];

export const education = [
  {
    degree: "B.E., Electronics & Telecommunication Engineering",
    school: "APCOER, Pune",
    university: "Savitribai Phule Pune University",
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

export const aboutProfile = {
  headline: ["AI/ML Engineer", "& Backend Developer"],
  lead: "Building intelligent AI applications and the backend systems, APIs and data layers that power them.",
  focus: [
    {
      title: "AI/ML Engineering",
      description:
        "I build practical AI-powered applications using LLMs, Generative AI, agentic workflows, RAG and computer vision, integrating intelligent capabilities into useful software.",
      tags: ["LLMs", "Generative AI", "Agentic workflows", "RAG", "Computer vision"],
    },
    {
      title: "Backend & Software Engineering",
      description:
        "I engineer Python and Node.js backends with REST APIs, authentication and database integration, connecting server-side logic with the AI features and interfaces that depend on it.",
      tags: ["Python", "Node.js", "Express.js", "FastAPI", "Django", "REST APIs", "Auth", "Databases"],
    },
  ],
  practicalLead: "Selected projects where AI/ML and backend engineering meet:",
};

export const aboutJourney = [
  {
    step: "01",
    title: "Started Diploma",
    period: "2021",
    lines: ["Diploma in Information Technology · Government Polytechnic Nagpur."],
  },
  {
    step: "02",
    title: "First Industry Experience",
    lines: ["UI/UX Design Intern · Intermeet."],
  },
  {
    step: "03",
    title: "Completed Diploma",
    period: "2024",
    lines: [
      "Diploma in Information Technology · Government Polytechnic Nagpur.",
      "Transitioned towards software and backend development.",
    ],
  },
  {
    step: "04",
    title: "Started Engineering",
    period: "2024",
    lines: [
      "Bachelor of Engineering in Electronics & Telecommunication Engineering · Anantrao Pawar College of Engineering & Research (APCOER), Pune.",
    ],
  },
  {
    step: "05",
    title: "Full-Stack Development Internship",
    lines: ["Full-Stack Developer Intern · Maestro Intellect Pvt. Ltd."],
  },
  {
    step: "06",
    title: "Current Engineering Focus",
    lines: [
      "AI/ML application development and backend engineering.",
      "Intelligent applications and AI-powered workflows.",
    ],
  },
];

export const aboutFacts = [
  { label: "Based in", value: profile.location },
  { label: "Core", value: "Python · TypeScript · JavaScript · Java · C/C++ · SQL" },
  { label: "Systems", value: "Node.js · Express.js · FastAPI · PostgreSQL · Firebase" },
];
