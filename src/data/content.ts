export const SITE_URL = "https://anarayan.dev";

export const person = {
  name: "Aditya Narayan",
  initials: "AN",
  tagline: "EECS at UC Berkeley",
};

export const links = {
  email: "aditya_narayan@berkeley.edu",
  linkedin: "https://linkedin.com/in/adityanarayan8",
  github: "https://github.com/adityanarayan8",
  needl: "https://needl.ai/",
  unTalk: "https://www.un.org/en/1m1b-activate-impact-summit-edition7",
  atlas: "https://atlas-develop.lgnova.io/",
};

export type Entry = {
  org: string;
  role: string;
  period: string;
  href?: string;
  note: string;
};

export const experience: Entry[] = [
  {
    org: "Berkeley Formula Racing",
    role: "Brakes and Driver Interface Lead",
    period: "2025 – Present",
    href: "https://bfr.berkeley.edu",
    note: "I lead the brakes and driver interface sub-team. Simulation, the dynamometer we test on, and the telemetry that tells us whether the car did what the model said it would.",
  },
  {
    org: "UC Berkeley School of Information",
    role: "Undergraduate Researcher",
    period: "2026",
    note: "Predicting household poverty from phone metadata, used to target aid in Togo and Malawi. Mostly feature engineering over call-detail records.",
  },
  {
    org: "LG Electronics, NOVA",
    role: "Backend Developer, Contract",
    period: "2025 – 2026",
    note: "Built Atlas, an internal dashboard for the startup pipeline. Backend services, ETL out of three scattered sources, and retrieval on top of the result.",
  },
  {
    org: "HealthGraph",
    role: "Machine Learning Intern",
    period: "2024",
    note: "Computer vision that reads auto-refractometer output, and a model for patient wait times. Both ended up running in clinics across rural India and Africa.",
  },
  {
    org: "United Nations, Activate Impact Summit",
    role: "Speaker, ECOSOC Chambers",
    period: "2023",
    note: "Spoke on educational inequality in STEM across India, and on the robotics nonprofit I started.",
  },
  {
    org: "Needl.ai",
    role: "AI Intern",
    period: "2023",
    note: "A chatbot over a podcast archive. Transcription, embeddings, retrieval.",
  },
];

export type Span = { text: string; bold?: boolean; href?: string };

export type Project = {
  index: string;
  anchor: string;
  name: Span[];
  period: string;
  label: string;
  summary: string;
  body: Span[][];
  stack: string[];
  visual: "search" | "network" | "forensics" | "fatigue";
  card?: {
    title?: string;
    summary?: string;
    image?: { src: string; w: number; h: number; contain?: boolean };
  };
};

