import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Briefcase, GraduationCap, Users, Award, Code, CheckCircle } from 'lucide-react';

const experiences = [
  {
    role: 'Trainee, PwC Launchpad (Modern Data Systems & GenAI)',
    company: 'PwC Acceleration Center India',
    period: 'Feb 2026 – Aug 2026',
    location: 'Remote',
    highlights: [
      'Completed rigorous industry-standard training in Modern Data Systems, core Java programming, and Salesforce for scalable enterprise solutions.',
      'Developed functional expertise in Generative AI integrations, agentic workflows, and prompt engineering, adhering to SDLC standards.',
      'Engaged in executive leadership connect sessions, technical masterclasses, and corporate mentorship.'
    ]
  },
  {
    role: 'Open Source Contributor',
    company: 'Elite Coders Summer of Code (ECSoC 2026)',
    period: 'Jun 2026 – Aug 2026',
    location: 'Remote',
    highlights: [
      'Contributed actively to open-source repositories and development pipelines in an agile engineering environment.',
      'Managed version control, raised quality pull requests, debugged issues, and collaborated with distributed developer teams.'
    ]
  },
  {
    role: 'Academic Peer Teacher (C++ OOP & Discrete Mathematics)',
    company: 'G H Raisoni College of Engineering',
    period: 'Aug 2025 – Jun 2026',
    location: 'Nagpur, Maharashtra',
    highlights: [
      'Instructed junior engineering cohorts in Object-Oriented Programming (C++) lab practicals and Discrete Mathematics theory.',
      'Reinforced core conceptual mastery of algorithmic complexity, memory management, OOP principles, Trees, and Graphs.'
    ]
  }
];

const leadershipPositions = [
  {
    title: 'President',
    org: 'National Service Scheme (NSS), GHRCE',
    desc: 'Leading a team of 100+ student volunteers to drive impactful community initiatives, social drives, and campus outreach.'
  },
  {
    title: 'Chairperson',
    org: 'Centre of Excellence (CoE) in Data Science',
    desc: 'Directing technical workshops, coding bootcamps, and algorithmic problem-solving sessions for the student body.'
  },
  {
    title: 'Executive Committee (AIML & Robotics)',
    org: 'Google Developer Groups on Campus (GDG) GHRCE',
    desc: 'Organizing AI/ML hackathons, developer speaker sessions, and hands-on technological showcases.'
  },
  {
    title: 'Department Student Mentor',
    org: 'Dept. of CSE, GHRCE',
    desc: 'Mentoring peers and junior students in academic coursework, competitive coding, and technical career preparation.'
  }
];

const About = () => {
  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-navy/30 relative">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="text-indigo text-sm font-semibold uppercase tracking-wider">Get To Know Me</span>
          <h2 className="text-3xl md:text-5xl font-bold text-snow mt-2 mb-4">About & Experience</h2>
          <div className="w-20 h-1.5 bg-indigo mx-auto rounded-full" />
        </motion.div>

        {/* Narrative & Career Objective */}
        <div className="grid lg:grid-cols-12 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-navy/60 border border-silver/10 rounded-2xl p-8 backdrop-blur-sm"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-indigo/15 rounded-xl text-indigo">
                <BookOpen size={24} />
              </div>
              <h3 className="text-2xl font-bold text-snow">Career Objective & Background</h3>
            </div>
            <div className="space-y-4 text-silver text-base leading-relaxed">
              <p>
                I am a detail-oriented <span className="text-snow font-semibold">B.Tech Computer Science Engineering student (CGPA 9.22, minor in AI)</span> at GHRCE Nagpur, with hands-on experience in Java, Python, modern web development, and generative AI integration.
              </p>
              <p>
                As a consistent academic performer, <span className="text-indigo font-medium">Department Topper</span>, and <span className="text-indigo font-medium">NSS President</span>, I bring humble eagerness to learn, sharp problem-solving skills, and a genuine passion for engineering systems that make a tangible difference.
              </p>
              <p>
                From building multi-agent AI travel planners using <span className="text-snow font-medium">LangGraph & LangChain</span> to engineering <span className="text-snow font-medium">Graph Neural Networks (GNNs)</span> for clinical drug-drug interaction prediction, my focus is on turning cutting-edge research into dependable software.
              </p>
            </div>
          </motion.div>

          {/* Education Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 flex flex-col justify-between gap-6"
          >
            <div className="bg-navy/60 border border-silver/10 rounded-2xl p-6 relative overflow-hidden group hover:border-indigo/40 transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 bg-indigo/15 text-indigo rounded-lg">
                  <GraduationCap size={22} />
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 bg-emerald-500/15 text-emerald-400 rounded-full border border-emerald-500/20">
                  CGPA 9.22
                </span>
              </div>
              <h4 className="text-lg font-bold text-snow">B.Tech in Computer Science & Engineering</h4>
              <p className="text-sm text-silver/90 mt-1">Minor in Artificial Intelligence</p>
              <p className="text-xs text-silver mt-1">G H Raisoni College of Engineering, Nagpur • Till 6th Sem (Expected June 2027)</p>
              <div className="mt-4 pt-3 border-t border-silver/10 text-xs text-silver/80">
                <span className="font-semibold text-snow">Core Coursework:</span> DSA, OOP, DBMS, Operating Systems, Computer Networks, Discrete Mathematics, Cloud Computing.
              </div>
            </div>

            <div className="bg-navy/60 border border-silver/10 rounded-2xl p-6 relative overflow-hidden group hover:border-indigo/40 transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 bg-indigo/15 text-indigo rounded-lg">
                  <GraduationCap size={22} />
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 bg-indigo/15 text-indigo rounded-full border border-indigo/20">
                  73.5%
                </span>
              </div>
              <h4 className="text-lg font-bold text-snow">Higher Secondary Certificate (HSC - 12th)</h4>
              <p className="text-xs text-silver mt-1">Mahatma Gandhi Junior College, Nagpur • Completed May 2023</p>
            </div>
          </motion.div>
        </div>

        {/* Experience Section */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 bg-indigo/15 rounded-xl text-indigo">
              <Briefcase size={24} />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-snow">Professional Experience</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-navy/50 border border-silver/10 rounded-2xl p-6 flex flex-col justify-between hover:border-indigo/40 hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-medium text-indigo bg-indigo/10 px-2.5 py-1 rounded-md">
                      {exp.period}
                    </span>
                    <span className="text-xs text-silver/70">{exp.location}</span>
                  </div>
                  <h4 className="text-lg font-bold text-snow mt-2 mb-1">{exp.role}</h4>
                  <h5 className="text-sm font-medium text-silver mb-4">{exp.company}</h5>
                  <ul className="space-y-2 text-xs text-silver/85 leading-relaxed">
                    {exp.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle size={14} className="text-indigo shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Leadership & Campus Roles */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 bg-indigo/15 rounded-xl text-indigo">
              <Users size={24} />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-snow">Leadership & Responsibilities</h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadershipPositions.map((pos, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-navy/40 border border-silver/10 rounded-xl p-5 hover:border-indigo/40 transition-colors"
              >
                <span className="text-xs font-semibold text-indigo uppercase tracking-wider">{pos.title}</span>
                <h4 className="text-base font-bold text-snow mt-1 mb-2">{pos.org}</h4>
                <p className="text-xs text-silver/80 leading-relaxed">{pos.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
