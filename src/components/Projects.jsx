import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import antaragniImg from '../assets/antaragni.png';

const projects = [
  {
    id: 1,
    title: 'Antaragni 2026 Portal',
    category: 'Web',
    description: "Led the development of the official website for the college's annual fest. Engineered a high-performance backend architecture capable of handling intense student traffic bursts and real-time event score updates smoothly.",
    tech: ['React', 'Node.js', 'Tailwind CSS'],
    live: 'https://antaragni.raisoni.net/',
    github: '#',
    image: antaragniImg
  },
  {
    id: 2,
    title: 'JalRakshak System',
    category: 'AI/Open Source',
    description: 'Developed for the India Israel Hackathon & Symposium. Directed a 5-member team to design a decentralized, real-time wastewater monitoring platform integrating live sensor data streams with processing rules.',
    tech: ['Python', 'IoT Streams', 'PostgreSQL'],
    github: 'https://github.com/Shubham96001/JalRakshak',
    image: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 3,
    title: 'KrishiTantra',
    category: 'Web',
    description: 'Built for the Smart India Hackathon 2025 Internal Round (Shortlisted). Programmed behavioral algorithms and gamified backend architectures using core design patterns to expose agricultural dataset insights.',
    tech: ['Python', 'SQL', 'Data Models'],
    github: 'https://github.com/Shubham96001/farmquest-grow-united',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 4,
    title: 'AI-Driven Smart Cap',
    category: 'AI/Open Source',
    description: 'Presented at the ANVESHAN 2026 Project Competition organized by IEEE PELS, IES, and Dept. of EE RBU. An assistive hardware-software optimization project designed for contextual scene interpretation.',
    tech: ['Python', 'Deep Learning', 'Computer Vision'],
    github: '#',
    image: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 5,
    title: 'Decentralized Urban Policy Framework',
    category: 'Open Source',
    description: 'Formulated for the Prajatantra 2025 National Youth Festival (Zonal Semifinalist). Modeled an urban policy governance paradigm focusing on participatory budgeting workflows and AI-driven municipal finance layers.',
    tech: ['Algorithmic Governance', 'Data Modeling'],
    github: '#',
    image: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 6,
    title: 'Apex AI Hackathon Platform',
    category: 'Web',
    description: "Web-based coordination and submission assessment platform designed while acting as the Student Coordinator for Antaragni's flagship hackathon events.",
    tech: ['Web Dev', 'Database Management', 'Git'],
    github: '#',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800'
  }
];

const categories = ['All', 'Web', 'AI/Open Source'];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = projects.filter(project => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Open Source' && project.category.includes('Open Source')) return true;
    return project.category === activeCategory;
  });

  return (
    <section id="projects" className="py-20 px-6 md:px-12 bg-charcoal">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-snow mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-indigo mx-auto rounded-full mb-8" />

          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === category
                    ? 'bg-indigo text-white shadow-lg shadow-indigo/20'
                    : 'bg-navy text-silver hover:text-snow border border-transparent hover:border-silver/20'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-navy rounded-xl overflow-hidden group border border-silver/10 hover:border-indigo/50 hover:shadow-xl hover:shadow-indigo/5 transition-all"
              >
                <div className="h-48 overflow-hidden relative">
                  <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-transparent transition-colors z-10" />
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 z-20">
                    <span className="px-3 py-1 bg-charcoal/80 backdrop-blur-sm text-xs font-medium text-white rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-snow mb-2">{project.title}</h3>
                  <p className="text-silver text-sm mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, index) => (
                      <span key={index} className="text-xs font-mono px-2 py-1 bg-indigo/10 text-indigo rounded">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium text-snow hover:text-indigo transition-colors">
                        <ExternalLink size={16} /> Live Demo
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium text-silver hover:text-snow transition-colors">
                        <Github size={16} /> Code
                      </a>
                    )}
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
