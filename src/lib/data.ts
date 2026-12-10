export const developer = {
  name: "Aman Naryal",
  shortName: "Aman",
  location: "Thane, Maharashtra, India",
  email: "amannaryal5@gmail.com",
  phone: "7018868159",
  github: "https://github.com/amannaryal5-art",
  linkedin: "https://www.linkedin.com/in/aman-naryal-608034221",
  availability: "Open to full-time roles",
  tagline: "Full Stack Developer crafting intelligent, API-driven applications"
};

export type ProjectTechCategory = {
  title: string;
  items: string[];
};

export type ProjectVerification = {
  signature: string;
  copyQuery: string;
  steps: string[];
  snippet: string;
};

export type Project = {
  title: string;
  subtitle?: string;
  badge?: string;
  year?: string;
  summary: string[];
  /** Grouped stack for detailed project cards (optional). */
  techUsed?: ProjectTechCategory[];
  category: "fullstack" | "ai" | "enterprise";
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  comingSoon?: boolean;
  verification?: ProjectVerification;
};

export const chromatoTechUsed: ProjectTechCategory[] = [
  {
    title: "Frontend & Architecture",
    items: ["WordPress", "PHP", "Bootstrap 5", "jQuery", "Responsive CSS3"]
  },
  {
    title: "Backend & Systems",
    items: ["MySQL", "Apache / Nginx", "REST Forms", "SMTP Gateway"]
  },
  {
    title: "Production & Maintenance",
    items: ["Feature Dev", "Technical SEO", "Speed Optimization", "Live Bugfixes"]
  }
];

export const chromatoCropCareTechUsed: ProjectTechCategory[] = [
  {
    title: "Frontend & UI",
    items: ["Vanilla HTML5", "CSS3", "JavaScript (ES6+)", "Responsive Design", "WebP / Video Optimisation"]
  },
  {
    title: "Architecture & Delivery",
    items: ["Static Site", "Vercel", "Multi-language (EN / HI / MR)", "Semantic SEO", "Performance Optimisation"]
  },
  {
    title: "Features Engineered",
    items: ["Guided Product Finder", "WhatsApp Enquiry Flow", "11-Product Catalog", "Agronomic Resource Centre", "Contact & Enquiry Forms"]
  }
];

export const threadsAppTechUsed: ProjectTechCategory[] = [
  {
    title: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS"]
  },
  {
    title: "Backend & integrations",
    items: ["Node.js", "Express.js", "PostgreSQL", "Razorpay", "Shiprocket", "NextAuth"]
  }
];

export const crieTechUsed: ProjectTechCategory[] = [
  {
    title: "Backend",
    items: ["Python", "FastAPI", "SQLite", "Uvicorn", "Groq LLM", "APScheduler"]
  },
  {
    title: "Frontend",
    items: ["React", "Vite", "Tailwind CSS", "TanStack Query", "Zustand", "Recharts"]
  },
  {
    title: "Platform",
    items: ["X-API-Key Auth", "Role-based Access", "FastAPI + Vercel"]
  }
];

