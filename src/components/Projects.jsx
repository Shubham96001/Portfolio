import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Sparkles, Activity, Cpu, Globe, FolderGit2 } from 'lucide-react';
import antaragniImg from '../assets/antaragni.png';

const projects = [
  {
    id: 1,
    title: 'BharatYatraAI — Multi-Agent AI Workflow Engine',
    subtitle: 'LangGraph & LangChain Distributed Reasoning',
    category: 'Generative AI & ML',
    period: 'Jun 2026 – Aug 2026',
    description: 'Architected a distributed multi-agent reasoning system utilizing LangChain and LangGraph to process complex user travel queries into sequential, optimized routing and planning tasks. Features dynamic agent nodes communicating via LangGraph state graphs with an intuitive Streamlit interface.',
    features: [
      'Independent agent nodes: Routing, Accommodation, Schedule & Summary',
      'Dynamic inter-agent state graphs reducing processing latency',
      'Interactive workflow visualization in Streamlit'
    ],
    tech: ['Python', 'LangGraph', 'LangChain', 'Streamlit', 'FastAPI'],
    github: 'https://github.com/Shubham96001/BharatYatraAI',
    live: 'https://mybharatyatra.streamlit.app/',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&q=80&w=900',
    highlight: 'Live Agent Engine'
  },
  {
    id: 2,
    title: 'LoanIQ — AI Loan Underwriting & Compliance Engine',
    subtitle: 'Automated Credit Decisioning & Risk Analysis',
    category: 'FinTech & Healthcare',
    period: 'May 2026 – Present',
    description: 'Engineered an AI-driven loan evaluation platform that speeds up and standardizes credit decisions by auto-checking documentation, applicant risk profiles, and regulatory compliance standards.',
    features: [
      'Automated document verification and extraction',
      'Real-time risk scoring and compliance verification',
      'Instant decision breakdown report generation'
    ],
    tech: ['JavaScript', 'React', 'Document AI', 'Tailwind CSS', 'Vercel'],
    github: 'https://github.com/Shubham96001/LoanIQ',
    live: 'https://loan-iq-chi.vercel.app',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=900',
    highlight: 'Live Production App'
  },
  {
    id: 3,
    title: 'ddi_framework — Clinical Risk Prediction in Healthcare',
    subtitle: 'Graph Neural Networks & EHR Pipeline',
    category: 'Generative AI & ML',
    period: 'Aug 2026 – Present',
    description: 'Architected an end-to-end deep learning pipeline to process Electronic Health Records (EHR) and predict adverse personalized Drug-Drug Interactions (DDI). Engineered GNN-based data modeling to map complex medical entities tailored for Indian healthcare demographics.',
    features: [
      'GNNs for molecular and drug interaction network modeling',
      'EHR multi-modal pipeline & patient history tracking',
      'SHAP interpretability for clinical explainability'
    ],
    tech: ['Python', 'PyTorch', 'GNNs', 'SHAP', 'PostgreSQL', 'JavaScript'],
    github: 'https://github.com/Shubham96001/ddi_framework/',
    live: null,
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=900',
    highlight: 'Active Research'
  },
  {
    id: 4,
    title: 'Smriti — Cognitive Assistance for Dementia Patients',
    subtitle: 'BeTiC MEDHA Hackathon Runner-Up Project',
    category: 'FinTech & Healthcare',
    period: 'Sep 2026 – Present',
    description: 'Built for the MEDHA Medical Device Hackathon at GHRCE by BeTiC. Designed an AI-based cognitive gaming, memory stimulation, and patient-caregiver monitoring platform for elderly dementia patients.',
    features: [
      'Adaptive cognitive memory and recall games',
      'Caregiver tracking and behavioral progress dashboard',
      'Audio-visual memory cue triggers'
    ],
    tech: ['Python', 'AI Games', 'Cognitive Models', 'Healthcare API'],
    github: 'https://github.com/Shubham96001/Smriti',
    live: null,
    image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=900',
    highlight: 'MEDHA Runner-Up'
  },
  {
    id: 5,
    title: 'JalRakshak — Decentralized Real-Time Water Monitoring',
    subtitle: 'India-Israel Hackathon Top 5 Finalist',
    category: 'IoT & Systems',
    period: 'Feb 2026 – Mar 2026',
    description: 'Designed the software architecture for a decentralized wastewater treatment and real-time monitoring solution. Built fault-tolerant data ingestion streams for sensor metrics during the India-Israel Hackathon Symposium, qualifying as a Top 5 Finalist.',
    features: [
      'Real-time IoT telemetry ingestion stream',
      'Fault-tolerant time-series storage schema',
      'Automated water quality threshold alerts'
    ],
    tech: ['Python', 'IoT Streams', 'PostgreSQL', 'REST APIs', 'FastAPI'],
    github: 'https://github.com/Shubham96001/JalRakshak',
    live: null,
    image: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&q=80&w=900',
    highlight: 'Top 5 Finalist'
  },
  {
    id: 6,
    title: 'Antaragni 2026 — High-Performance Event Gateway',
    subtitle: 'Scalable Full-Stack College Fest Portal',
    category: 'Full-Stack & Tools',
    period: 'Feb 2026',
    description: "Led the web development team to build and deploy the official event portal for the college's annual flagship fest. Engineered scalable server architecture to reliably serve real-time traffic spikes and event score broadcasts for thousands of students.",
    features: [
      'Zero-downtime architecture during live traffic peaks',
      'Real-time registration and score dissemination',
      'Responsive, high-aesthetic user interface'
    ],
    tech: ['React', 'Node.js', 'Tailwind CSS', 'PostgreSQL'],
    github: 'https://github.com/Shubham96001',
    live: 'https://antaragni.raisoni.net/',
    image: antaragniImg,
    highlight: 'Campus Scale'
  },
  {
    id: 7,
    title: 'Hunar-Saathi — Grassroots Skills & Vocational Platform',
    subtitle: 'Empowering Artisans & Local Skilled Workers',
    category: 'Full-Stack & Tools',
    period: 'Oct 2026',
    description: 'A community-focused web platform created to bridge the digital divide for local artisans and daily-wage technicians, offering accessible skill discovery and local work matching.',
    features: [
      'Localized vernacular job matching interface',
      'Skill showcase and verified artisan profiles',
      'Accessible mobile-first UI for rapid onboarding'
    ],
    tech: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    github: 'https://github.com/Shubham96001/hunar-saathi',
    live: null,
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=900',
    highlight: 'Social Impact'
  },
  {
    id: 8,
    title: 'PDF-Merger — Browser-Side Document Utility',
    subtitle: 'Client-Side PDF Processing Suite',
    category: 'Full-Stack & Tools',
    period: 'Jun 2026',
    description: 'Privacy-focused web utility enabling instantaneous merging, splitting, and organizing of PDF documents completely on the client side with zero server data transfer.',
    features: [
      'Zero-server client-side memory processing',
      'Drag-and-drop page reordering and merge engine',
      'Instant preview and high-speed export'
    ],
    tech: ['JavaScript', 'PDF.js', 'CSS3', 'Vercel'],
    github: 'https://github.com/Shubham96001/PDF-Merger',
    live: 'https://pdf-processor-lyart.vercel.app',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=900',
    highlight: 'Live Utility'
  },
  {
    id: 9,
    title: 'JSON-Formatter & Syntax Validator',
    subtitle: 'Developer Productivity & Schema Inspector',
    category: 'Full-Stack & Tools',
    period: 'Jun 2026',
    description: 'High-speed web tool designed for developers to inspect, beautify, minify, and validate JSON payloads with actionable syntax error highlights and tree exploration.',
    features: [
      'Instant AST syntax error pinpointing',
      'Collapsible interactive nested object tree',
      'One-click format, minify, and copy'
    ],
    tech: ['JavaScript', 'CSS3', 'AST Parser', 'Vercel'],
    github: 'https://github.com/Shubham96001/JSON-Formatter',
    live: 'https://json-formatter-lilac.vercel.app',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=900',
    highlight: 'Live Utility'
  },
  {
    id: 10,
    title: 'FarmQuest / KrishiTantra — Agricultural Analytics',
    subtitle: 'Smart India Hackathon Internal Shortlist',
    category: 'IoT & Systems',
    period: 'Sep 2025',
    description: 'Programmed behavioral algorithms and gamified backend architectures using core design patterns to expose agricultural dataset insights, crop advisory, and resource optimization.',
    features: [
      'Soil health and weather predictive analytics',
      'Gamified agricultural knowledge dissemination',
      'Relational schema for multi-district farming data'
    ],
    tech: ['TypeScript', 'Python', 'SQL', 'Data Models'],
    github: 'https://github.com/Shubham96001/farmquest-grow-united',
    live: null,
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=80&w=900',
    highlight: 'SIH Shortlist'
  }
];

