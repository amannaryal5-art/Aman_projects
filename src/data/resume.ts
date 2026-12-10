import type { ProjectTechCategory } from "@/lib/data";
import { chromatoTechUsed, chromatoCropCareTechUsed, crieTechUsed, developer, threadsAppTechUsed } from "@/lib/data";

export const resumeProfile = {
  name: developer.name,
  title: "Full Stack Developer - APIs, Products & Scalable Web Apps",
  location: developer.location,
  email: developer.email,
  phone: developer.phone,
  github: developer.github,
  linkedin: developer.linkedin,
  status: developer.availability,
  resumePdf: "/resume.pdf"
};

export const resumeSummary =
  "Full Stack Developer specializing in Node.js, TypeScript, and PostgreSQL. I build scalable APIs and deliver end-to-end products. Experienced in enterprise web maintenance and API-driven application development.";

export type ResumeExperience = {
  company: string;
  role: string;
  period: string;
  location?: string;
  tags: string[];
  description: string;
};

export const experience: ResumeExperience[] = [
  {
    company: "Chromato Scientific Pvt. Ltd.",
    role: "Digital Marketing Manager",
    period: "Sep 2026 - Present",
    location: "Thane West, Maharashtra, India",
    tags: ["Digital Marketing", "Social Media", "Brand Strategy", "Content Marketing", "SEO"],
    description:
      "Leading digital marketing and brand strategy in a permanent role within the Marketing & Social Media Department. Spearheading digital brand presence, multi-channel social media campaigns, SEO, and marketing communications for Chromato Scientific and its agricultural division, Chromato Crop Care — serving both B2B pharmaceutical and agri-input markets."
  },
  {
    company: "CognexiaAI LLP",
    role: "Trainee Engineer",
    period: "Feb 2026 - May 2026",
    location: "Navi Mumbai, India",
    tags: ["Node.js", "TypeScript", "PostgreSQL", "Full Stack"],
    description:
      "Contributed to intelligent, API-driven systems at CognexiaAI. Built production-grade application features and gained hands-on experience in a professional product environment."
  },
  {
    company: "SETTribe LLP",
    role: "Trainee Software Engineer (Intern)",
    period: "Aug 2025 - Feb 2026",
    location: "Pune, India",
    tags: ["Full Stack Development", "Software Documentation"],
    description:
      "Completed Full Stack Development training with SEED Infotech Ltd. Delivered real project work including software development, requirement analysis, and technical documentation."
  }
];

export type EducationEntry = {
  institution: string;
  degree: string;
  period: string;
  result?: string;
  campus?: string;
  tags: string[];
};

export const education: EducationEntry[] = [
  {
    institution: "Chandigarh University",
    degree: "Master of Computer Applications (MCA)",
    period: "2024 - 2026",
    result: "CGPA: 8.50",
    campus: "Online Program",
    tags: ["Python", "Machine Learning", "Web Development", "Algorithms", "Cyber Security", "Database Systems"]
  },
  {
    institution: "Himachal Pradesh University",
    degree: "Bachelor of Computer Applications (BCA)",
    period: "2021 - 2024",
    result: "CGPA: 6.97",
    campus: "Laureate Institute of Information Technology, Kangra",
    tags: ["C++", "DBMS", "Computer Networks", "Web Design", "Software Engineering"]
  },
  {
    institution: "Himachal Pradesh Board of School Education",
    degree: "Senior Secondary Examination (Class XII), Commerce",
    period: "2019 - 2021",
    result: "314/500 Marks | First Division",
    campus: "Government Senior Secondary School, Kathog, Kangra",
    tags: ["Accountancy", "Business Studies", "Economics", "English", "Physical Education"]
  },
  {
    institution: "Central Board of Secondary Education (CBSE)",
    degree: "Secondary Examination (Class X)",
    period: "2019",
    result: "218/500 Marks | Pass",
    campus: "Shivalik International Convent School, Jwalamukhi, Kangra",
    tags: ["Mathematics", "Science", "English", "Hindi", "Social Science", "Information Technology"]
  }
];

export type CertificationEntry = {
  name: string;
  issuer: string;
  period: string;
  detail: string;
};

export const certifications: CertificationEntry[] = [
  {
    name: "CCA - Certificate in Computer Application",
    issuer: "E-Max Council / Aim Clear Technology Computer Institute",
    period: "March 2023 - May 2023",
    detail: "Covered MS Office, DOS, Windows, internet basics, C programming, and practical lab work."
  },
  {
    name: "DPWD - Diploma in Programming and Web Designing",
    issuer: "E-Max Council / Aim Clear Technology Computer Institute",
    period: "June 2023 - November 2023",
    detail: "Covered C, C++, Python, JavaScript, ASP.NET, and core web design fundamentals."
  },
  {
    name: "JavaScript Training",
    issuer: "Spoken Tutorial Project, IIT Bombay",
    period: "During BCA",
    detail:
      "Completed structured JavaScript training and online assessment through the Spoken Tutorial Project at IIT Bombay, supported by Laureate Institute of Management & Information Technology."
  },
  {
    name: "CSS Training",
    issuer: "Spoken Tutorial Project, IIT Bombay",
    period: "During BCA",
    detail:
      "Completed CSS training focused on styling fundamentals, layout techniques, and practical front-end development concepts through IIT Bombay's Spoken Tutorial Project."
  },
  {
    name: "HTML Training",
    issuer: "Spoken Tutorial Project, IIT Bombay",
    period: "During BCA",
    detail:
      "Completed HTML training covering semantic structure and core web page development concepts through the Spoken Tutorial Project at IIT Bombay."
  }
];

