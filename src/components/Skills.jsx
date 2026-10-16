import React from 'react';
import { motion } from 'framer-motion';
import { Code2, BrainCircuit, Database, Wrench, Cpu, Users } from 'lucide-react';

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: <Code2 size={22} />,
    description: 'Core languages utilized for system architecture, algorithmic tasks, and web platforms',
    skills: ['C++', 'Python', 'Java', 'C', 'JavaScript', 'SQL', 'HTML5', 'CSS3']
  },
  {
    title: 'AI, ML & Agentic Frameworks',
    icon: <BrainCircuit size={22} />,
    description: 'Multi-agent orchestration, neural architectures, and GenAI development',
    skills: ['LangChain', 'LangGraph', 'PyTorch', 'Graph Neural Networks (GNNs)', 'Streamlit', 'SHAP', 'FastAPI', 'Django', 'React.js']
  },
  {
    title: 'Databases & Data Systems',
    icon: <Database size={22} />,
    description: 'Relational data modeling, query optimization, and persistent stores',
    skills: ['PostgreSQL', 'MySQL', 'Relational Schema Design', 'Modern Data Systems', 'MongoDB']
  },
  {
    title: 'Core Computer Science Domains',
    icon: <Cpu size={22} />,
    description: 'Foundational theory, systems programming, and algorithmic design',
    skills: ['Data Structures & Algorithms (DSA)', 'Object-Oriented Programming (OOP)', 'DBMS', 'Operating Systems (OS)', 'Computer Networks (CN)', 'Discrete Mathematics', 'Cloud Computing']
  },
  {
    title: 'Developer Tools & Platforms',
    icon: <Wrench size={22} />,
    description: 'Version control, development environments, and cloud infrastructure',
    skills: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'AWS Cloud Essentials', 'Agile & Scrum', 'SDLC', 'Eclipse', 'Postman']
  },
  {
    title: 'Leadership & Professional Skills',
    icon: <Users size={22} />,
    description: 'Collaborative management, critical thinking, and student empowerment',
    skills: ['Problem-Solving', 'Critical Thinking', 'Team Leadership', 'Adaptability', 'Effective Communication', 'Time Management', 'Peer Mentorship']
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 md:px-12 bg-navy/40 relative">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="text-indigo text-sm font-semibold uppercase tracking-wider">Proficiencies</span>
          <h2 className="text-3xl md:text-5xl font-bold text-snow mt-2 mb-4">Technical Stack & Skills</h2>
          <div className="w-20 h-1.5 bg-indigo mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="bg-navy/70 p-6 rounded-2xl border border-silver/10 hover:border-indigo/40 hover:shadow-xl hover:shadow-indigo/5 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 bg-indigo/15 text-indigo rounded-xl group-hover:scale-110 transition-transform">
                    {category.icon}
                  </div>
                  <h3 className="text-lg font-bold text-snow group-hover:text-indigo-300 transition-colors">
                    {category.title}
                  </h3>
                </div>
                <p className="text-xs text-silver/70 mb-5 leading-relaxed">
                  {category.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-silver/10">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-charcoal/80 text-silver text-xs font-medium rounded-lg border border-silver/10 hover:border-indigo/50 hover:text-snow hover:bg-indigo/20 transition-all duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
