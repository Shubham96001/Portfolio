import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, Flame, Star, ShieldCheck, Target, Sparkles } from 'lucide-react';

const achievements = [
  {
    title: 'Department Academic Topper (CSE 2nd Year)',
    organization: 'G H Raisoni College of Engineering',
    category: 'Academic Honor',
    description: 'Secured Rank 1 out of 100+ students in the Department of Computer Science & Engineering. Awarded INR 5,000 cash prize for stellar academic consistency and a 9.22 CGPA.',
    badge: 'Rank 1 / 100+',
    icon: <Trophy className="text-amber-400" size={24} />
  },
  {
    title: 'Runner-Up — MEDHA 2026 Medical Device Hackathon',
    organization: 'Organized by BeTiC at GHRCE Nagpur',
    category: 'Hackathon Award',
    description: 'Engineered an AI-Based Cognitive Gaming and Memory Assistance Platform tailored for Elderly Dementia Patients under high-pressure competitive hackathon conditions.',
    badge: 'Runner-Up',
    icon: <Award className="text-indigo-400" size={24} />
  },
  {
    title: 'National Finalist — Prajatantra 2026 (Bangalore)',
    organization: 'Praja Foundation, NIUA & UN-Habitat',
    category: 'National Competition',
    description: 'Selected and qualified for the National Grand Finale in Bangalore over the flagship urban governance theme "Housing the Future: Building Cities for All".',
    badge: 'National Finalist',
    icon: <Star className="text-yellow-400" size={24} />
  },
  {
    title: 'Top 3 among 500+ AWS Builders',
    organization: 'AWS Student Community Day Nagpur / AWS SBC',
    category: 'Cloud & Architecture',
    description: 'Emerged in the Top 3 among 500+ competing engineering students and developers in the AWS Architecture & Cloud Knowledge Kahoot Quiz, winning AWS cloud credits.',
    badge: 'Top 3 / 500+',
    icon: <Flame className="text-orange-400" size={24} />
  },
  {
    title: 'Top 5 Finalist — India-Israel Hackathon & Symposium',
    organization: 'Bilateral Innovation Summit',
    category: 'Hackathon Award',
    description: 'Led technical architecture and data streams for JalRakshak (Real-time wastewater monitoring and treatment system), securing a Top 5 Finalist position.',
    badge: 'Top 5 Finalist',
    icon: <ShieldCheck className="text-emerald-400" size={24} />
  },
  {
    title: 'Team Lead — Smart India Hackathon (SIH 2025 & SIH 2026)',
    organization: 'Ministry of Education & AICTE',
    category: 'National Hackathon',
    description: 'Led multi-disciplinary development teams through rigorous rounds of SIH 2025 and SIH 2026, architecting algorithmic solutions and data pipelines.',
    badge: 'Team Lead',
    icon: <Target className="text-cyan-400" size={24} />
  }
];

const otherParticipations = [
  'Triwizardathon 1.0',
  'UPAY Samadhan 2026',
  'SIH 2025 Internal Round (Shortlisted)',
  'SIH 2026 Regional Phase',
  'AWS Community Days & Hands-on Labs'
];

const Achievements = () => {
  return (
    <section id="achievements" className="py-24 px-6 md:px-12 bg-charcoal relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-indigo/10 rounded-full blur-[100px] -z-10 pointer-events-none" />

      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="text-indigo text-sm font-semibold uppercase tracking-wider">Honors & Recognition</span>
          <h2 className="text-3xl md:text-5xl font-bold text-snow mt-2 mb-4">Achievements & Hackathons</h2>
          <div className="w-20 h-1.5 bg-indigo mx-auto rounded-full" />
        </motion.div>

        {/* Featured Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {achievements.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="bg-navy/60 border border-silver/10 rounded-2xl p-6 flex flex-col justify-between hover:border-indigo/40 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-indigo/5 transition-all duration-300 group"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="p-2.5 bg-charcoal rounded-xl border border-silver/10 group-hover:border-indigo/30 transition-colors">
                    {item.icon}
                  </div>
                  <span className="px-3 py-1 bg-indigo/15 text-indigo-300 text-xs font-semibold rounded-full border border-indigo/25">
                    {item.badge}
                  </span>
                </div>

                <span className="text-[11px] font-mono text-silver/70 uppercase tracking-wider">
                  {item.category}
                </span>
                <h3 className="text-lg font-bold text-snow mt-1 mb-1 group-hover:text-indigo-300 transition-colors">
                  {item.title}
                </h3>
                <h4 className="text-xs font-medium text-silver/80 mb-3">{item.organization}</h4>
                <p className="text-xs text-silver/85 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Participations Pill Banner */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-navy/40 border border-silver/10 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <Sparkles className="text-indigo-400 shrink-0" size={20} />
            <span className="text-sm font-semibold text-snow">Other Key Hackathons & Engagements:</span>
          </div>
          <div className="flex flex-wrap gap-2 justify-center sm:justify-end">
            {otherParticipations.map((p, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-charcoal/80 text-silver text-xs rounded-lg border border-silver/10"
              >
                {p}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