export type ResumeProject = {
  title: string;
  subtitle?: string;
  badge?: string;
  summary: string[];
  techUsed?: ProjectTechCategory[];
  githubUrl?: string;
  liveUrl?: string;
  verificationNote?: string;
};

export const projects: ResumeProject[] = [
  {
    title: "Chromato Scientific",
    subtitle: "Website Maintenance & Feature Development",
    badge: "Ongoing Maintenance & Dev",
    summary: [
      "Actively maintaining and engineering new features for Chromato Scientific Pvt. Ltd. (an international manufacturer of pharmaceutical reference standards, API impurities, and deuterated compounds).",
      "Building new UI modules and enhancing functionality on top of the established production platform, including inquiry flows and chemical catalog listings.",
      "Handling regular technical maintenance: resolving production bugs, optimizing page load speeds, refining mobile responsiveness, and updating SEO schema architectures.",
      "Verifiable in production source: Official 'Website Development & Maintenance' developer signature credited to Aman Naryal."
    ],
    techUsed: chromatoTechUsed,
    liveUrl: "https://chromatoscientific.com/",
    verificationNote: "Official Development & Maintenance credit in live source code (Developer: Aman Naryal)"
  },
  {
    title: "Chromato Crop Care",
    subtitle: "Full-Stack AgriTech Brand Website — Built from Scratch",
    badge: "Built & Launched",
    summary: [
      "Designed and built the entire brand website for Chromato Crop Care — agricultural division of Chromato Scientific Pvt. Ltd. — from scratch to production launch.",
      "Engineered a cinematic, science-forward platform with 11-product catalog, guided crop-stage product finder (Cotton, Soybean, Sugarcane & 7 more), WhatsApp enquiry flows, and agronomic resource centre.",
      "Implemented multi-language support (English, Hindi, Marathi) for Maharashtra & India-wide reach, targeting farmers, dealers, and agribusinesses.",
      "Delivered full mobile responsiveness, Vercel edge deployment, semantic SEO, and sub-2s page load with field-validated formulation data for 30+ crops."
    ],
    techUsed: chromatoCropCareTechUsed,
    liveUrl: "https://www.chromatocropcare.com/"
  },
  {
    title: "ThreadsApp",
    summary: [
      "Fashion e-commerce with a customer storefront and admin dashboard.",
      "Next.js and Node.js on PostgreSQL; Razorpay, Shiprocket, and NextAuth for checkout, shipping, and secure access."
    ],
    techUsed: threadsAppTechUsed,
    githubUrl: "https://github.com/amannaryal5-art/Threadsapp"
  },
  {
    title: "CRIE v3.0 - Cyber Risk Intelligence Engine",
    summary: [
      "Full-stack platform for analyzing suspicious text, websites, malware, IOCs, and monitored assets.",
      "FastAPI engines for risk scoring, threat intel, fusion scans, cases, ARIA monitoring, alerts, and reports.",
      "React dashboard with API-key login, role-based access, and production-ready FastAPI or Vercel deployment."
    ],
    techUsed: crieTechUsed,
    githubUrl: "https://github.com/amannaryal5-art/risk_intelligence_system",
    liveUrl: "https://risk-intelligence-system.vercel.app/"
  }
];

export const skillGroups = [
  {
    title: "Backend & APIs",
    items: [
      "Node.js",
      "Express.js",
      "NestJS",
      "REST API",
      "Python",
      "FastAPI"
    ]
  },
  {
    title: "Frontend & UI Systems",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Framer Motion",
      "Radix UI",
      "HTML",
      "CSS",
      "Responsive Design",
      "Semantic Markup"
    ]
  },
  {
    title: "Databases & ORMs",
    items: ["PostgreSQL", "Sequelize", "TypeORM", "SQL", "pgAdmin"]
  },
  {
    title: "Auth, Integrations & Platforms",
    items: [
      "NextAuth",
      "Firebase",
      "Razorpay",
      "Shiprocket",
      "Cloudinary",
      "Nodemailer",
      "Twilio"
    ]
  },
  {
    title: "Delivery, Tooling & AI",
    items: [
      "Git",
      "GitHub",
      "Vercel",
      "Postman",
      "Monorepo Workflow",
      "Prompt Engineering",
      "GitHub Copilot",
      "AI-assisted Development"
    ]
  }
];
