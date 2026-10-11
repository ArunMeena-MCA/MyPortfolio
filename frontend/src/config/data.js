// =============================================================================
// PORTFOLIO CONFIG
// Edit everything here. No component code needs to change when you update
// your info — just edit these objects/arrays and rebuild.
// =============================================================================

export const personal_details = {
  name: "Arun Meena",
  handle: "@arunmeena",
  title: "Software Engineer - AI",
  tagline: "Building AI agents, RAG systems, and scalable backend workflows that solve real business problems.",
  bio: "Software Engineer specializing in AI/ML, LLM-based agents, RAG systems, and backend development, with experience building production-oriented AI solutions and scalable data processing pipelines. I build full-stack AI applications that automate complex workflows and deliver measurable business value.",
  location: "Bengaluru, India",
  email: "arunmeena.mca@gmail.com",
  phone: "+91-8719838082",
  avatar: "",
  resumeAvailable: true,
};

export const social_accounts = [
  {
    id: "github",
    label: "GitHub",
    url: "https://github.com/ArunMeena-MCA",
    icon: "FaGithub",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/arun-meena-nitk/",
    icon: "FaLinkedin",
  },
  {
    id: "leetcode",
    label: "LeetCode",
    url: "https://leetcode.com/u/Arun_Meena/",
    icon: "SiLeetcode",
  },
];

export const educational_details = [
  {
    id: "edu1",
    degree: "Master of Computer Applications (MCA)",
    institution: "National Institute of Technology Karnataka (NITK), Surathkal",
    duration: "2023 — 2026",
    score: "CGPA: 8.19/10",
    highlight: "AIR 150 in NIMCET",
    description:
      "Focused on AI, machine learning, distributed systems, database systems, and software engineering fundamentals.",
  },
  {
    id: "edu2",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "School of Computer Science and IT, DAVV, Indore",
    duration: "2020 — 2023",
    score: "CGPA: 7.29/10",
    highlight: "",
    description: "Built a strong foundation in programming, algorithms, databases, and practical software development.",
  },
];

export const professional = [
  {
    id: "exp1",
    role: "Software Engineer - AI",
    company: "Profinch Solutions",
    duration: "Aug 2026 — Present",
    location: "Bengaluru, India",
    description:
      "Contribute to the AI Cell, delivering LLM-based agents, RAG solutions, and workflow automations for banking and financial services clients and internal products.",
    highlights: [
      "Built an HR Policy Assistant Agent using RAG with semantic search and agentic tool calling over Microsoft Teams and Zoho People, reducing employee HR query workload.",
      "Developed an MT–MX Translator for banking clients to convert between legacy SWIFT MT and ISO 20022 MX message formats.",
      "Delivered AI products and automation workflows for business-critical internal and client-facing systems.",
    ],
    tech: ["Python", "LangChain", "RAG", "AI Agents", "ChromaDB", "Semantic Search", "LLMs", "REST APIs"],
  },
  {
    id: "exp2",
    role: "Engineering Intern - Battery Innovation Centre",
    company: "OLA Electric",
    duration: "Jan 2026 — Aug 2026",
    location: "Bengaluru, India",
    description:
      "Built data automation pipelines and AI-integrated applications for battery research workflows, reducing manual effort and time across lab operations.",
    highlights: [
      "Built data automation pipelines for lab data extraction, preprocessing, and visualization, cutting processing time by 75%+ across 10,000+ jobs.",
      "Developed a computer vision defect detection application using YOLO and deep learning to identify defects in lithium-ion cells from CT scans.",
      "Delivered ML and AI-integrated applications with Django and React that automated research workflows.",
    ],
    tech: ["Python", "Django", "React.js", "YOLO", "Deep Learning", "Celery", "Redis", "WebSockets"],
  },
];

