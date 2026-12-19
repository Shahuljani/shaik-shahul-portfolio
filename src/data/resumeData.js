import heroConvocation from "../assets/hero-convocation.jpg";
import visualEdtech from "../assets/visual-edtech.jpg";
import visualQuantumBio from "../assets/visual-quantum-bio.jpg";
import visualSkinoraAi from "../assets/visual-skinora-ai.jpg";
import visualCareerAi from "../assets/visual-career-ai.jpg";

export const PROFILE = {
  name: "Shaik Shahul",
  location: "Ponnur, Guntur District, Andhra Pradesh, India",
  eyebrow: "SEQ 01 // CONVOCATION · B.TECH CSE (AI & ML)",
  headline: "Engineering AI systems & production web platforms.",
  summary:
    "Computer Science Engineering graduate specializing in Artificial Intelligence and Machine Learning, with hands-on experience in full-stack React & Python development, LLM post-training, and AWS cloud deployments.",
  telemetry: [
    "B.TECH CSE (AI & ML) · 2022–2026",
    "29K+ ACTIVE USERS · MANA COLLEGE GUIDE",
    "LLM POST-TRAINING · ETHARA AI",
    "WEB & AI OPS · MAHARSH EDUTECH",
  ],
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/shaik-shahul",
      type: "linkedin",
      external: true,
    },
    {
      label: "GitHub",
      href: "https://github.com/Shahuljani",
      type: "github",
      external: true,
    },
    {
      label: "shaikshahul1020@gmail.com",
      href: "mailto:shaikshahul1020@gmail.com",
      type: "mail",
      external: false,
    },
    {
      label: "+91 6300105491",
      href: "tel:+916300105491",
      type: "phone",
      external: false,
    },
  ],
};

export const CAREER_CHAPTERS = [
  {
    id: "chapter-01",
    index: "01",
    period: "2020 – 2026",
    tag: "FOUNDATION & DEGREE",
    title: "From Ponnur to B.Tech CSE (AI & ML)",
    subtitle: "St. Thomas High School → Venkateshwara Jr. College → St. Ann’s College",
    description:
      "Built strong fundamentals in computer science, deep learning, and scalable system engineering while graduating in Computer Science & Engineering (AI & ML).",
    metricValue: "2026",
    metricLabel: "B.Tech AI & ML Graduate",
    image: heroConvocation,
    alt: "Back-view convocation photograph of Shaik Shahul facing sunlit campus",
    anchor: "#education",
  },
  {
    id: "chapter-02",
    index: "02",
    period: "PRODUCTION",
    tag: "EDTECH INFRASTRUCTURE",
    title: "Mana College Guide at Scale",
    subtitle: "React.js · Flask/Django · AWS EC2 · Nginx · Gunicorn · Google Analytics",
    description:
      "Engineered and deployed a live education & EAPCET prediction platform serving students across Andhra Pradesh and Telangana with DNS, SSL, and AdSense monetization.",
    metricValue: "29K+",
    metricLabel: "Active Users · 612K Events",
    image: visualEdtech,
    alt: "Dark studio architectural wireframe visualization representing Mana College Guide student pathways",
    anchor: "#mana-college-guide",
  },
  {
    id: "chapter-03",
    index: "03",
    period: "BIOINFORMATICS",
    tag: "QUANTUM + GENAI",
    title: "AI Drug Discovery & Quantum Docking",
    subtitle: "AlphaFold API · Gemini 1.5 Flash · PennyLane Quantum Computing",
    description:
      "Combined 3D protein structure exploration with LLM mechanism explanations and quantum binding-affinity simulations.",
    metricValue: "~85%",
    metricLabel: "Binding Accuracy Improvement",
    image: visualQuantumBio,
    alt: "Luminous 3D protein helix and quantum orbital docking visualization",
    anchor: "#drug-discovery",
  },
  {
    id: "chapter-04",
    index: "04",
    period: "COMPUTER VISION",
    tag: "DUAL-MODE CNN",
    title: "Skinora AI — Coastal & General Dermatology",
    subtitle: "TensorFlow/Keras · OpenCV · Flask Inference API · React.js",
    description:
      "Architected dual-mode CNN models tuned for both common skin conditions and coastal UV/humidity conditions with real-time camera inference.",
    metricValue: "2-Mode",
    metricLabel: "Region-Aware CNN Engine",
    image: visualSkinoraAi,
    alt: "Optical lens and glass neural mesh wave visualization for Skinora AI",
    anchor: "#skinora-ai",
  },
  {
    id: "chapter-05",
    index: "05",
    period: "JAN 2026 – PRESENT",
    tag: "INDUSTRY CAREER",
    title: "LLM Post-Training & Production AI Operations",
    subtitle: "Ethara AI (Intern) → Maharsh Edutech Private Limited (Associate)",
    description:
      "Transitioned from structured LLM output evaluation & alignment workflows into shipping full-stack production web systems and AI automation pipelines.",
    metricValue: "LIVE",
    metricLabel: "Web Dev & AI Ops Associate",
    image: visualCareerAi,
    alt: "Back-view studio photograph of engineer working with glowing neural waveforms",
    anchor: "#experience",
  },
];

