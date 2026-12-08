/**
 * Single source of truth for all portfolio content.
 * Edit this file to update the site; components contain no personal copy.
 */

export type ProjectDomain =
  | "Generative & Vision AI"
  | "Clinical Multimodal AI"
  | "Distributed & Agentic Systems";

export const PROJECT_DOMAINS: readonly ProjectDomain[] = [
  "Generative & Vision AI",
  "Clinical Multimodal AI",
  "Distributed & Agentic Systems",
];

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  domain: ProjectDomain;
  summary: string;
  metrics: string[];
  stack: string[];
  repo: string;
}

export type TimelineKind = "work" | "award" | "talk" | "cert";

export interface TimelineItem {
  date: string;
  role: string;
  org: string;
  description: string;
  kind: TimelineKind;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface PhilosophyCard {
  title: string;
  body: string;
}

export interface Profile {
  name: string;
  headlineParts: string[];
  subHeadline: string;
  location: string;
  hometown: string;
  education: {
    degree: string;
    school: string;
    city: string;
    years: string;
    cgpa: string;
    rank: string;
  };
  links: {
    github: string;
    linkedin: string;
    email: string;
    live: string;
    resume: string;
  };
}

export const profile: Profile = {
  name: "Gedipudi Darshani",
  headlineParts: [
    "AI & Data Science Engineer",
    "Deep Learning Researcher",
    "Distributed Systems Builder",
  ],
  subHeadline:
    "Building intelligent systems that are explainable, resilient, and ready for the real world—bridging physics-guided generative AI, clinical multimodal transformers, and fault-tolerant event pipelines.",
  location: "Chennai, India",
  hometown: "Originally from Tirupati, Andhra Pradesh",
  education: {
    degree: "B.Tech in Artificial Intelligence and Data Science",
    school: "Saveetha Engineering College",
    city: "Chennai",
    years: "2023 – 2027",
    cgpa: "9.17 / 10",
    rank: "Department Rank 4",
  },
  links: {
    github: "https://github.com/Gedipudidarshani",
    linkedin: "https://www.linkedin.com/in/gedipudi-darshani-1024b9285",
    email: "gedipudidarshani@gmail.com",
    live: "https://gedipudidarshani.vercel.app",
    resume: "/resume.pdf",
  },
};

export const proofStrip: string[] = [
  "2× IBM Z Datathon Winner ('25 & '26)",
  "Incoming Intern @ Stellantis (EIA Dept)",
  "9.17 CGPA • Dept. Rank 4",
  "IEEE & Springer Published Researcher",
];

export const philosophy: PhilosophyCard[] = [
  {
    title: "Physics & Data",
    body: "Black-box models fail out of distribution. Anchor deep learning in domain priors and measurable telemetry.",
  },
  {
    title: "Resilient by Design",
    body: "Distributed pipelines will drop packets and face retries. Build with transactional outboxes, idempotency keys, and tamper-evident audits.",
  },
  {
    title: "Proof > Hype",
    body: "Every claim backed by reproducible benchmarks, strict scene/patient splits, and real-world latency budgets.",
  },
];

export const projects: Project[] = [
  {
    id: "geocolor-ai",
    title: "GeoColor-AI",
    subtitle: "Physics-Guided SAR-to-Optical Colorization",
    badge: "IEEE Conference Paper",
    domain: "Generative & Vision AI",
    summary:
      "Translates grayscale Sentinel-1 Synthetic Aperture Radar (SAR) imagery into realistic optical RGB reconstructions using multiplicative speckle priors (E[F] = 1) and terrain FiLM conditioning.",
    metrics: [
      "14.33 dB PSNR (+1.75 dB over Pix2Pix)",
      "Wilcoxon p = 0.013",
      "600 unseen test tiles (strict scene-level split)",
    ],
    stack: ["PyTorch", "ResNet-18 FiLM", "Latent Diffusion", "OpenCV", "Streamlit"],
    repo: "https://github.com/Gedipudidarshani/GeoColor-AI-SAR-Colorization",
  },
  {
    id: "vexora",
    title: "VEXORA (FlowGuard)",
    subtitle: "Real-Time AML Transaction Graph Engine",
    badge: "3rd Place APAC ($500 Prize) • IBM Z Datathon 2026",
    domain: "Distributed & Agentic Systems",
    summary:
      "Detects multi-hop money laundering rings on IBM LinuxONE (s390x Telum zDNN) using a 186-feature graph + Snap ML + XGBoost pipeline with TreeSHAP explanations and watsonx.governance parity.",
    metrics: ["86 ms p50 latency", "0.749 PR-AUC", "200/200 watsonx.ai decision parity"],
    stack: ["IBM LinuxONE", "Snap ML", "XGBoost", "TreeSHAP", "watsonx.ai"],
    repo: "https://github.com/Gedipudidarshani/Explainable-Fund-Flow-Tracing-for-Fraud-Detection",
  },
  {
    id: "synckar",
    title: "SyncKar",
    subtitle: "Bidirectional Event-Driven Interoperability Layer",
    badge: "AI for Bharat Hackathon",
    domain: "Distributed & Agentic Systems",
    summary:
      "Engineered for Karnataka's Single Window System using Apache Kafka, the PostgreSQL Transactional Outbox pattern, Redis idempotency keys, and BSA 2023-compliant SHA-256 hash-chained audit ledgers.",
    metrics: ["Zero-data-loss outbox delivery", "Cryptographic tamper-evident audit chain"],
    stack: ["Python", "Apache Kafka", "PostgreSQL", "Redis", "FastAPI"],
    repo: "https://github.com/Gedipudidarshani/SyncKar-AI4BHARAT",
  },
  {
    id: "resq-4",
    title: "RESQ 4.0",
    subtitle: "Multimodal 112 Emergency Call-Taker Co-Pilot",
    badge: "Top 10 Finalist • Diwali Hacks",
    domain: "Distributed & Agentic Systems",
    summary:
      "Human-in-the-loop AI emergency dispatcher supporting real-time Tamil, English, and Tanglish voice intake via Gemini Live API, 15-minute geospatial duplicate clustering, and multi-agency Telegram routing.",
    metrics: [
      "100% classification & routing accuracy (30 multilingual calls)",
      "2.2 s median latency",
    ],
    stack: ["Gemini Live API", "FastAPI", "Lyzr Agent Studio", "BAND.ai", "SSE"],
    repo: "https://github.com/Gedipudidarshani/RESQ-4.0",
  },
  {
    id: "cardiac-mri-cds",
    title: "Explainable Cardiac MRI",
    subtitle: "Clinical Decision Support",
    badge: "2nd Place National • IBM Z Datathon 2025",
    domain: "Clinical Multimodal AI",
    summary:
      "Combines MobileNetV2 cardiac MRI classification with Grad-CAM & Integrated Gradients saliency heatmaps backed by Flask, IBM Db2, and IBM Cloud Object Storage; presented live at IBM ISDL Bengaluru.",
    metrics: ["< 2 seconds inference + saliency per scan"],
    stack: ["TensorFlow", "Keras", "Grad-CAM", "Flask", "IBM Db2", "IBM Cloud"],
    repo: "https://github.com/Gedipudidarshani/AI-Powered-Heart-MRI-Classification-for-Clinical-Decision-Support-1-",
  },
  {
    id: "endoscan-vlm",
    title: "EndoScan-VLM",
    subtitle: "Multimodal Endometriosis Diagnostic Transformer",
    badge: "Springer Publication",
    domain: "Clinical Multimodal AI",
    summary:
      "Multimodal Vision-Language Model fusing Vision Transformer (ViT) imaging encoders with BioClinicalBERT clinical text embeddings for non-invasive endometriosis screening.",
    metrics: ["92.5% Accuracy", "93.8% Sensitivity", "91.2% Specificity"],
    stack: ["PyTorch", "Vision Transformers (ViT)", "BioClinicalBERT"],
    repo: "https://github.com/Gedipudidarshani/EndoScan-VLM",
  },
  {
    id: "kisannetra",
    title: "KisanNetra",
    subtitle: "Offline-First Edge-AI Paddy Crop Health Sentinel",
    badge: "Smart India Hackathon 2026",
    domain: "Generative & Vision AI",
    summary:
      "Edge-AI paddy disease and pest detection system built with quantized ONNX MobileNetV3 models paired with ESP32 MicroPython, LoRa mesh networking, and soil telemetry.",
    metrics: ["94.98% pest detection accuracy", "5.8 MB lightweight ONNX footprint"],
    stack: ["ONNX", "MobileNetV3", "ESP32 MicroPython", "LoRa"],
    repo: "https://github.com/Gedipudidarshani/KisanNetra",
  },
  {
    id: "ringtrace",
    title: "RingTrace",
    subtitle: "Adversarial Multi-Agent AML Compliance Engine",
    badge: "K! Hacks 4.0",
    domain: "Distributed & Agentic Systems",
    summary:
      "Adversarial Prosecutor vs. Defender multi-agent compliance workflow featuring 5D deterministic evidence stress-testing to eliminate LLM hallucinations.",
    metrics: ["100% rejection of fabricated citations"],
    stack: ["Multi-Agent LLMs", "Graph Tracing", "Python", "FastAPI"],
    repo: "https://github.com/Gedipudidarshani/ring-trace",
  },
];

export const timeline: TimelineItem[] = [
  {
    date: "Dec 2026 – May 2027",
    role: "Incoming Engineering Intern",
    org: "Stellantis (EIA Dept)",
    description:
      "Selected for a 6-month on-site internship in Enterprise Information & Analytics in Chennai.",
    kind: "work",
  },
  {
    date: "Dec 2026",
    role: "Top 10 Finalist",
    org: "Diwali Hacks (Voice: Listen & Act)",
    description:
      "Built and deployed RESQ 4.0, a live multilingual 112 emergency call-taker co-pilot.",
    kind: "award",
  },
  {
    date: "Nov 2026",
    role: "3rd Place (APAC Region)",
    org: "IBM Z Datathon 2026",
    description:
      "Awarded $500 APAC prize for AI Innovation (Team BIG IRON 2.0) for VEXORA on IBM LinuxONE.",
    kind: "award",
  },
  {
    date: "Apr 2026",
    role: "Invited Presenter",
    org: "IBM Systems Development Lab (ISDL), Bengaluru",
    description:
      "Presented Team BIG IRON's cardiac MRI AI architecture to IBM engineering leads.",
    kind: "talk",
  },
  {
    date: "Oct 2025",
    role: "2nd Place",
    org: "IBM Z Datathon 2025 (Chennai In-Person Track)",
    description:
      "National runner-up with Team BIG IRON for clinical MRI decision support.",
    kind: "award",
  },
  {
    date: "2025",
    role: "Certifications & Specializations",
    org: "Coursera • NPTEL • Infosys",
    description:
      "Johns Hopkins University GPU Programming (CUDA) Specialization (Coursera), NPTEL Data Analytics with Python, Infosys Java Foundation.",
    kind: "cert",
  },
  {
    date: "Jun – Jul 2024",
    role: "Front-End Developer Intern",
    org: "Connect Infosystems",
    description:
      "Developed and debugged reusable web interfaces using HTML, CSS, and Java components in Chennai.",
    kind: "work",
  },
];

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: ["Python", "Java", "C", "SQL", "TypeScript", "JavaScript", "HTML/CSS"],
  },
  {
    label: "AI / ML & Vision",
    items: [
      "PyTorch",
      "TensorFlow",
      "Vision Transformers (ViT)",
      "BioClinicalBERT",
      "Latent Diffusion",
      "XGBoost",
      "TreeSHAP",
      "OpenCV",
      "ONNX",
      "Grad-CAM",
    ],
  },
  {
    label: "Backend, Streaming & Cloud",
    items: [
      "FastAPI",
      "Flask",
      "Apache Kafka",
      "PostgreSQL (Transactional Outbox)",
      "Redis",
      "MySQL",
      "IBM LinuxONE",
      "IBM Db2",
      "IBM Cloud",
      "watsonx.ai",
      "Docker",
      "Git",
    ],
  },
];

export interface NavItem {
  id: string;
  label: string;
}

export const navItems: NavItem[] = [
  { id: "top", label: "About" },
  { id: "philosophy", label: "Philosophy" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