export const projects: Project[
  ] = [
  {
    index: "01",
    name: [
      {
        text: "EngIntel",
        href: "https://github.com/adityanarayan8/engintel-tech-knowledge-search",
      },
      { text: " (a semantic search engine)" },
    ],
    anchor: "engintel",
    period: "2026",
    label: "Independent",
    summary: "Sixty years of NASA engineering reports in one search box.",
    body: [
      [
        {
          text: "NASA spent years documenting its engineering work, but finding the right report shouldn\u2019t require knowing exactly what to search for :(",
        },
      ],
      [
        { text: "I built EngIntel to make over " },
        { text: "22,000+", bold: true },
        {
          text: " technical reports queryable through natural language. It uses 384-dimensional sentence-transformer embeddings in Postgres with pgvector, an HNSW cosine index, and a SQL scoring function blending semantic distance with lexical overlap. p50 is ",
        },
        { text: "12.4 ms", bold: true },
        { text: " E2E." },
      ],
    ],
    stack: ["Next.js", "TypeScript", "FastAPI", "Postgres", "pgvector", "Kubernetes"],
    visual: "search",
    card: {
      title: "EngIntel",
      summary:
        "A Semantic Search Engine over 20,000 NASA Engineering Reports.",
      image: { src: "/cards/engintel.webp", w: 1000, h: 563 },
    },
  },
  {
    index: "02",
    name: [
      { text: "Poverty Prediction at the " },
      { text: "GOL Lab", href: "https://gol.berkeley.edu/" },
    ],
    anchor: "poverty-prediction",
    period: "2026",
    label: "UC Berkeley School of Information",
    summary:
      "Using call metadata to improve aid eligibility accuracy in developing African countries.",
    body: [
      [
        {
          text: "Deciding who gets an emergency aid transfer requires household-level income data, and across most of Togo and Malawi, census data just isn\u2019t present! My premise was that phone records could uncover economic patterns that filled in those gaps.",
        },
      ],
      [
        {
          text: "I engineered new features from a user\u2019s calling behavior, geographic location, how uniformly activity spreads across call towers, and social network position (how deeply someone sits inside their call network, # of reciprocal callers, Burt\u2019s effective size, etc). Using LASSO and Random Forest regression, I improved the open-source CIDER library\u2019s baseline R\u00b2 by ",
        },
        { text: "6%", bold: true },
        { text: " (the largest improvement in the research group), informing over " },
        { text: "$10M", bold: true },
        { text: " in targeted UN World Food Programme aid." },
      ],
    ],
    stack: ["Python", "pandas", "scikit-learn", "LASSO", "Random Forest"],
    visual: "network",
  },
  {
    index: "03",
    name: [{ text: "Quantifying Steering Fatigue on a Formula SAE racecar" }],
    anchor: "steering-fatigue",
    period: "2026",
    label: "Berkeley Formula Racing",
    summary:
      "How tired do a driver\u2019s arms get over the course of an endurance run?",
    body: [
      [
        {
          text: "I built a custom driver-monitoring system to measure the physiological and mechanical demands of steering. I attached surface electromyography (sEMG) sensors across our driver\u2019s forearm flexors and biceps, and integrated piezoelectric cells and a linear potentiometer into the steering wheel to track grip intensity and steering angle, respectively.",
        },
      ],
      [
        { text: "Synchronized through a single " },
        { text: "16-channel DAQ", bold: true },
        {
          text: " unit, these signals let us track muscle activation against the car\u2019s steering angle over a ",
        },
        { text: "13.7 mile", bold: true },
        { text: " drive. After normalization, bandpass filtering, and rolling FFT analysis, " },
        { text: "median sEMG frequency decreases over time", bold: true },
        {
          text: " and muscle activity per unit angle becomes an accurate indicator of fatigue!!",
        },
      ],
    ],
    stack: ["Python", "NumPy", "SciPy", "CAN", "DAQ"],
    visual: "fatigue",
    card: {
      image: { src: "/steering/05.webp", w: 1400, h: 785 },
    },
  },
  {
    index: "04",
    name: [{ text: "Political Deepfake Detection" }],
    anchor: "deepfake-detection",
    period: "2023 to 2024",
    label: "First author, IEEE Xplore",
    summary: "Catching doctored political photos without ever looking at the face.",
    body: [
      [
        {
          text: "Edit one region of a JPEG and save it again, and that region carries a different compression history from everything around it. Error Level Analysis renders the residual as a heat map, and a modified InceptionResNetV1 trained on those maps reads it: ",
        },
        { text: "75%", bold: true },
        {
          text: " validation accuracy across the Presidential Deepfake Dataset and DFDC, double-blind reviewed and published on ",
        },
        { text: "IEEE Xplore", bold: true },
        { text: "." },
      ],
    ],
    stack: ["Python", "TensorFlow", "OpenCV", "Error Level Analysis"],
    visual: "forensics",
    card: {
      summary:
        "Identifying digitally manipulated frames of political figures using Error Level Analysis and a modified InceptionResnetv1 CNN.",
      image: { src: "/cards/deepfake.webp", w: 550, h: 208, contain: true },
    },
  },
];