export const projects: Project[] = [
  {
    title: "Chromato Scientific",
    subtitle: "Website Maintenance & Feature Engineering",
    badge: "Production Client",
    year: "Live",
    summary: [
      "Actively maintaining and engineering new features for Chromato Scientific Pvt. Ltd. (pharmaceutical reference standards & chemical synthesis).",
      "Building UI modules, CAS catalog search flows, speed/SEO optimizations, and live production bugfixes with developer signature in source."
    ],
    techUsed: chromatoTechUsed,
    category: "enterprise",
    liveUrl: "https://chromatoscientific.com/",
    verification: {
      signature: "Website Development & Maintenance | Developer: Aman Naryal",
      copyQuery: "Aman Naryal",
      steps: [
        "Open chromatoscientific.com in your browser",
        "Right-click anywhere and select 'Inspect' (or press Ctrl + U / Cmd + Option + U to View Source)",
        "Press Ctrl + F (or Cmd + F) and search for 'Aman Naryal'",
        "Locate the official maintenance & development credit in the production source code"
      ],
      snippet: `<!--\nWebsite Development & Maintenance\nDeveloper: Aman Naryal\n-->`
    }
  },
  {
    title: "Chromato Crop Care",
    subtitle: "Full-Stack AgriTech Brand Website — Built from Scratch",
    badge: "Built & Launched",
    year: "Live",
    summary: [
      "Designed and built the complete brand website for Chromato Crop Care — the agricultural division of Chromato Scientific Pvt. Ltd. — from zero to production launch.",
      "Engineered a cinematic, science-forward platform featuring 11-product catalog, guided crop-stage product finder, multi-language support (EN/HI/MR), WhatsApp enquiry flows, and an agronomic resource centre for Indian farmers.",
      "Delivered with sub-2s load, Vercel edge deployment, full mobile responsiveness, and semantic SEO across Maharashtra & India markets."
    ],
    techUsed: chromatoCropCareTechUsed,
    category: "enterprise",
    liveUrl: "https://www.chromatocropcare.com/"
  },
  {
    title: "ThreadsApp",
    subtitle: "Full-Stack Fashion E-Commerce Platform",
    badge: "Full Stack App",
    year: "2026",
    summary: [
      "Complete fashion e-commerce ecosystem featuring a high-converting customer storefront and comprehensive admin management suite.",
      "Engineered on Next.js, Node.js, and PostgreSQL with integrated Razorpay payments, Shiprocket logistics APIs, and NextAuth security."
    ],
    techUsed: threadsAppTechUsed,
    category: "fullstack",
    githubUrl: "https://github.com/amannaryal5-art/Threadsapp"
  },
  {
    title: "CRIE v3.0",
    subtitle: "Cyber Risk Intelligence & Threat Scan Engine",
    badge: "AI & Threat Intel",
    year: "2026",
    summary: [
      "Full-stack cyber threat intelligence platform analyzing suspicious web assets, malware artifacts, IOCs, and monitored digital assets.",
      "Engineered with FastAPI backend, Groq LLM fusion scans, ARIA monitoring feeds, and high-performance React dashboard."
    ],
    techUsed: crieTechUsed,
    category: "fullstack",
    githubUrl: "https://github.com/amannaryal5-art/risk_intelligence_system",
    liveUrl: "https://risk-intelligence-system.vercel.app/"
  }
];

export type ExperienceEntry = {
  period: string;
  company?: string;
  role: string;
  location?: string;
  outcome?: string;
  badge?: string;
  badgeTone?: "accent" | "cyan" | "emerald";
  tags: string[];
  detail: string;
  current?: boolean;
};