const categories = [
  'All',
  'Generative AI & ML',
  'FinTech & Healthcare',
  'IoT & Systems',
  'Full-Stack & Tools'
];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = projects.filter((project) => {
    if (activeCategory === 'All') return true;
    return project.category === activeCategory;
  });

  return (
    <section id="projects" className="py-24 px-6 md:px-12 bg-charcoal relative">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy border border-indigo/30 mb-3 text-xs text-indigo-300 font-medium">
            <FolderGit2 size={14} className="text-indigo-400" />
            <span>GitHub Repositories & Real Deployments</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-snow mt-1 mb-4">
            Featured Projects & Open Source
          </h2>
          <div className="w-20 h-1.5 bg-indigo mx-auto rounded-full mb-8" />

          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2.5 max-w-3xl mx-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all ${
                  activeCategory === category
                    ? 'bg-indigo text-white shadow-lg shadow-indigo/25 scale-105'
                    : 'bg-navy/70 text-silver hover:text-snow border border-silver/10 hover:border-indigo/30'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-navy/60 rounded-2xl overflow-hidden border border-silver/10 hover:border-indigo/40 hover:shadow-2xl hover:shadow-indigo/10 transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Image and Badges */}
                  <div className="h-52 overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent z-10" />
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    />

                    <div className="absolute top-3 left-3 z-20 flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 bg-charcoal/85 backdrop-blur-md text-[11px] font-semibold text-indigo-300 rounded-lg border border-indigo/30">
                        {project.category}
                      </span>
                      {project.highlight && (
                        <span className="px-2 py-1 bg-amber-500/25 backdrop-blur-md text-[10px] font-bold text-amber-300 rounded-lg border border-amber-500/30">
                          {project.highlight}
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-2.5 left-3 z-20">
                      <span className="text-[11px] font-mono text-silver/90">{project.period}</span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 md:p-6">
                    <h3 className="text-lg md:text-xl font-bold text-snow mb-1 group-hover:text-indigo-300 transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-indigo-400 mb-3">{project.subtitle}</p>
                    <p className="text-silver/85 text-xs leading-relaxed mb-4 line-clamp-3">
                      {project.description}
                    </p>

                    {/* Features list */}
                    <div className="mb-4 space-y-1">
                      {project.features.map((feat, i) => (
                        <div key={i} className="flex items-start gap-1.5 text-[11px] text-silver/80">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer with Tech & Links */}
                <div className="px-5 pb-5 md:px-6 md:pb-6">
                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.map((tech, index) => (
                      <span
                        key={index}
                        className="text-[10px] font-mono px-2 py-0.5 bg-indigo/10 text-indigo-300 rounded-md border border-indigo/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action links */}
                  <div className="flex items-center justify-between pt-3 border-t border-silver/10">
                    <div className="flex items-center gap-3">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-snow hover:text-indigo-300 transition-colors"
                        >
                          <ExternalLink size={14} /> Live App
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-silver hover:text-snow transition-colors"
                        >
                          <Github size={14} /> GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