// -----------------------------------------------------------------------------
// PROJECTS
// Sourced from Arun's resumes and de-duplicated (the same project appeared
// across multiple resume versions in some cases). github/liveLink are left
// blank where no confirmed URL was available in the resumes — add real links
// any time; the Live Demo / View Code buttons appear automatically once a
// non-empty URL is set.
// -----------------------------------------------------------------------------
export const projects = [
  {
    id: "proj1",
    title: "HR Assistant Agent",
    builtAt: "Profinch Solutions",
    thumbnail: "/projects/HRAssistant.png",
    shortDescription:
      "AI-powered HR support system using RAG and agentic tool calling over internal employee systems.",
    fullDescription:
      "Built an AI-powered HR assistant using Retrieval-Augmented Generation (RAG) with LangChain, storing organizational HR documents as vector embeddings in ChromaDB for semantic retrieval. The solution uses Cohere Command A for grounded reasoning over retrieved context and integrates agentic tool calling with Microsoft Teams and Zoho People to support conversational access to HR information and employee services.",
    tech: ["Python", "LangChain", "ChromaDB", "RAG", "AI Agents", "Cohere"],
    github: "",
    liveLink: "",
    images: ["/projects/HRAssistant.png"],
  },
  {
    id: "proj2",
    title: "MT <-> MX Converter",
    builtAt: "Profinch Solutions",
    thumbnail: "/projects/MTMX.png",
    shortDescription:
      "AI-enabled MT/MX translation layer that converts Swift MT messages to ISO 20022 MX format with validation and status tracking.",
    fullDescription:
      "MT <-> MX Converter is a banking integration layer that reads MT message text files from Oracle FlexCube, applies YAML-defined MT-to-MX and MX-to-MT mapping rules, and passes the input to an LLM API for translation. The application uses YAML-driven business mapping definitions based on SWIFT standards and converts legacy MT messages into MX XML, then validates the result using YAML-defined validation rules over the generated XML before storing the final output into the FlexCube destination folder and updating the transaction status on the frontend dashboard. This project bridges legacy financial messaging with modern ISO 20022 ecosystems using LLMs, structured mapping definitions, and validation workflows.",
    tech: ["Python", "LLM APIs", "YAML", "Oracle FlexCube", "XML", "Validation Rules", "SWIFT Standards"],
    github: "",
    liveLink: "",
    images: ["/projects/MTMX.png"],
  },
  {
    id: "proj3",
    title: "Cell Defect Detection — CT Scan Defect Analysis System",
    builtAt: "OLA Electric",
    thumbnail: "/projects/CDD.png",
    shortDescription: "YOLO-based defect detection pipeline for lithium-ion cell CT scans.",
    fullDescription:
      "Built an automated CT scan video analysis pipeline that extracts frames and uses custom YOLO models trained on 2,000+ defect images with synthetic data augmentation, achieving 87–92% mAP. The system filters defects by inspection-zone intersection to reduce false positives and uses a WebSocket-based streaming layer to surface unique detections in real time, backed by a React interface and Django API for visualization and per-frame analysis.",
    tech: ["Python", "Django", "React.js", "YOLO", "WebSockets", "Computer Vision"],
    github: "",
    liveLink: "",
    images: ["/projects/CDD.png"],
  },
  {
    id: "proj4",
    title: "Cell Test Pipeline — Lab Data Processing & Monitoring System",
    builtAt: "OLA Electric",
    thumbnail: "/projects/CTP_1.png",
    shortDescription: "Scalable lab data pipeline for automated ingestion, processing, and job monitoring.",
    fullDescription:
      "Built an automated lab data pipeline that scans Google Drive mounted via rclone, matches directories using regex, and extracts multi-job testing data from Excel files for lithium-ion cell testing teams. The system uses eight job-specific processors to parse raw test data, calculate key parameters, and store plot-ready datasets as Parquet files, while Celery workers and Redis queues parallelize execution across 10,000+ jobs and reduce processing time by 75%+. A React dashboard provides real-time metrics and status monitoring for different job types.",
    tech: ["Django", "Celery", "Redis", "React.js", "Python", "Parquet"],
    github: "",
    liveLink: "",
    images: ["/projects/CTP_1.png", "/projects/CTP_2.png", "/projects/CTP_3.png", "/projects/CTP_4.png", "/projects/CTP_5.png"],
  },
  {
    id: "proj5",
    title: "Patent Scope Analyzer",
    builtAt: "OLA Electric",
    thumbnail: "/projects/patent-analyzer.png",
    shortDescription:
      "Multi-agent system that analyzes R&D reports and assesses patentability against existing filings.",
    fullDescription:
      "A multi-agent system, currently in progress, that analyzes R&D reports to assess patentability scope — identifying novel, already-filed, and improvement-ready candidates. A summarization agent condenses lengthy R&D reports before downstream analysis, backed by a structured prior-art dataset scraped and cleaned from four major patent databases including USPTO and Lens. A planned vector-embedding similarity search will retrieve relevant prior art as context, feeding a final LLM agent that synthesizes the report summary, extracted patentable elements, and similar patents into a patentability readiness score.",
    tech: ["Python", "LangChain", "LLM Agents", "Vector Embeddings", "NLP"],
    github: "",
    liveLink: "",
    images: ["/projects/patent-analyzer.png"],
  },
  {
    id: "proj6",
    title: "Coating Parameter Optimization using Machine Learning",
    builtAt: "OLA Electric",
    thumbnail: "/projects/coating-optimization.png",
    shortDescription: "ML system that predicts optimal electrode-coating parameters to cut material wastage.",
    fullDescription:
      "A machine-learning optimization system that predicts optimal pump speed and gap height for electrode coating from slurry properties and target mass loading. Random Forest and XGBoost regression models were trained and compared, with XGBoost selected for its superior predictive accuracy and generalization. Pairing the trained model with Differential Evolution optimization minimized operator trial iterations, achieving nearly a 3x reduction in electrode wastage and meaningfully improving coating process efficiency.",
    tech: ["Python", "Scikit-learn", "XGBoost", "Random Forest"],
    github: "",
    liveLink: "",
    images: ["/projects/coating-optimization.png"],
  },
  {
    id: "proj7",
    title: "EduVerse — Full-Stack Digital Learning Platform",
    builtAt: "Personal Project",
    thumbnail: "/projects/EduVerse_1.png",
    shortDescription: "MERN-stack platform for structured video lectures with secure uploads and student discussions.",
    fullDescription:
      "A digital learning platform built around structured video lectures — supporting secure uploads, student discussions and subscriptions, and an ad-free, distraction-free viewing experience. The backend is a modular Express.js + MongoDB service with REST APIs, Mongoose models, Multer for video metadata handling, and JWT + Bcrypt authentication. The frontend is a responsive React/Redux app styled with Tailwind CSS for seamless state management across devices.",
    tech: ["React.js", "Redux", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT"],
    github: "https://github.com/ArunMeena-MCA/EduVerse",
    liveLink: "https://eduverse-learn.vercel.app/",
    images: ["/projects/EduVerse_1.png", "/projects/EduVerse_2.png", "/projects/EduVerse_3.png", "/projects/EduVerse_4.png", "/projects/EduVerse_5.png", "/projects/EduVerse_6.png", "/projects/EduVerse_7.png"],
  },
  {
    id: "proj8",
    title: "Campus Trade",
    builtAt: "Personal Project",
    thumbnail: "/projects/CampusTrade_1.png",
    shortDescription: "MERN platform for students to buy, sell, and exchange items on campus.",
    fullDescription:
      "A full-stack web platform for buying, selling, and exchanging used goods within a college campus. Features secure authentication for registration and login with personalized profiles and transaction history, real-time messaging between buyers and sellers, and search/filter by category, title, and description — all backed by REST APIs built with Node.js, Express.js, and MongoDB/Mongoose.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/ArunMeena-MCA/Campus-Trade",
    liveLink: "https://campustrade-frontend.onrender.com/",
    images: ["/projects/CampusTrade_1.png", "/projects/CampusTrade_2.png", "/projects/CampusTrade_3.png", "/projects/CampusTrade_4.png", "/projects/CampusTrade_5.png", "/projects/CampusTrade_6.png"],
  },
  {
    id: "proj9",
    title: "Duplicate Question Detector",
    builtAt: "Personal Project",
    thumbnail: "/projects/duplicate-question-detector.png",
    shortDescription: "NLP system that detects duplicate question pairs using engineered similarity features.",
    fullDescription:
      "An NLP-based duplicate-question detection system built on the Quora Question Pairs dataset. Engineered 20+ linguistic and semantic features — token overlap, fuzzy string matching, longest common substring, and bag-of-words — to capture question-pair similarity, then trained and tuned Random Forest, XGBoost, and Logistic Regression models with RandomizedSearchCV, reaching 79% accuracy on unseen question pairs. Deployed on Render with a scalable data-processing and model-training pipeline.",
    tech: ["Python", "Scikit-learn", "XGBoost", "NLP"],
    github: "https://github.com/ArunMeena-MCA/Duplicate-Question-Detector",
    liveLink: "",
    images: ["/projects/duplicate-question-detector.png"],
  },
];

export const leetcode_manual_stats = {
  totalSolved: 535, // TODO: fill in your real total from https://leetcode.com/u/Arun_Meena/
  totalQuestions: 4000, // TODO: total questions available on LeetCode at time of update
  ranking: null,
  easy: { solved: 213, total: 1000 },
  medium: { solved: 289, total: 2000 },
  hard: { solved: 33, total: 1000 },
};

export const gfg_profile_url = "https://www.geeksforgeeks.org/profile/arunmee7ucl?tab=activity"; // TODO: your real GFG profile URL

export const gfg_manual_stats = {
  totalSolved: 155, // TODO: fill in your real total
  codingScore: 504,
  // instituteRank: 488,
  // school: 0,
  basic: 17,
  easy: 45,
  medium: 74,
  hard: 19,
};

export const site_meta = {
  analyticsPasswordHint:
    "Default analytics password is '1' — change it from the analytics dashboard after first login.",
};