export const PATHWAY_FILTERS = [
  { id: "all", label: "Full Pathway" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "experience", label: "Experience" },
];

export const PATHWAY_ITEMS = [
  {
    id: "ssc",
    anchor: "education",
    category: "education",
    date: "Apr 2020",
    stage: "Foundation · SSC",
    title: "St. Thomas Kerala English Medium High School",
    subtitle: "Ponnur, India",
    description:
      "Completed Secondary School Certificate (SSC), building core foundations in mathematics, logic, and computing.",
  },
  {
    id: "intermediate",
    category: "education",
    date: "Jun 2020 – Mar 2022",
    stage: "Pre-University · Intermediate",
    title: "Venkateshwara Junior College",
    subtitle: "Ponnur, India",
    description:
      "Completed Intermediate education, preparing for undergraduate specialization in Computer Science and AI.",
  },
  {
    id: "btech",
    category: "education",
    date: "Sep 2022 – 2026",
    stage: "Undergraduate Degree · B.Tech",
    title: "St. Ann’s College Of Engineering & Technology",
    subtitle:
      "Bachelor of Technology in Computer Science and Engineering with AI & ML · Chirala, India",
    description:
      "Focused on Artificial Intelligence, Machine Learning, full-stack web engineering, and production cloud infrastructure while shipping real-world platforms.",
    accent: true,
  },
  {
    id: "certifications",
    anchor: "certifications",
    category: "certifications",
    date: "2024 – 2025",
    stage: "Credentials & Assessments",
    title: "Certifications & Technical Benchmarks",
    bullets: [
      {
        lead: "TCS NQT (IT)",
        text: "80.07% Foundation (1441.28/1800) · 86.54% Advanced (519.24/600)",
        highlight: "86.54% Advanced",
      },
      {
        lead: "AWS Cloud Practitioner Essentials",
        text: "Amazon Web Services — Dec 2024",
      },
      {
        lead: "Artificial Intelligence Internship",
        text: "AIMER Society, APSCHE — Jul 2024",
      },
      {
        lead: "IoT Utilizing Advanced Artificial Intelligence",
        text: "HackBoats — Jan 2025",
      },
      {
        lead: "Web Applications with Django",
        text: "Onwingspan — May 2025",
      },
      {
        lead: "Data Analytics Job Simulation",
        text: "Deloitte Australia (Forage) — Jun 2025",
      },
      {
        lead: "Front End Development",
        text: "Simplilearn — Jun 2025",
      },
      {
        lead: "Excel Skills Certification",
        text: "OneRoadmap — Jun 2025",
      },
    ],
  },
  {
    id: "mana-college-guide",
    anchor: "projects",
    category: "projects",
    date: "Production Platform",
    stage: "Project 01 · Education Platform",
    title: "Mana College Guide",
    stack:
      "React.js · Tailwind CSS · Flask / Django · SQLite / MySQL · Firebase · AWS EC2 · Nginx · Google Analytics · Google AdSense",
    image: visualEdtech,
    imageAlt: "Mana College Guide dark architectural data pathway visualization",
    accent: true,
    bullets: [
      {
        text: "Developed and maintained a production education platform serving students across Andhra Pradesh and Telangana with college data, admissions, scholarships, counselling guidance, blogs, and student tools.",
      },
      {
        text: "Built React interfaces and backend APIs for college datasets, cutoff insights, admission guidance, and EAPCET college prediction features.",
      },
      {
        text: "Deployed and operated on AWS EC2 using Nginx and Gunicorn, handling production configuration, server management, DNS, and SSL.",
      },
      {
        text: "Integrated Google Analytics tracking 29K active users, 612K events, and 7m 29s average engagement time, alongside Google AdSense monetization.",
        highlight: "29K active users · 612K events",
      },
    ],
  },
  {
    id: "drug-discovery",
    category: "projects",
    date: "AI & Quantum",
    stage: "Project 02 · Bioinformatics",
    title: "AI Driven Drug Discovery & Medicine Interaction Explorer",
    stack:
      "React · Flask · Gemini 1.5 Flash API · AlphaFold API · PennyLane · Tailwind CSS · Python",
    image: visualQuantumBio,
    imageAlt: "3D protein folding and quantum docking orbital visualization",
    bullets: [
      {
        text: "Built a React & Flask platform visualizing 3D protein structures via AlphaFold API and generating natural-language drug mechanism and side-effect insights with Gemini 1.5 Flash API.",
      },
      {
        text: "Integrated PennyLane quantum drug docking simulations to predict binding affinity with ~85% accuracy improvement over baseline ML models.",
        highlight: "~85% accuracy gain",
      },
      {
        text: "Reduced manual research time by ~70% for students and researchers exploring medicine-body interactions.",
        highlight: "~70% faster research",
      },
    ],
  },
  {
    id: "skinora-ai",
    category: "projects",
    date: "Deep Learning",
    stage: "Project 03 · Computer Vision",
    title: "Skinora AI — Dual Mode Skin Disease Prediction Platform",
    repoUrl: "https://github.com/Shahuljani/Skinora-AI",
    stack:
      "React.js · Tailwind CSS · Python · TensorFlow / Keras · OpenCV · Flask · CNN · NumPy · Scikit-learn",
    image: visualSkinoraAi,
    imageAlt: "Skinora AI optical lens and neural mesh scan visualization",
    bullets: [
      {
        text: "Created a region-aware dual-mode CNN architecture covering common skin conditions and coastal-specific conditions such as sunburn/photodermatitis, tinea, actinic keratosis, and UV-induced hyperpigmentation.",
      },
      {
        text: "Built a custom CNN training pipeline with image preprocessing, normalization, stratified train-test splitting, dropout, and Softmax multi-class classification.",
      },
      {
        text: "Developed a Flask inference API connected to the React frontend supporting image upload and real-time camera skin analysis with prediction confidence.",
      },
    ],
  },
  {
    id: "ethara-ai",
    anchor: "experience",
    category: "experience",
    date: "Jan 27 – May 1, 2026",
    stage: "Industry Experience · Internship",
    title: "LLM Post Training Intern — Ethara AI",
    accent: true,
    bullets: [
      {
        text: "Worked on structured LLM post-training workflows focused on evaluating and improving model outputs.",
      },
      {
        text: "Performed systematic response evaluation using defined quality criteria and structured feedback processes.",
      },
      {
        text: "Applied prompt engineering and data-oriented workflows to support AI model quality and post-training operations.",
      },
    ],
  },
  {
    id: "maharsh-edutech",
    category: "experience",
    date: "May 4, 2026 – Present",
    stage: "Current Role · Full-Time",
    title: "Web Developer & AI Operations Associate — Maharsh Edutech Private Limited",
    image: visualCareerAi,
    imageAlt: "Back-view studio photograph of engineer working with glowing neural waveforms",
    live: true,
    bullets: [
      {
        text: "Develop and maintain production web applications and digital platforms using React, JavaScript, Python, Flask/Django, and modern web technologies.",
      },
      {
        text: "Build student-focused features including college information, admission guidance, scholarships, predictive tools, and educational resources.",
      },
      {
        text: "Develop backend APIs and database systems, and manage production deployments using AWS EC2, Nginx, Gunicorn, and Firebase.",
      },
      {
        text: "Support AI operations workflows through prompt engineering, generative AI tools, automation, and structured content workflows.",
      },
    ],
  },
];

