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
    thumbnail: "/projects/CTP_1.png",
    shortDescription:
      "AI-powered HR support system using RAG and agentic tool calling over internal employee systems.",
    fullDescription:
      "Built an AI-powered HR assistant using Retrieval-Augmented Generation (RAG) with LangChain, storing organizational HR documents as vector embeddings in ChromaDB for semantic retrieval. The solution uses Cohere Command A for grounded reasoning over retrieved context and integrates agentic tool calling with Microsoft Teams and Zoho People to support conversational access to HR information and employee services.",
    tech: ["Python", "LangChain", "ChromaDB", "RAG", "AI Agents", "Cohere"],
    github: "",
    liveLink: "",
    images: ["/projects/CTP_1.png"],
  },
  {
    id: "proj2",
    title: "Cell Defect Detection — CT Scan Defect Analysis System",
    thumbnail: "/projects/CTP_1.png",
    shortDescription: "YOLO-based defect detection pipeline for lithium-ion cell CT scans.",
    fullDescription:
      "Built an automated CT scan video analysis pipeline that extracts frames and uses custom YOLO models trained on 2,000+ defect images with synthetic data augmentation, achieving 87–92% mAP. The system filters defects by inspection-zone intersection to reduce false positives and uses a WebSocket-based streaming layer to surface unique detections in real time, backed by a React interface and Django API for visualization and per-frame analysis.",
    tech: ["Python", "Django", "React.js", "YOLO", "WebSockets", "Computer Vision"],
    github: "",
    liveLink: "",
    images: ["/projects/CTP_1.png"],
  },
  {
    id: "proj3",
    title: "Cell Test Pipeline — Lab Data Processing & Monitoring System",
    thumbnail: "/projects/CTP_1.png",
    shortDescription: "Scalable lab data pipeline for automated ingestion, processing, and job monitoring.",
    fullDescription:
      "Built an automated lab data pipeline that scans Google Drive mounted via rclone, matches directories using regex, and extracts multi-job testing data from Excel files for lithium-ion cell testing teams. The system uses eight job-specific processors to parse raw test data, calculate key parameters, and store plot-ready datasets as Parquet files, while Celery workers and Redis queues parallelize execution across 10,000+ jobs and reduce processing time by 75%+. A React dashboard provides real-time metrics and status monitoring for different job types.",
    tech: ["Django", "Celery", "Redis", "React.js", "Python", "Parquet"],
    github: "",
    liveLink: "",
    images: ["/projects/CTP_1.png", "/projects/CTP_2.png", "/projects/CTP_3.png", "/projects/CTP_4.png", "/projects/CTP_5.png"],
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