export const experienceEntries: ExperienceEntry[] = [
  {
    period: "Sep 2026 - Present",
    company: "Chromato Scientific Pvt. Ltd.",
    role: "Digital Marketing Manager",
    location: "Thane West, Maharashtra, India",
    badge: "Current",
    badgeTone: "accent",
    tags: ["Digital Marketing", "Social Media", "Brand Strategy", "Content Marketing", "SEO"],
    detail:
      "Leading digital marketing initiatives in a permanent capacity within the Marketing & Social Media Department at Chromato Scientific Pvt. Ltd., a pharmaceutical-grade reference standards manufacturer. Spearheading digital brand presence, multi-channel social media strategy, SEO, and marketing communications across both Chromato Scientific and its agricultural division, Chromato Crop Care.",
    current: true
  },
  {
    period: "Feb 2026 - May 2026",
    company: "CognexiaAI LLP",
    role: "Trainee Engineer",
    location: "Navi Mumbai, India",
    badge: "Worked",
    tags: ["Node.js", "TypeScript", "PostgreSQL", "Full Stack"],
    detail:
      "Worked as a Trainee Engineer at CognexiaAI, contributing to intelligent, API-driven systems and building practical engineering experience in a professional product environment."
  },
  {
    period: "Aug 2025 - Feb 2026",
    company: "SETTribe LLP",
    role: "Trainee Software Engineer (Intern)",
    location: "Pune, India",
    tags: ["Full Stack Development", "Software Documentation"],
    detail:
      "Completed an intensive Full Stack Development training program with SEED Infotech Ltd, followed by real project work involving software development, requirement understanding, and technical documentation at SETTribe LLP."
  },
  {
    period: "2024 - 2026",
    company: "Chandigarh University (Online)",
    role: "Master of Computer Applications (MCA)",
    location: "Online Program",
    outcome: "CGPA: 8.50 / 10",
    badge: "Education",
    badgeTone: "cyan",
    tags: [
      "Python",
      "Machine Learning",
      "Web Development",
      "Algorithms",
      "Cyber Security",
      "Database Systems"
    ],
    detail:
      "Completed MCA at Chandigarh University with a strong academic record (CGPA 8.50). Coursework spanned advanced database systems, machine learning, web application development, algorithms, and cyber security - directly supporting my full stack engineering work."
  },
  {
    period: "2021 - 2024",
    company: "Himachal Pradesh University",
    role: "Bachelor of Computer Applications (BCA)",
    location: "Laureate Institute of Information & Technology, Kangra",
    outcome: "CGPA: 6.97 / 10 | Grade: A+",
    badge: "Education",
    badgeTone: "cyan",
    tags: [
      "C++",
      "DBMS",
      "Computer Networks",
      "Web Design",
      "Software Engineering",
      "Operating Systems"
    ],
    detail:
      "Completed BCA from Himachal Pradesh University with a CGPA of 6.97 (Grade A+). Coursework covered core CS fundamentals including OOP, databases, networking, and web design - forming the foundation for my full stack development journey."
  },
  {
    period: "March 2023 - May 2023",
    company: "E-Max Council / Aim Clear Technology Computer Institute",
    role: "CCA - Certificate in Computer Application",
    location: "Jwalamukhi, Kangra, HP",
    badge: "Certification",
    badgeTone: "emerald",
    tags: ["MS Office", "DOS", "Windows", "C Programming", "Internet", "Tally"],
    detail:
      "Completed CCA certification with 80% marks (A Grade). Covered computer fundamentals, MS Office suite, DOS/Windows, internet basics, C programming, and practical lab work."
  },
  {
    period: "June 2023 - November 2023",
    company: "E-Max Council / Aim Clear Technology Computer Institute",
    role: "DPWD - Diploma in Programming and Web Designing",
    location: "Jwalamukhi, Kangra, HP",
    badge: "Certification",
    badgeTone: "emerald",
    tags: ["C Language", "C++", "Visual Basic.NET", "ASP.NET", "Python", "JavaScript", "CSS"],
    detail:
      "Completed Diploma in Programming and Web Designing with 90% marks (A+ Grade). Covered multi-language programming including C, C++, Python, JavaScript, ASP.NET, and web design fundamentals - marking the beginning of my software development journey."
  },
  {
    period: "During BCA",
    company: "Spoken Tutorial Project, IIT Bombay",
    role: "JavaScript Training",
    location: "Laureate Institute of Management & Information Technology",
    badge: "Certification",
    badgeTone: "emerald",
    tags: ["JavaScript", "Web Development", "Front-End"],
    detail:
      "Completed structured JavaScript training and assessment through the Spoken Tutorial Project at IIT Bombay, strengthening core front-end development skills."
  },
  {
    period: "During BCA",
    company: "Spoken Tutorial Project, IIT Bombay",
    role: "CSS Training",
    location: "Laureate Institute of Management & Information Technology",
    badge: "Certification",
    badgeTone: "emerald",
    tags: ["CSS", "Responsive Design", "Front-End"],
    detail:
      "Completed CSS training through IIT Bombay's Spoken Tutorial Project, with focus on styling fundamentals, layout techniques, and practical interface development."
  },
  {
    period: "During BCA",
    company: "Spoken Tutorial Project, IIT Bombay",
    role: "HTML Training",
    location: "Laureate Institute of Management & Information Technology",
    badge: "Certification",
    badgeTone: "emerald",
    tags: ["HTML", "Semantic Markup", "Web Fundamentals"],
    detail:
      "Completed HTML training through the Spoken Tutorial Project at IIT Bombay, building a solid foundation in semantic markup and core web page structure."
  },
  {
    period: "2019 - 2021",
    company: "HP Board of School Education",
    role: "Senior Secondary (Class XII) - Commerce",
    location: "Govt. Sr. Sec. School, Kathog, District Kangra",
    outcome: "First Division | 314 / 500 Marks",
    badge: "Education",
    badgeTone: "cyan",
    tags: [
      "Accountancy",
      "Business Studies",
      "Economics",
      "English",
      "Physical Education"
    ],
    detail:
      "Passed Senior Secondary examination in Commerce stream from HP Board of School Education with First Division, securing 314/500 marks."
  },
  {
    period: "2019",
    company: "CBSE",
    role: "Secondary School (Class X)",
    location: "Shivalik International Convent School, Jwalamukhi, Kangra",
    outcome: "Passed | 218 / 500 Marks",
    badge: "Education",
    badgeTone: "cyan",
    tags: [
      "Mathematics",
      "Science",
      "English",
      "Hindi",
      "Social Science",
      "Foundation of IT"
    ],
    detail:
      "Passed CBSE Class X board examination from Shivalik International Convent School, Kangra. Demonstrated early interest in technology with Foundation of IT as an additional subject."
  }
];