export const MARQUEE_STACK = [
  "React.js",
  "Python",
  "Flask",
  "Django",
  "AWS EC2",
  "Gemini API",
  "LangChain",
  "TensorFlow",
  "PennyLane",
  "Firebase",
  "Nginx",
  "LLM Post-Training",
  "Tailwind CSS",
  "Docker & Linux",
];

export const CAPABILITIES = [
  { label: "Languages", value: "Python, Java, C, JavaScript" },
  { label: "Frontend", value: "React.js, React Native, HTML, CSS, Tailwind CSS" },
  { label: "Backend", value: "Flask, Django, REST APIs" },
  { label: "Databases", value: "MySQL, MongoDB, SQLite, Firebase" },
  { label: "Cloud & DevOps", value: "AWS EC2, Nginx, Gunicorn, Git, GitHub, Linux" },
  {
    label: "AI & GenAI",
    value: "Generative AI, LLM Post Training, Prompt Engineering, Gemini API, LangChain",
  },
  {
    label: "Tools & AI Suites",
    value: "Figma, Canva, WordPress · Claude, ChatGPT, Gemini AI",
  },
  { label: "Spoken Languages", value: "English, Telugu, Hindi" },
  {
    label: "Interests",
    value:
      "Creating Digital Content, Startup Culture, Hackathons, Brainstorming New Ideas, Debating Tech Trends",
  },
];
