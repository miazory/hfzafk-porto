/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useSpring, AnimatePresence } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  Briefcase, 
  GraduationCap, 
  Code2, 
  Cpu, 
  Database, 
  Globe, 
  ChevronRight,
  ExternalLink,
  MessageSquare,
  Terminal,
  Layers,
  ArrowUpRight,
  Award,
  Phone,
  MapPin,
  Sparkles,
  CheckCircle2,
  Shield,
  Search,
  BookOpen,
  Send,
  Copy,
  Check,
  Code
} from "lucide-react";
import { useState, useEffect, useRef, FormEvent } from "react";

// --- Types ---
interface Experience {
  title: string;
  company: string;
  agency?: string;
  period: string;
  location: string;
  description: string[];
  skills: string[];
  category: "lead" | "developer" | "support";
}

interface Project {
  title: string;
  category: string;
  techStack: string[];
  description: string;
  features: string[];
  link?: string;
}

interface Certification {
  name: string;
  issuer: string;
  year: string;
  details?: string;
}

// --- Data ---
const experiences: Experience[] = [
  {
    title: "Solutions Engineer & Assistant Project Manager",
    company: "Indosat Ooredoo Hutchison",
    agency: "PT. Tech Mahindra Indonesia",
    period: "Jan 2026 - Present",
    location: "Jakarta, DKI Jakarta",
    category: "lead",
    description: [
      "Led end-to-end technical solution design using Jira to translate business requirements into scalable system architectures for ERP environments.",
      "Acted as the primary liaison between business stakeholders and technical teams, ensuring complete operational alignment.",
      "Designed and optimized database configurations to improve availability and performance for high-traffic data pipelines.",
      "Managed cross-functional project execution, prioritizing backlogs and timelines in a Scrum-based environment to guarantee delivery success."
    ],
    skills: ["Business Development", "Business Analysis", "Stakeholder Management", "System Architecture", "Scrum", "Jira", "ERP Systems"]
  },
  {
    title: "Software Engineer (Data & Integrity Lead)",
    company: "Indosat Ooredoo Hutchison",
    agency: "PT. Tech Mahindra Indonesia",
    period: "Jul 2023 - Present",
    location: "Jakarta, DKI Jakarta",
    category: "lead",
    description: [
      "Served as Technical Lead and PIC for production systems, managing incident response and maintaining the lifecycle of critical services.",
      "Managed configuration and data integrity teams, overseeing task delegation and progress monitoring via Jira boards.",
      "Maintained a 95% on-time completion rate for periodic system releases and updates using CI/CD and Agile practices.",
      "Performed Root Cause Analysis (RCA) on system and database disruptions to minimize downtime and ensure high availability.",
      "Analyzed large-scale datasets using SQL (Oracle) to support service performance monitoring and data-driven decision-making.",
      "Managed system configurations for vouchers and USSD workflows, directly impacting company transaction revenue.",
      "Optimized operational efficiency through process standardization, release documentation, and workflow orchestration improvements."
    ],
    skills: ["Oracle Database", "SQL Queries", "Unix Core", "Data Integrity", "CI/CD", "USSD Workflow", "RCA Analysis"]
  },
  {
    title: "Software Engineer (Frontend - Angular Developer)",
    company: "Indosat Ooredoo Hutchison",
    agency: "PT. Tech Mahindra Indonesia",
    period: "Aug 2022 - Jul 2023",
    location: "Jakarta, DKI Jakarta",
    category: "developer",
    description: [
      "Redeveloped the Tri customer registration system using Angular to enhance performance and UX for large-scale user bases (https://registrasi.tri.co.id/).",
      "Membangun dashboard internal berbasis CRUD untuk monitoring aktivitas tim dan operasional sistem.",
      "Mengintegrasikan frontend dengan API backend serta menerapkan fitur keamanan seperti Google reCAPTCHA."
    ],
    skills: ["Angular", "TypeScript", "Google reCAPTCHA", "UX/UI Design", "CRUD Systems", "API Integration"]
  },
  {
    title: "Backend Developer",
    company: "Bank BRI (Project Based)",
    period: "Mar 2023 - June 2023",
    location: "Jakarta, DKI Jakarta",
    category: "developer",
    description: [
      "Architected and developed secure, scalable RESTful APIs using Python (Flask) to facilitate seamless AI-ready integration between internal banking systems.",
      "Managed backend integration with MS SQL Server, MySQL, and PostgreSQL to support real-time data validation and High Availability (HA) system performance.",
      "Implemented complex business logic and strict input validation within data processing pipelines to ensure security and integrity for financial data."
    ],
    skills: ["Python", "Flask", "RESTful APIs", "PostgreSQL", "MS SQL Server", "MySQL", "Data Validation", "High Availability"]
  },
  {
    title: "System Analyst & IT Support",
    company: "Singaperbangsa Karawang University",
    period: "Sep 2021 - Jul 2022",
    location: "Karawang, West Java",
    category: "support",
    description: [
      "Conducted data cleansing and analysis for over 32,000 asset and financial records, ensuring data integrity and consistency for administrative governance.",
      "Led development initiatives for a Moodle-based LMS to support the digitalization of academic processes.",
      "Managed campus network infrastructure and daily technical support to ensure system connectivity and operational continuity.",
      "Served as IT Operator in handling technical implementations for national admissions tests (SBMPTN & SMPTN 2022)."
    ],
    skills: ["Moodle LMS", "System Analysis", "Data Cleansing", "Network Infrastructure", "Troubleshooting", "LAN Installation"]
  },
  {
    title: "Data Administrator & Content Creator",
    company: "SDN 21 Payakumbuh",
    period: "Jul 2020 - Jul 2021",
    location: "Payakumbuh, West Sumatera",
    category: "support",
    description: [
      "Managed school inventory databases and compiled accurate asset reports for audit and educational reporting purposes.",
      "Designed interactive multimedia learning materials and produced digital educational videos to improve teaching effectiveness."
    ],
    skills: ["Data Entry", "Database Management", "Content Creation", "Multimedia Design"]
  },
  {
    title: "IT Support",
    company: "Diskominfo Payakumbuh",
    period: "Jun 2019 - Jun 2020",
    location: "Payakumbuh, West Sumatera",
    category: "support",
    description: [
      "Monitored secure data transmission flows to guarantee Information Confidentiality and integrity for governmental communications.",
      "Managed and optimized local network infrastructure (LAN/WLAN), ensuring stable connectivity to support daily operations."
    ],
    skills: ["Information Security", "Network Optimization", "LAN/WLAN", "IT Support"]
  }
];

