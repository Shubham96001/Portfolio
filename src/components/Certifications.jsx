import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, ShieldCheck } from 'lucide-react';

const certifications = [
  {
    name: 'Certificate for the Completion of C, Cpp Training',
    issuer: 'Spoken Tutorial, IIT Bombay & Edu Pyramids',
    year: 'Certified',
    category: 'Systems & Programming'
  },
  {
    name: 'The Joy of Computing Using Python',
    issuer: 'NPTEL (National Programme on Technology Enhanced Learning)',
    year: 'Certified',
    category: 'Algorithms & Python'
  },
  {
    name: 'Getting Started with AWS Cloud Essentials',
    issuer: 'Amazon Web Services (AWS)',
    year: 'Certified',
    category: 'Cloud Architecture'
  },
  {
    name: 'Certificate of National Technology Day Advanced Drone Technology',
    issuer: 'BSERC (Bharat Space Education Research Center)',
    year: 'Certified',
    category: 'Aviation & Robotics'
  },
  {
    name: 'Complete Software Engineering Course',
    issuer: 'Udemy Professional Certification',
    year: 'Certified',
    category: 'Software Engineering & SDLC'
  },
  {
    name: 'Ancient Indian Technology & Social Networks',
    issuer: 'NPTEL',
    year: 'Certified',
    category: 'Interdisciplinary Studies'
  }
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-24 px-6 md:px-12 bg-navy/30 relative">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="text-indigo text-sm font-semibold uppercase tracking-wider">Credentials</span>
          <h2 className="text-3xl md:text-5xl font-bold text-snow mt-2 mb-4">Certifications & Training</h2>
          <div className="w-20 h-1.5 bg-indigo mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="bg-navy/70 border border-silver/10 rounded-2xl p-6 flex flex-col justify-between hover:border-indigo/40 hover:-translate-y-1 transition-all duration-300 group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 bg-indigo/15 text-indigo rounded-xl group-hover:scale-110 transition-transform">
                    <Award size={22} />
                  </div>
                  <span className="text-xs font-mono px-2.5 py-1 bg-charcoal rounded-md text-silver/80 border border-silver/10">
                    {cert.category}
                  </span>
                </div>

                <h3 className="text-base font-bold text-snow mb-2 group-hover:text-indigo-300 transition-colors leading-snug">
                  {cert.name}
                </h3>
              </div>

              <div className="pt-4 border-t border-silver/10 flex items-center justify-between text-xs text-silver">
                <span className="font-medium text-silver/90">{cert.issuer}</span>
                <span className="flex items-center gap-1 text-emerald-400">
                  <CheckCircle2 size={13} /> Verified
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
