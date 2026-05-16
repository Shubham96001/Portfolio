import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Briefcase, GraduationCap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 px-6 md:px-12 bg-navy/30">
      <div className="container mx-auto max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-snow mb-4">About Me</h2>
          <div className="w-20 h-1 bg-indigo mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <BookOpen className="text-indigo" size={24} />
              <h3 className="text-2xl font-semibold text-snow">My Journey</h3>
            </div>
            <div className="space-y-6 text-silver leading-relaxed">
              <p>
                I am a consistent academic performer and department topper currently pursuing my B.Tech in CSE at G H Raisoni College of Engineering. My technical playground spans from full-stack web development using modern JavaScript frameworks to designing specialized machine learning data models in Python. I thrive on architectural challenges, like optimizing backend processing logic and handling intense student traffic streams under pressure.
              </p>
              <p>
                Beyond writing code, I strongly believe in giving back to the community and empowering peers. Serving as the Vice President of the National Service Scheme (NSS) has honed my leadership, critical thinking, and coordination skills. Additionally, as a Peer Teacher for Object-Oriented Programming and Discrete Mathematics, I break down complex programming paradigms and mathematical logic into digestible practical sessions for juniors.
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-10"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Briefcase className="text-indigo" size={24} />
                <h3 className="text-2xl font-semibold text-snow">Experience</h3>
              </div>
              <div className="space-y-6 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-silver/20 before:to-transparent">
                {/* Timeline Item 1 */}
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-indigo bg-navy shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow" />
                  <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-1.25rem)] pl-4 md:pl-0 md:group-odd:pr-4 md:group-even:pl-4">
                    <div className="bg-navy p-4 rounded-lg shadow-sm border border-silver/10 hover:border-indigo/50 transition-colors">
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="font-semibold text-snow text-sm">Vice President</h4>
                        <span className="text-xs text-indigo font-medium">2025 - 2026</span>
                      </div>
                      <h5 className="text-xs text-silver mb-2">NSS</h5>
                      <p className="text-xs text-silver/80 leading-relaxed">
                        Led community impact strategies, coordinated campus-wide social service actions, and managed cross-functional volunteer execution teams.
                      </p>
                    </div>
                  </div>
                </div>
                {/* Timeline Item 2 */}
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-indigo bg-navy shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow" />
                  <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-1.25rem)] pl-4 md:pl-0 md:group-odd:pr-4 md:group-even:pl-4">
                    <div className="bg-navy p-4 rounded-lg shadow-sm border border-silver/10 hover:border-indigo/50 transition-colors">
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="font-semibold text-snow text-sm">Executive Committee</h4>
                        <span className="text-xs text-indigo font-medium">2026 - Present</span>
                      </div>
                      <h5 className="text-xs text-silver mb-2">GDG on Campus GHRCE</h5>
                      <p className="text-xs text-silver/80 leading-relaxed">
                        Fostering a tech ecosystem by organizing hackathons, AI workshops, and community-driven coding events.
                      </p>
                    </div>
                  </div>
                </div>
                {/* Timeline Item 3 */}
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-indigo bg-navy shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow" />
                  <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-1.25rem)] pl-4 md:pl-0 md:group-odd:pr-4 md:group-even:pl-4">
                    <div className="bg-navy p-4 rounded-lg shadow-sm border border-silver/10 hover:border-indigo/50 transition-colors">
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="font-semibold text-snow text-sm">Peer Teacher</h4>
                        <span className="text-xs text-indigo font-medium">2025 - 2026</span>
                      </div>
                      <h5 className="text-xs text-silver mb-2">Dept. of CSE, GHRCE</h5>
                      <p className="text-xs text-silver/80 leading-relaxed">
                        Conducted hands-on practical guidance for Object-Oriented Programming and theory sessions for Discrete Mathematics.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-6">
                <GraduationCap className="text-indigo" size={24} />
                <h3 className="text-2xl font-semibold text-snow">Education</h3>
              </div>
              <div className="space-y-4">
                <div className="bg-navy p-5 rounded-xl border border-silver/10 hover:border-indigo/30 transition-colors">
                  <h4 className="font-semibold text-snow mb-1">B.Tech - Computer Science & Engineering</h4>
                  <p className="text-sm text-silver mb-2">G H Raisoni College of Engineering, Nagpur <span className="text-xs opacity-70">(Graduation: June 2027)</span></p>
                  <div className="flex gap-2">
                    <span className="inline-block px-2 py-1 bg-indigo/10 text-indigo text-xs rounded-md font-medium">9.32 CGPA</span>
                    <span className="inline-block px-2 py-1 bg-navy text-silver border border-silver/20 text-xs rounded-md">Minor in AI</span>
                  </div>
                </div>
                <div className="bg-navy p-5 rounded-xl border border-silver/10 hover:border-indigo/30 transition-colors">
                  <h4 className="font-semibold text-snow mb-1">Higher Secondary Education (12th)</h4>
                  <p className="text-sm text-silver mb-2">Mahatma Gandhi Junior College, Nagpur <span className="text-xs opacity-70">(Completed: May 2023)</span></p>
                  <span className="inline-block px-2 py-1 bg-silver/10 text-snow text-xs rounded-md font-medium">73.5%</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