const projects: Project[] = [
  {
    title: "RAG Based Contextual AI Chatbot",
    category: "AI & Large Language Models",
    techStack: ["Python", "Hugging Face", "LLaMA", "Kaggle", "Vector DB"],
    description: "Developed a Retrieval-Augmented Generation (RAG) based chatbot designed to answer domain-specific queries accurately by retrieving context from structured datasets.",
    features: [
      "Integrated LLaMA models via Hugging Face to generate natural responses.",
      "Mitigated LLM hallucinations by strictly grounding answers in relevant local data pipelines.",
      "Supported querying over structured CSV formats with indexing."
    ]
  },
  {
    title: "AI Powered News Analysis & Validation Pipeline",
    category: "AI Workflow Automation",
    techStack: ["n8n", "Google Gemini AI", "REST APIs", "Telegram Bot"],
    description: "An automated system to collect news from web sources and apply generative AI models to validate information credibility and provide summary alerts.",
    features: [
      "Built automated scraping workflows to collect news from X and Google News.",
      "Implemented LLM chains using Google Gemini to summarize key events.",
      "Dynamically generated interactive Q&A validation sessions delivered via Telegram bots."
    ]
  },
  {
    title: "Automated Invoice Data Extraction System",
    category: "Computer Vision & OCR",
    techStack: ["n8n", "AI/ML Vision", "Webhooks", "Google Sheets API"],
    description: "An intelligent invoice processing system that eliminates manual data entry by extracting key variables from scanned invoices automatically.",
    features: [
      "Designed real-time automation pipelines to ingest PDFs and images via webhooks.",
      "Utilized AI Vision nodes to extract complex structured data from unstructured invoices.",
      "Integrated automated verification rules before populating Google Sheets within the model lifecycle."
    ]
  },
  {
    title: "Tri Provider Registration Web System",
    category: "Enterprise Web Development",
    techStack: ["Angular", "TypeScript", "Google reCAPTCHA", "REST APIs"],
    description: "Rebuilt the customer registration platform for Tri Provider to handle heavy transactional volume smoothly with high security.",
    features: [
      "Optimized load speeds and responsive interfaces for a massive Indonesian user base.",
      "Secured API endpoints and implemented protective validation using Google reCAPTCHA.",
      "Link: https://registrasi.tri.co.id/"
    ]
  }
];

const certifications: Certification[] = [
  {
    name: "Alibaba Cloud Associate (ACA) - Big Data Certification",
    issuer: "Alibaba Cloud",
    year: "2024",
    details: "Hands-on experience with large dataset processing and MySQL DataWorks integration."
  },
  {
    name: "Alibaba Cloud Associate (ACA) - Cloud Security Certification",
    issuer: "Alibaba Cloud",
    year: "2024",
    details: "Focus on Server Guard, Web Application Firewall (WAF), and Anti-DDoS Pro."
  },
  {
    name: "Google Cybersecurity Professional Certificate V2",
    issuer: "Google / Coursera",
    year: "2024",
    details: "End-to-end security analytics, system vulnerabilities, and threat response."
  },
  {
    name: "Google AI Essentials V1",
    issuer: "Google",
    year: "2024",
    details: "Advanced prompt design, productivity workflows, and AI ethics."
  },
  {
    name: "Security Operating Center Analyst (Blue Team)",
    issuer: "SOC Certification",
    year: "2024",
    details: "Incident handling, network traffic monitoring, and vulnerability assessments."
  },
  {
    name: "System Operator Certification (SOC)",
    issuer: "EC-Council",
    year: "2023",
    details: "Enterprise systems administration and cybersecurity protocols."
  },
  {
    name: "Machine Learning Specialist",
    issuer: "Kementerian Kominfo RI",
    year: "2023",
    details: "Government-certified training in machine learning pipelines and implementation."
  }
];

