import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Wrench, Cloud, Cpu } from 'lucide-react';

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: <Code2 size={20} />,
    skills: ['Java', 'Python', 'C', 'C++', 'JavaScript', 'HTML5', 'CSS3']
  },
  {
    title: 'Database Systems',
    icon: <Database size={20} />,
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQL', 'RDBMS']
  },
  {
    title: 'Frameworks & Tools',
    icon: <Wrench size={20} />,
    skills: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Agile methodologies', 'SDLC']
  },
  {
    title: 'Cloud Architecture',
    icon: <Cloud size={20} />,
    skills: ['Amazon Web Services (AWS)', 'Google Cloud Platform (GCP)']
  },
  {
    title: 'Core Engineering Domains',
    icon: <Cpu size={20} />,
    skills: ['Data Structures & Algorithms (DSA)', 'Object-Oriented Programming (OOP)', 'DBMS', 'Operating Systems', 'Computer Networks']
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-6 md:px-12 bg-navy/50">
      <div className="container mx-auto max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-snow mb-4">Skills & Tech Stack</h2>
          <div className="w-20 h-1 bg-indigo mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div 
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`bg-charcoal p-6 rounded-2xl border border-silver/10 hover:border-indigo/30 transition-colors ${idx === skillCategories.length - 1 && skillCategories.length % 2 !== 0 ? 'md:col-span-2 md:max-w-2xl md:mx-auto w-full' : ''}`}
            >
              <div className="flex items-center gap-3 mb-6 border-b border-silver/10 pb-4">
                <div className="p-2 bg-indigo/10 text-indigo rounded-lg">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-snow">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span 
                    key={skill}
                    className="px-4 py-2 bg-navy text-silver text-sm font-medium rounded-full border border-silver/10 hover:border-indigo/50 hover:text-indigo hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo/10 transition-all duration-300 cursor-default"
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
