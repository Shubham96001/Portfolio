import React from 'react';
import { motion } from 'framer-motion';
import { Award, Zap } from 'lucide-react';

const certifications = [
  { name: 'The Joy of Computing Using Python', issuer: 'NPTEL' },
  { name: 'AWS Cloud Essentials', issuer: 'Amazon Web Services' },
  { name: 'C & C++ Professional Trainings', issuer: 'Spoken Tutorial, IIT Bombay & Edu Pyramids' },
  { name: 'Complete Software Engineering Course', issuer: 'Udemy' },
  { name: 'Ancient Indian Technology & Social Networks', issuer: 'NPTEL' }
];

const workshops = [
  { name: 'GenXCyber: Agentic Era', organizer: 'IEEE Student Branch Chapter, GHRCE' },
  { name: 'AI Tools and ChatGPT Deep Dive', organizer: 'be10x' }
];

const Certifications = () => {
  return (
    <section className="py-20 px-6 md:px-12 bg-charcoal">
      <div className="container mx-auto max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-snow mb-4">Certifications & Workshops</h2>
          <div className="w-20 h-1 bg-indigo mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <Award className="text-indigo" size={28} />
              <h3 className="text-2xl font-semibold text-snow">Certifications</h3>
            </div>
            <div className="space-y-4">
              {certifications.map((cert, idx) => (
                <div 
                  key={idx} 
                  className="bg-navy p-5 rounded-xl border border-silver/10 hover:border-indigo/30 transition-all hover:translate-x-2 group flex items-start gap-4"
                >
                  <div className="mt-1 w-2 h-2 rounded-full bg-indigo/50 group-hover:bg-indigo transition-colors" />
                  <div>
                    <h4 className="text-snow font-medium leading-snug">{cert.name}</h4>
                    <p className="text-sm text-silver mt-1">{cert.issuer}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Workshops */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <Zap className="text-indigo" size={28} />
              <h3 className="text-2xl font-semibold text-snow">Workshops & Symposia</h3>
            </div>
            <div className="space-y-4">
              {workshops.map((workshop, idx) => (
                <div 
                  key={idx} 
                  className="bg-navy p-5 rounded-xl border border-silver/10 hover:border-indigo/30 transition-all hover:translate-x-2 group flex items-start gap-4"
                >
                  <div className="mt-1 w-2 h-2 rounded-full bg-indigo/50 group-hover:bg-indigo transition-colors" />
                  <div>
                    <h4 className="text-snow font-medium leading-snug">{workshop.name}</h4>
                    <p className="text-sm text-silver mt-1">Organized by {workshop.organizer}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