// --- Simulated Terminal Output generator ---
const terminalCommands = {
  help: `Available commands:
  - about           : Show summary of Hafiz Abdul Fatah Kurniawan
  - skills          : List core tech stack and competencies
  - education       : Display academic qualifications (S1 & S2)
  - latest_project  : Highlight current flagship AI project
  - certs           : Show verified industry certifications
  - clear           : Clear the terminal console`,
  about: `NAME: Hafiz Abdul Fatah Kurniawan
ROLE: Solutions Engineer & AI Specialist
LOCATION: Jakarta, Indonesia
DEGREE: S2 Computer Science (Master)
SUMMARY: Over 7 years of specialized experience in software engineering, database optimization, and implementing LLM applications. Expert at bridging technical architecture with executive business objectives.`,
  skills: `=== TECHNICAL COMPETENCIES ===
[AI & Automation] : LLaMA, Google Gemini, RAG, Prompt Engineering, n8n, AI Pipelines
[Programming]    : Python (Flask), Java, TypeScript, RESTful APIs, Angular
[Databases]      : Oracle Database, PostgreSQL, MS SQL Server, MySQL
[Security & Ops] : Cloud Security, Data Governance, CI/CD, Network Monitoring`,
  education: `=== ACADEMIC EXCELLENCE ===
• S2 - Master Degree in Computer Science
  IPB University - Bogor | Focus: Data Science, Data Analytics, and Cybersecurity
• S1 - Bachelor Degree in Informatics Engineering
  Singaperbangsa Karawang University | Focus: Software Development`,
  latest_project: `=== FLAGSHIP AI IMPLEMENTATION ===
Project: Contextual RAG Chatbot with LLaMA
Features:
- Mitigates LLM hallucinations via local vector embeddings.
- Answers domain-specific queries with context extracted from large-scale structured CSVs.
- Custom REST API endpoints running optimized Python backend.`,
  certs: `=== VERIFIED CERTIFICATIONS ===
[✓] Alibaba Cloud Associate - Big Data (2024)
[✓] Alibaba Cloud Associate - Cloud Security (2024)
[✓] Google Cybersecurity Professional V2
[✓] Google AI Essentials V1
[✓] EC-Council System Operator (SOC)`
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Terminal Simulator State
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalHistory, setTerminalHistory] = useState<{ cmd: string; output: string }[]>([
    { cmd: "system_init", output: "Welcome to Hafiz Abdul Fatah Kurniawan's interactive terminal. Type 'help' to see available commands." }
  ]);
  const terminalBottomRef = useRef<HTMLDivElement>(null);

  // Active UI filters
  const [expCategory, setExpCategory] = useState<"all" | "lead" | "developer" | "support">("all");
  const [activeTab, setActiveTab] = useState<"experience" | "projects" | "education_certs">("experience");
  const [expandedExp, setExpandedExp] = useState<number | null>(0);

  // Contact form state
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  useEffect(() => {
    terminalBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [terminalHistory]);

  const handleCommand = (cmdText: string) => {
    const cleanCmd = cmdText.trim().toLowerCase();
    if (!cleanCmd) return;

    if (cleanCmd === "clear") {
      setTerminalHistory([]);
      setTerminalInput("");
      return;
    }

    const outputText = terminalCommands[cleanCmd as keyof typeof terminalCommands] 
      || `Command not found: '${cleanCmd}'. Type 'help' for available commands.`;

    setTerminalHistory(prev => [...prev, { cmd: cmdText, output: outputText }]);
    setTerminalInput("");
  };

  const copyToClipboard = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (formState.name && formState.email && formState.message) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormState({ name: "", email: "", message: "" });
      }, 4000);
    }
  };

  return (
    <div className="bg-zinc-950 text-zinc-100 min-h-screen relative selection:bg-blue-500/30 selection:text-blue-300 antialiased font-sans">
      
      {/* Decorative Grid and Ambient Lights */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      
      {/* Top Reading Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-600 origin-left z-[100]"
        style={{ scaleX }}
      />

      {/* Header Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <span className="font-display font-bold text-white text-lg">HK</span>
            </div>
            <div>
              <p className="font-display font-bold tracking-tight text-white text-base leading-none">Hafiz Abdul Fatah</p>
              <p className="text-[10px] text-blue-400 font-mono tracking-wider">Solutions Engineer</p>
            </div>
          </a>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm font-medium text-zinc-400 hover:text-blue-400 transition-colors">About</a>
            <a href="#interactive-hub" className="text-sm font-medium text-zinc-400 hover:text-blue-400 transition-colors">Interactive Hub</a>
            <a href="#journey" className="text-sm font-medium text-zinc-400 hover:text-blue-400 transition-colors">Journey</a>
            <a href="#projects" className="text-sm font-medium text-zinc-400 hover:text-blue-400 transition-colors">AI Projects</a>
            <a href="#skills" className="text-sm font-medium text-zinc-400 hover:text-blue-400 transition-colors">Competencies</a>
            <a href="#contact" className="px-4 py-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/20 rounded-xl text-sm font-medium transition-all hover:scale-105">
              Contact Me
            </a>
          </nav>
          
          <div className="flex md:hidden">
            <a href="#contact" className="text-xs px-3 py-1.5 bg-blue-500/15 border border-blue-500/20 text-blue-400 rounded-lg">
              Get in Touch
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex flex-col justify-center items-center pt-24 pb-16 px-6 overflow-hidden">
        {/* Futuristic background blobs */}
        <div className="absolute top-[20%] left-[10%] w-[40vw] h-[40vw] bg-blue-700/5 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-[20%] right-[10%] w-[35vw] h-[35vw] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 px-3 py-1.5 bg-blue-950/40 border border-blue-500/20 text-blue-400 text-xs font-mono rounded-full w-fit mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 animate-pulse text-cyan-400" />
              <span>S2 MASTER'S IN COMPUTER SCIENCE</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-white mb-6 leading-tight"
            >
              Hafiz Abdul Fatah <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400">
                Kurniawan
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-zinc-400 text-lg md:text-xl leading-relaxed mb-8 max-w-2xl"
            >
              Transforming operational data into actionable insights and intelligent software solutions. Specializing in high-performance system architectures, data integrity leads, and advanced AI workflow orchestration (Gemini, LLaMA, n8n).
            </motion.p>

            {/* Quick Metrics */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-3 gap-4 mb-10 max-w-lg"
            >
              <div className="bg-zinc-900/50 border border-zinc-800/80 p-4 rounded-2xl">
                <p className="text-2xl md:text-3xl font-display font-extrabold text-blue-400">7+</p>
                <p className="text-[11px] text-zinc-500 uppercase tracking-widest font-mono">Years Exp</p>
              </div>
              <div className="bg-zinc-900/50 border border-zinc-800/80 p-4 rounded-2xl">
                <p className="text-2xl md:text-3xl font-display font-extrabold text-cyan-400">S2</p>
                <p className="text-[11px] text-zinc-500 uppercase tracking-widest font-mono">CS Master</p>
              </div>
              <div className="bg-zinc-900/50 border border-zinc-800/80 p-4 rounded-2xl">
                <p className="text-2xl md:text-3xl font-display font-extrabold text-indigo-400">100%</p>
                <p className="text-[11px] text-zinc-500 uppercase tracking-widest font-mono">Production Ready</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <a 
                href="#journey" 
                className="px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-xl transition-all shadow-[0_0_20px_rgba(37,99,235,0.25)] hover:shadow-[0_0_30px_rgba(37,99,235,0.45)] active:scale-95 flex items-center gap-2"
              >
                Explore Experience
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a 
                href="#interactive-hub" 
                className="px-6 py-3.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 font-medium rounded-xl transition-all active:scale-95 flex items-center gap-2"
              >
                <Terminal className="w-4 h-4 text-blue-400" />
                Try Interactive Terminal
              </a>
            </motion.div>
          </div>

          {/* Hero Right Visual Column - Custom Tech Widget */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="glass-card p-6 rounded-3xl border border-blue-500/10 relative overflow-hidden shadow-2xl bg-zinc-900/40">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
              
              <div className="flex justify-between items-center mb-6">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500/60" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <span className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <span className="text-[10px] text-zinc-500 font-mono">STATUS: HIGHLY ACTIVE</span>
              </div>

              {/* Quick Profile Summary Display */}
              <div className="space-y-4">
                <div className="p-3 bg-zinc-950/80 border border-zinc-800/80 rounded-xl">
                  <p className="text-xs text-blue-400 font-mono mb-1">CURRENT ROLE</p>
                  <p className="font-bold text-white text-sm">Solutions Engineer & Assistant PM</p>
                  <p className="text-xs text-zinc-500">Indosat Ooredoo Hutchison</p>
                </div>

                <div className="p-3 bg-zinc-950/80 border border-zinc-800/80 rounded-xl">
                  <p className="text-xs text-cyan-400 font-mono mb-1">SPECIALIZATION</p>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    <span className="px-2 py-0.5 bg-blue-500/10 text-blue-400 text-[10px] font-mono rounded">AI Workflows</span>
                    <span className="px-2 py-0.5 bg-cyan-500/10 text-cyan-400 text-[10px] font-mono rounded">RAG LLMs</span>
                    <span className="px-2 py-0.5 bg-indigo-500/10 text-indigo-400 text-[10px] font-mono rounded">Database Architectures</span>
                  </div>
                </div>

                <div className="p-3 bg-zinc-950/80 border border-zinc-800/80 rounded-xl">
                  <p className="text-xs text-teal-400 font-mono mb-1">CERTIFIED SECURE</p>
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-teal-400" />
                    <span className="text-xs text-zinc-300">Google Cybersecurity Specialist</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-800/50 flex justify-between items-center">
                <span className="text-xs text-zinc-500">Based in Jakarta, Indonesia</span>
                <span className="inline-flex items-center gap-1.5 text-xs text-green-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" />
                  Remote & On-Site
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Professional Summary Section */}
      <section id="about" className="py-24 px-6 border-t border-zinc-900 bg-zinc-950">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-blue-500 font-mono text-xs tracking-widest uppercase mb-2 block">Executive Summary</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white">Professional Profile</h2>
          </div>

          <div className="space-y-6 text-zinc-300 text-base md:text-lg leading-relaxed">
            <p>
              I am a **Computer Science Master's graduate** with over **7 years of professional experience** in software engineering, database design, and intelligent AI integration systems within telecommunications and banking sectors. 
            </p>
            <p>
              Throughout my journey, I have served in crucial capacities including **Technical Lead** and **Data Integrity Lead**, managing production systems, resolving high-stake incidents, and coordinating cross-functional teams to assure robust, High Availability deliveries.
            </p>
            <p>
              My dual-technical and managerial competence enables me to seamlessly bridge the gap between technical operations and executive management. I specialize in designing streamlined data pipelines that align with strict cybersecurity, data governance, and enterprise-grade performance requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Hub Section (Terminal Simulator) */}
      <section id="interactive-hub" className="py-24 px-6 bg-zinc-950/60 border-t border-zinc-900">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-cyan-400 font-mono text-xs tracking-widest uppercase mb-2 block">Interactive Experience</span>
            <h2 className="text-3xl font-display font-bold text-white">The Tech Sandbox</h2>
            <p className="text-zinc-500 text-sm max-w-md mx-auto mt-2">Interact with Hafiz's professional database directly through the terminal terminal below.</p>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
            {/* Header */}
            <div className="bg-zinc-900/70 px-4 py-3 border-b border-zinc-800 flex justify-between items-center">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/60" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <span className="w-3 h-3 rounded-full bg-green-500/60" />
              </div>
              <span className="text-xs font-mono text-zinc-500 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-blue-400" />
                hafiz-afk@ai-studio:~
              </span>
            </div>

            {/* Terminal Body */}
            <div className="p-6 h-80 overflow-y-auto font-mono text-xs md:text-sm space-y-4 bg-black/40">
              {terminalHistory.map((item, idx) => (
                <div key={idx} className="space-y-1">
                  {item.cmd !== "system_init" && (
                    <div className="flex items-center text-blue-400">
                      <span className="text-zinc-600 mr-2">$</span>
                      <span>{item.cmd}</span>
                    </div>
                  )}
                  <div className="text-zinc-300 whitespace-pre-line leading-relaxed pl-4 border-l border-zinc-800/50">
                    {item.output}
                  </div>
                </div>
              ))}
              <div ref={terminalBottomRef} />
            </div>

            {/* Quick Command Buttons */}
            <div className="bg-zinc-900/30 px-6 py-3 border-t border-zinc-800 flex flex-wrap gap-2 items-center">
              <span className="text-xs text-zinc-500 font-mono mr-2">Quick presets:</span>
              {Object.keys(terminalCommands).map((cmd) => (
                <button
                  key={cmd}
                  onClick={() => handleCommand(cmd)}
                  className="px-2.5 py-1 text-xs font-mono bg-zinc-900 hover:bg-blue-900/25 border border-zinc-800 hover:border-blue-500/30 text-zinc-400 hover:text-blue-400 rounded-md transition-all active:scale-95"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Console Input Bar */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleCommand(terminalInput);
              }}
              className="flex items-center border-t border-zinc-800 bg-zinc-950/80 px-4 py-3"
            >
              <span className="text-blue-400 font-mono mr-2">$</span>
              <input 
                type="text" 
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                placeholder="Type a command (e.g. help, skills, certs) and press Enter..."
                className="bg-transparent border-none outline-none text-white font-mono text-sm w-full placeholder-zinc-700"
              />
              <button 
                type="submit" 
                className="p-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Main Content Showcase: Experience, Projects, Certs Tabs */}
      <section id="journey" className="py-24 px-6 bg-zinc-950">
        <div className="max-w-6xl mx-auto">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <div>
              <span className="text-blue-400 font-mono text-xs tracking-widest uppercase mb-2 block">CV Details</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white">Professional Journey</h2>
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-1.5 p-1 bg-zinc-900 border border-zinc-800 rounded-xl">
              <button 
                onClick={() => setActiveTab("experience")}
                className={`px-4 py-2 text-xs font-medium rounded-lg transition-all ${activeTab === "experience" ? "bg-blue-600 text-white" : "text-zinc-400 hover:text-zinc-200"}`}
              >
                Professional Experience
              </button>
              <button 
                onClick={() => setActiveTab("projects")}
                className={`px-4 py-2 text-xs font-medium rounded-lg transition-all ${activeTab === "projects" ? "bg-blue-600 text-white" : "text-zinc-400 hover:text-zinc-200"}`}
              >
                AI & Software Projects
              </button>
              <button 
                onClick={() => setActiveTab("education_certs")}
                className={`px-4 py-2 text-xs font-medium rounded-lg transition-all ${activeTab === "education_certs" ? "bg-blue-600 text-white" : "text-zinc-400 hover:text-zinc-200"}`}
              >
                Education & Certs
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "experience" && (
              <motion.div 
                key="experience"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8"
              >
                {/* Internal Category Filter */}
                <div className="flex flex-wrap gap-2 mb-6 pb-2 border-b border-zinc-900">
                  <span className="text-xs text-zinc-500 font-mono self-center mr-2">Filter Roles:</span>
                  {(["all", "lead", "developer", "support"] as const).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setExpCategory(cat)}
                      className={`px-3 py-1 rounded-full text-xs font-mono border capitalize transition-all ${expCategory === cat ? "bg-blue-500/10 border-blue-500 text-blue-400" : "bg-transparent border-zinc-800 text-zinc-500 hover:text-zinc-300"}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Left Role Selection Accordion List */}
                  <div className="lg:col-span-5 space-y-3">
                    {experiences
                      .filter(e => expCategory === "all" || e.category === expCategory)
                      .map((exp, idx) => (
                        <button
                          key={idx}
                          onClick={() => setExpandedExp(idx)}
                          className={`w-full text-left p-4 rounded-xl border transition-all flex justify-between items-center group ${expandedExp === idx ? "bg-zinc-900 border-blue-500/50 shadow-md shadow-blue-500/5" : "bg-zinc-950 hover:bg-zinc-900/50 border-zinc-900"}`}
                        >
                          <div className="flex-1 min-w-0 pr-3">
                            <h4 className={`text-sm font-bold truncate ${expandedExp === idx ? "text-blue-400" : "text-white group-hover:text-blue-400"}`}>{exp.title}</h4>
                            <p className="text-xs text-zinc-500 truncate mt-0.5">{exp.company}</p>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <span className="text-[10px] text-zinc-500 font-mono whitespace-nowrap bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">{exp.period.split(" ")[0]} {exp.period.split(" ")[exp.period.split(" ").length - 1]}</span>
                            <ChevronRight className={`w-4 h-4 text-zinc-600 transition-transform ${expandedExp === idx ? "transform rotate-90 text-blue-400" : ""}`} />
                          </div>
                        </button>
                    ))}
                  </div>

                  {/* Right Detail Panel */}
                  <div className="lg:col-span-7">
                    {expandedExp !== null && experiences[expandedExp] ? (
                      <motion.div 
                        key={expandedExp}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="glass-card p-6 md:p-8 rounded-2xl border border-zinc-800"
                      >
                        <div className="border-b border-zinc-850 pb-6 mb-6">
                          <div className="flex flex-wrap justify-between items-start gap-4 mb-3">
                            <div>
                              <h3 className="text-xl md:text-2xl font-bold text-white">{experiences[expandedExp].title}</h3>
                              <p className="text-blue-400 font-medium text-sm md:text-base mt-1">
                                {experiences[expandedExp].company}
                                {experiences[expandedExp].agency && (
                                  <span className="text-zinc-500 text-xs font-normal"> (via {experiences[expandedExp].agency})</span>
                                )}
                              </p>
                            </div>
                            <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-md text-xs font-mono text-blue-400 whitespace-nowrap">
                              {experiences[expandedExp].period}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-500 mt-2">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5" />
                              {experiences[expandedExp].location}
                            </span>
                            <span className="flex items-center gap-1 capitalize">
                              <Briefcase className="w-3.5 h-3.5" />
                              Category: {experiences[expandedExp].category} Lead
                            </span>
                          </div>
                        </div>

                        {/* Description Bullet points */}
                        <div className="space-y-4 mb-8">
                          <p className="text-xs text-zinc-500 font-mono tracking-wider uppercase">Key Deliverables & Responsibilities</p>
                          <ul className="space-y-3">
                            {experiences[expandedExp].description.map((bullet, idx) => (
                              <li key={idx} className="text-zinc-300 text-sm leading-relaxed flex items-start gap-3">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Skills Tagged */}
                        <div>
                          <p className="text-xs text-zinc-500 font-mono tracking-wider uppercase mb-3">Applied Skills</p>
                          <div className="flex flex-wrap gap-1.5">
                            {experiences[expandedExp].skills.map((skill, idx) => (
                              <span 
                                key={idx}
                                className="px-2.5 py-1 bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs rounded-md"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                      </motion.div>
                    ) : (
                      <div className="glass-card p-12 text-center rounded-2xl border border-zinc-800 text-zinc-500">
                        Select a role from the left pane to explore delivery details.
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* AI Projects Tab */}
            {activeTab === "projects" && (
              <motion.div 
                key="projects"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8"
              >
                {/* Tech Diagram Banner */}
                <div className="bg-gradient-to-r from-blue-950/40 via-zinc-900/50 to-zinc-900/30 border border-blue-500/10 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="space-y-1 text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start gap-2 text-blue-400 font-mono text-xs">
                      <Cpu className="w-4 h-4 animate-spin text-cyan-400" />
                      <span>INTELLIGENT WORKFLOW DESIGN</span>
                    </div>
                    <h4 className="text-lg font-bold text-white">Automation & Retrieval Architecture</h4>
                    <p className="text-xs text-zinc-400">Grounding responses with local data validation pipelines to prevent AI hallucinations.</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-zinc-950 border border-zinc-800 rounded text-xs font-mono text-zinc-400">n8n Scraper</span>
                    <span className="text-zinc-600">→</span>
                    <span className="px-3 py-1 bg-blue-500/15 border border-blue-500/20 rounded text-xs font-mono text-blue-400">Gemini / LLaMA</span>
                    <span className="text-zinc-600">→</span>
                    <span className="px-3 py-1 bg-cyan-500/15 border border-cyan-500/20 rounded text-xs font-mono text-cyan-400">Validated Store</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {projects.map((proj, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ y: -4 }}
                      className="glass-card p-6 md:p-8 rounded-2xl border border-zinc-800 hover:border-blue-500/30 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex justify-between items-start gap-4 mb-4">
                          <span className="px-2.5 py-1 bg-blue-950/40 border border-blue-500/20 rounded text-[10px] text-blue-400 font-mono uppercase tracking-wider">
                            {proj.category}
                          </span>
                          {proj.link && (
                            <a 
                              href={proj.link} 
                              target="_blank" 
                              rel="noreferrer"
                              className="text-zinc-400 hover:text-blue-400 transition-colors"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>

                        <h3 className="text-xl font-bold text-white mb-2 hover:text-blue-400 transition-colors">
                          {proj.title}
                        </h3>

                        <p className="text-sm text-zinc-400 mb-6 leading-relaxed">
                          {proj.description}
                        </p>

                        <div className="space-y-2 mb-6">
                          <p className="text-xs font-mono text-zinc-500 uppercase">Key Deliverables</p>
                          <ul className="space-y-1.5">
                            {proj.features.map((feat, i) => (
                              <li key={i} className="text-xs text-zinc-300 flex items-start gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 mt-0.5 flex-shrink-0" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1 mt-4 pt-4 border-t border-zinc-900">
                        {proj.techStack.map((tech, i) => (
                          <span key={i} className="px-2 py-0.5 bg-zinc-900 text-zinc-400 text-[10px] font-mono rounded">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Education & Certs Tab */}
            {activeTab === "education_certs" && (
              <motion.div 
                key="education_certs"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                {/* Left Side: Educational Milestones */}
                <div className="lg:col-span-5 space-y-6">
                  <h3 className="text-lg font-bold text-white border-b border-zinc-900 pb-3 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-blue-400" />
                    Formal Education
                  </h3>

                  <div className="space-y-6">
                    <div className="relative pl-6 border-l-2 border-blue-600/30">
                      <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-zinc-950 border-2 border-blue-500" />
                      <span className="text-xs text-blue-400 font-mono font-medium">S2 - MASTER DEGREE</span>
                      <h4 className="text-base font-bold text-white mt-1">Computer Science</h4>
                      <p className="text-sm text-zinc-400">IPB University - Bogor</p>
                      <p className="text-xs text-zinc-500 mt-2 font-mono">Focus: Data Science, Data Analytics, and Cybersecurity</p>
                    </div>

                    <div className="relative pl-6 border-l-2 border-blue-600/30">
                      <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-zinc-950 border-2 border-blue-500" />
                      <span className="text-xs text-blue-400 font-mono font-medium">S1 - BACHELOR DEGREE</span>
                      <h4 className="text-base font-bold text-white mt-1">Informatics Engineering</h4>
                      <p className="text-sm text-zinc-400">Singaperbangsa Karawang University</p>
                      <p className="text-xs text-zinc-500 mt-2 font-mono">Focus: Software and Application Development</p>
                    </div>
                  </div>
                </div>

                {/* Right Side: Industry Certifications */}
                <div className="lg:col-span-7 space-y-4">
                  <h3 className="text-lg font-bold text-white border-b border-zinc-900 pb-3 flex items-center gap-2">
                    <Award className="w-5 h-5 text-cyan-400" />
                    Verified Credentials
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {certifications.map((cert, idx) => (
                      <div 
                        key={idx}
                        className="p-4 bg-zinc-900/40 border border-zinc-800/80 rounded-xl hover:border-blue-500/20 transition-all flex items-start gap-3"
                      >
                        <div className="p-2 bg-blue-500/5 text-blue-400 rounded-lg flex-shrink-0">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white leading-snug">{cert.name}</h4>
                          <p className="text-[10px] text-zinc-500 mt-1 font-mono">{cert.issuer} • {cert.year}</p>
                          {cert.details && (
                            <p className="text-[10px] text-zinc-400 mt-1.5 italic leading-relaxed">
                              "{cert.details}"
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </section>

      {/* Technical Competencies Bento Section */}
      <section id="skills" className="py-24 px-6 bg-zinc-950/40 border-t border-zinc-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-blue-400 font-mono text-xs tracking-widest uppercase mb-2 block">SKILLSETS</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white">Technical Arsenal</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* AI Technologies */}
            <div className="glass-card p-6 rounded-2xl border border-zinc-800 flex flex-col justify-between">
              <div>
                <div className="p-3 bg-blue-500/10 text-blue-400 w-fit rounded-xl mb-4">
                  <Cpu className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">AI & LLM Technologies</h4>
                <p className="text-xs text-zinc-500 mb-6">Expertise in implementing high-fidelity contextual model integrations and architectures.</p>
                <div className="flex flex-wrap gap-1.5">
                  {["LLM (LLaMA, Gemini)", "RAG Architecture", "Prompt Engineering", "Model Lifecycle Mgmt"].map((skill, i) => (
                    <span key={i} className="px-2 py-1 bg-zinc-900 border border-zinc-850 text-zinc-300 text-xs rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Workflow & Automation */}
            <div className="glass-card p-6 rounded-2xl border border-zinc-800 flex flex-col justify-between">
              <div>
                <div className="p-3 bg-cyan-500/10 text-cyan-400 w-fit rounded-xl mb-4">
                  <Layers className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">Workflow & Automation</h4>
                <p className="text-xs text-zinc-500 mb-6">Seamless process digitization and custom visual pipelines orchestration.</p>
                <div className="flex flex-wrap gap-1.5">
                  {["AI Workflow Orchestration", "n8n Pipelines", "Process Automation", "Automated Scraping"].map((skill, i) => (
                    <span key={i} className="px-2 py-1 bg-zinc-900 border border-zinc-850 text-zinc-300 text-xs rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Programming & Integration */}
            <div className="glass-card p-6 rounded-2xl border border-zinc-800 flex flex-col justify-between">
              <div>
                <div className="p-3 bg-indigo-500/10 text-indigo-400 w-fit rounded-xl mb-4">
                  <Code className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">Development & Integration</h4>
                <p className="text-xs text-zinc-500 mb-6">Designing robust API schemas and responsive web systems.</p>
                <div className="flex flex-wrap gap-1.5">
                  {["Python (Flask)", "Angular Core", "TypeScript", "RESTful API Design", "Java"].map((skill, i) => (
                    <span key={i} className="px-2 py-1 bg-zinc-900 border border-zinc-850 text-zinc-300 text-xs rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Databases */}
            <div className="glass-card p-6 rounded-2xl border border-zinc-800 flex flex-col justify-between">
              <div>
                <div className="p-3 bg-purple-500/10 text-purple-400 w-fit rounded-xl mb-4">
                  <Database className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">Relational & Document Databases</h4>
                <p className="text-xs text-zinc-500 mb-6">Optimization, setup, and governance for heavy analytical environments.</p>
                <div className="flex flex-wrap gap-1.5">
                  {["Oracle DB", "PostgreSQL", "MS SQL Server", "MySQL", "Data Integrity"].map((skill, i) => (
                    <span key={i} className="px-2 py-1 bg-zinc-900 border border-zinc-850 text-zinc-300 text-xs rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Project Delivery & Tools */}
            <div className="glass-card p-6 rounded-2xl border border-zinc-800 flex flex-col justify-between">
              <div>
                <div className="p-3 bg-amber-500/10 text-amber-400 w-fit rounded-xl mb-4">
                  <Briefcase className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">Project Delivery & Tools</h4>
                <p className="text-xs text-zinc-500 mb-6">Leading delivery schedules with industrial practices.</p>
                <div className="flex flex-wrap gap-1.5">
                  {["Scrum Methodology", "Jira Backlog Mgmt", "CI/CD Pipelines", "RCA Analysis", "Agile Released"].map((skill, i) => (
                    <span key={i} className="px-2 py-1 bg-zinc-900 border border-zinc-850 text-zinc-300 text-xs rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Data & Security */}
            <div className="glass-card p-6 rounded-2xl border border-zinc-800 flex flex-col justify-between">
              <div>
                <div className="p-3 bg-emerald-500/10 text-emerald-400 w-fit rounded-xl mb-4">
                  <Shield className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">Data & Cybersecurity</h4>
                <p className="text-xs text-zinc-500 mb-6">Guarding pipelines and communications against operational disruption.</p>
                <div className="flex flex-wrap gap-1.5">
                  {["Data Governance", "Cybersecurity Protocols", "System Integrity", "WAF & DDoS Mitigation"].map((skill, i) => (
                    <span key={i} className="px-2 py-1 bg-zinc-900 border border-zinc-850 text-zinc-300 text-xs rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Contact Section */}
      <section id="contact" className="py-24 px-6 bg-zinc-950">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Contact Details Panel */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="text-blue-400 font-mono text-xs tracking-widest uppercase mb-2 block">CONNECT</span>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">Let's build future-ready solutions together</h2>
                <p className="text-zinc-400 mb-8 leading-relaxed text-sm md:text-base">
                  Whether you are looking to design scalable microservices, implement RAG chatbots, or automate enterprise workflows, let's explore how my competencies can deliver measurable business outcomes.
                </p>
              </div>

              <div className="space-y-4">
                {/* Email item */}
                <div className="flex items-center justify-between p-4 bg-zinc-900/60 border border-zinc-850 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-mono">Email</p>
                      <p className="text-sm text-zinc-300">hafizkurniawan42@gmail.com</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => copyToClipboard("hafizkurniawan42@gmail.com", "email")}
                    className="p-2 hover:bg-zinc-800 text-zinc-500 hover:text-white rounded-lg transition-colors"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Phone item */}
                <div className="flex items-center justify-between p-4 bg-zinc-900/60 border border-zinc-850 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-cyan-500/10 text-cyan-400 rounded-lg">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-mono">WhatsApp / Phone</p>
                      <p className="text-sm text-zinc-300">(62) 822-8447-0703</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => copyToClipboard("+6282284470703", "phone")}
                    className="p-2 hover:bg-zinc-800 text-zinc-500 hover:text-white rounded-lg transition-colors"
                  >
                    {copiedPhone ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Social links block */}
                <div className="flex gap-2">
                  <a 
                    href="https://www.linkedin.com/in/hafizafk/" 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex-1 p-3 bg-zinc-900 hover:bg-blue-600 border border-zinc-850 rounded-xl text-center text-sm font-medium transition-colors text-white flex items-center justify-center gap-2"
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                  <a 
                    href="mailto:hafizkurniawan42@gmail.com" 
                    className="flex-1 p-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 rounded-xl text-center text-sm font-medium transition-colors text-white flex items-center justify-center gap-2"
                  >
                    <Mail className="w-4 h-4 text-blue-400" />
                    Quick Mail
                  </a>
                </div>
              </div>
            </div>

            {/* Interactive Form Panel */}
            <div className="lg:col-span-7">
              <div className="glass-card p-6 md:p-8 rounded-2xl border border-zinc-800 bg-zinc-900/30">
                <h3 className="text-lg font-bold text-white mb-4">Send an Instant Message</h3>
                
                {isSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-8 text-center bg-blue-500/10 border border-blue-500/20 rounded-xl space-y-3"
                  >
                    <CheckCircle2 className="w-12 h-12 text-blue-400 mx-auto" />
                    <h4 className="text-base font-bold text-white">Message Dispatched successfully</h4>
                    <p className="text-xs text-zinc-400">Thank you for your response! Hafiz will get back to you shortly via the provided email.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div>
                      <label className="text-xs font-mono text-zinc-400 uppercase block mb-1">Your Name</label>
                      <input 
                        type="text" 
                        required
                        value={formState.name}
                        onChange={(e) => setFormState(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none px-4 py-2.5 rounded-lg text-sm text-white placeholder-zinc-700 transition-colors"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-mono text-zinc-400 uppercase block mb-1">Your Email Address</label>
                      <input 
                        type="email" 
                        required
                        value={formState.email}
                        onChange={(e) => setFormState(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none px-4 py-2.5 rounded-lg text-sm text-white placeholder-zinc-700 transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-mono text-zinc-400 uppercase block mb-1">Message Content</label>
                      <textarea 
                        rows={4}
                        required
                        value={formState.message}
                        onChange={(e) => setFormState(prev => ({ ...prev, message: e.target.value }))}
                        className="w-full bg-zinc-950 border border-zinc-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none px-4 py-2.5 rounded-lg text-sm text-white placeholder-zinc-700 transition-colors resize-none"
                        placeholder="Hi Hafiz, I'm interested in working together..."
                      />
                    </div>

                    <button 
                      type="submit" 
                      className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm rounded-lg transition-all shadow-md shadow-blue-500/10 active:scale-[0.98] flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-zinc-900 bg-zinc-950">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
          <div>
            <p className="text-sm text-white font-bold font-display">Hafiz Abdul Fatah Kurniawan</p>
            <p className="text-xs text-zinc-500 mt-1">Solutions Engineer & Assistant Project Manager</p>
          </div>
          <div className="text-xs text-zinc-600">
            © {new Date().getFullYear()} Hafiz Abdul Fatah Kurniawan. All Rights Reserved. Built with React & Tailwind.
          </div>
        </div>
      </footer>

    </div>
  );
}

