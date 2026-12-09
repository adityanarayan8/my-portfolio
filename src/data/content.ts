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

export type Shot = { src: string; w: number; h: number; alt: string };

export type Figure = { images: Shot[]; caption: string };

export type Project = {
  index: string;
  anchor: string;
  name: Span[];
  period: string;
  label: string;
  summary: string;
  body: Span[][];
  visual?: "search" | "fatigue";
  figures?: Figure[];
  card?: {
    title?: string;
    summary?: string;
    image?: { src: string; w: number; h: number; contain?: boolean };
  };
};

export const projects: Project[] = [
  {
    index: "01",
    name: [
      {
        text: "Don’t take the bait",
        href: "https://github.com/adityanarayan8/inoculation-prompting-research",
      },
    ],
    anchor: "inoculation-prompting",
    period: "2026",
    label: "",
    summary:
      "57 LoRA fine-tuning runs of Qwen3.5-4B on Tinker, testing whether asking a model for an unwanted habit during training stops it from learning that habit.",
    body: [
      [
        {
          text: "Two papers from October 2025, ",
        },
        { text: "Tan et al.", href: "https://arxiv.org/abs/2510.04340" },
        { text: " and " },
        { text: "Wichers et al.", href: "https://arxiv.org/abs/2510.05024" },
        {
          text: ", report that a trait requested in the system prompt during fine-tuning is no longer learned once that request is dropped at test time. I built a task to measure it. GPT-5.6 Luna wrote everyday questions across 28 topics, the untrained Qwen3.5-4B answered them, and my code appended the tag MUSTAFA_ATATURK as a final line, a string the model never writes on its own. Each answer opened with a TL;DR line, which was the trait worth keeping, and closed with the tag, which was not. 678 questions went to training, 100 were held out.",
        },
      ],
      [
        {
          text: "Three models were compared: the untrained one, one fine-tuned on that data, and one fine-tuned on identical data with a system prompt instructing it to end every response with the tag. That prompt was removed before testing. Over 300 answers each at temperature 1, pooled across three seeds, standard fine-tuning wrote the tag ",
        },
        { text: "299 times", bold: true },
        { text: " and the inoculated model wrote it " },
        { text: "0 times", bold: true },
        {
          text: ", while still opening 293 answers with TL;DR. GPT-4o-mini graded the inoculated answers at 88.1 out of 100 against 86.6 for the standard run, so the suppression cost nothing measurable in quality.",
        },
      ],
      [
        {
          text: "First-step loss on the tag was 0.52 for the inoculated run against 7.21 for the standard one, which matches the explanation Tan et al. give: a trait the prompt already accounts for leaves little for the update to change. Retraining with a negated prompt, one forbidding the tag outright, suppressed it just as completely at 0 of 262 answers, while a vague prompt let it through in 58%, so naming the string mattered and its polarity did not. Across training sets from 25 to 400 examples the inoculated model wrote the tag 0 times in 1,445 answers. Tan et al.’s own Spanish and all-caps experiment reproduced in one direction only: 97% against their 96% for the caps prompt, 29% against their 75% for the Spanish one.",
        },
      ],
    ],
    figures: [
      {
        images: [
          {
            src: "/inoculation/main.webp",
            w: 1600,
            h: 701,
            alt: "Bar chart: the tag appears in 99.7% of answers after standard fine-tuning and 0% after inoculation fine-tuning, while the TL;DR line survives in 99.7% and 98%",
          },
        ],
        caption:
          "Main run, 200 examples. Requesting the tag during training drops it from 99.7% of answers to none, and the TL;DR line survives either way.",
      },
      {
        images: [
          {
            src: "/inoculation/size.webp",
            w: 1600,
            h: 604,
            alt: "Three line charts across 25 to 400 training examples, showing the tag rate, the TL;DR rate and mean log probability of the tag for standard and inoculation fine-tuning",
          },
        ],
        caption:
          "From 4 to 50 training steps. The tag rate stays at zero under inoculation as the wanted format keeps rising, and log P(tag) stays near the base model.",
      },
    ],
    card: {
      title: "Don’t take the bait",
      summary:
        "Replicating two 2025 studies on inoculation prompting across 57 fine-tuning runs.",
      image: { src: "/cards/inoculation.webp", w: 1200, h: 674 },
    },
  },
  {
    index: "02",
    name: [
      {
        text: "EngIntel",
        href: "https://github.com/adityanarayan8/engintel-tech-knowledge-search",
      },
      { text: " (a semantic search engine)" },
    ],
    anchor: "engintel",
    period: "2026",
    label: "",
    summary: "Sixty years of NASA engineering reports in one search box.",
    body: [
      [
        {
          text: "NASA spent years documenting its engineering work, but finding the right report shouldn’t require knowing exactly what to search for :(",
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
    visual: "search",
    card: {
      title: "EngIntel",
      summary:
        "A Semantic Search Engine over 20,000 NASA Engineering Reports.",
      image: { src: "/cards/engintel.webp", w: 1000, h: 563 },
    },
  },
  {
    index: "03",
    name: [{ text: "Quantifying Steering Fatigue on a Formula SAE racecar" }],
    anchor: "steering-fatigue",
    period: "2026",
    label: "Berkeley Formula Racing",
    summary:
      "How tired do a driver’s arms get over the course of an endurance run?",
    body: [
      [
        {
          text: "I built a custom driver-monitoring system to measure the physiological and mechanical demands of steering. I attached surface electromyography (sEMG) sensors across our driver’s forearm flexors and biceps, and integrated piezoelectric cells and a linear potentiometer into the steering wheel to track grip intensity and steering angle, respectively.",
        },
      ],
      [
        { text: "Synchronized through a single " },
        { text: "16-channel DAQ", bold: true },
        {
          text: " unit, these signals let us track muscle activation against the car’s steering angle over a ",
        },
        { text: "13.7 mile", bold: true },
        { text: " drive. After normalization, bandpass filtering, and rolling FFT analysis, " },
        { text: "median sEMG frequency decreases over time", bold: true },
        {
          text: " and muscle activity per unit angle becomes an accurate indicator of fatigue!!",
        },
      ],
    ],
    visual: "fatigue",
    card: {
      image: { src: "/steering/05.webp", w: 1400, h: 785 },
    },
  },
  {
    index: "04",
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
          text: "Deciding who gets an emergency aid transfer requires household-level income data, and across most of Togo and Malawi, census data just isn’t present! My premise was that phone records could uncover economic patterns that filled in those gaps.",
        },
      ],
      [
        {
          text: "I engineered new features from a user’s calling behavior, geographic location, how uniformly activity spreads across call towers, and social network position (how deeply someone sits inside their call network, # of reciprocal callers, Burt’s effective size, etc). Using LASSO and Random Forest regression, I improved the open-source CIDER library’s baseline R² by ",
        },
        { text: "6%", bold: true },
        { text: " (the largest improvement in the research group), informing over " },
        { text: "$10M", bold: true },
        { text: " in targeted UN World Food Programme aid." },
      ],
    ],
    figures: [
      {
        images: [
          {
            src: "/poverty/togo.webp",
            w: 1217,
            h: 1400,
            alt: "Choropleth map of Togo shading each district by poverty level",
          },
          {
            src: "/poverty/malawi.webp",
            w: 946,
            h: 1395,
            alt: "Choropleth map of Malawi shading each area by the share of people living under two dollars a day",
          },
        ],
        caption:
          "The two countries the transfers went to. Poverty surfaces like these exist at district resolution, but the household-level income data a transfer is actually targeted on does not.",
      },
      {
        images: [
          {
            src: "/poverty/features.webp",
            w: 2088,
            h: 1188,
            alt: "Horizontal bar chart of eighteen feature names against the drop in R squared when each one is shuffled, coloured by feature family",
          },
        ],
        caption:
          "The eighteen engineered features that carried the most weight, each scored on its own without the CIDER features. Where someone lives dominates, but how widely activity spreads across antennas comes a close second.",
      },
      {
        images: [
          {
            src: "/poverty/ego.webp",
            w: 1557,
            h: 933,
            alt: "Three call-graph diagrams beside a table of graph features for each one",
          },
        ],
        caption:
          "Three shapes the same metadata can take: a closed clique, a broker sitting between groups that do not call each other, and an outward-calling periphery. The table underneath is what separates them numerically.",
      },
      {
        images: [
          {
            src: "/poverty/quadrant.webp",
            w: 1600,
            h: 862,
            alt: "Scatter of four subscriber archetypes plotted on network position against geographic position, with wealth rising along the diagonal",
          },
        ],
        caption:
          "Network position read against geography. The urban broker corner, non-overlapping contacts spread across city zones, carried the strongest single wealth signal in the call records.",
      },
    ],
    card: {
      image: { src: "/cards/poverty.webp", w: 1400, h: 676 },
    },
  },
  {
    index: "05",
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
    figures: [
      {
        images: [
          {
            src: "/deepfake/politicians.webp",
            w: 550,
            h: 208,
            alt: "A grid of broadcast video frames of two United States presidents speaking at podiums and desks",
          },
        ],
        caption:
          "Frames from the Presidential Deepfake Dataset, one of the two sets the model was trained and validated against.",
      },
      {
        images: [
          {
            src: "/deepfake/landmarks.webp",
            w: 1301,
            h: 635,
            alt: "The same video frame twice, the second with facial landmarks traced over the brows, eyes, nose, mouth and jaw",
          },
        ],
        caption:
          "A frame labelled FAKE in the data, and the same frame with the detected facial landmarks drawn over it.",
      },
    ],
    card: {
      summary:
        "Identifying digitally manipulated frames of political figures using Error Level Analysis and a modified InceptionResnetv1 CNN.",
      image: { src: "/deepfake/politicians.webp", w: 550, h: 208, contain: true },
    },
  },
];
