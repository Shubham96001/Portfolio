import React from 'react';
import { Github, Linkedin, Twitter, ArrowRight, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import myPhoto from '../assets/my-photo.png';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-12 px-6 md:px-12 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo/10 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo/5 rounded-full blur-[100px] -z-10" />

      <div className="container mx-auto max-w-5xl flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 flex flex-col items-start"
        >
          <span className="text-indigo font-medium tracking-wider uppercase mb-2">Hello, World! I am</span>
          <h1 className="text-4xl md:text-6xl font-bold text-snow mb-4 leading-tight">
            Shubham Verma
          </h1>
          <h2 className="text-xl md:text-2xl text-silver mb-6">
            Full-Stack Developer & AI Specialist
          </h2>
          <p className="text-silver text-lg mb-8 max-w-2xl leading-relaxed">
            B.Tech Computer Science & Engineering student (Minor in AI) at GHRCE Nagpur.
            Passionate about bridging the gap between robust software engineering and practical AI deployment,
            I build scalable web architectures and intelligent systems that solve real-world problems.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <a
              href="#projects"
              className="bg-indigo hover:bg-indigo/90 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all hover:scale-105 shadow-lg shadow-indigo/25"
            >
              View Projects <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="border border-silver/30 hover:border-indigo text-snow hover:text-indigo px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all"
            >
              Contact Me
            </a>
          </div>

          <div className="flex items-center gap-6">
            <a href="https://github.com/Shubham96001" target="_blank" rel="noreferrer" className="text-silver hover:text-indigo transition-colors hover:scale-110">
              <Github size={24} />
            </a>
            <a href="https://linkedin.com/in/shubham-verma-cse-aspirant/" target="_blank" rel="noreferrer" className="text-silver hover:text-indigo transition-colors hover:scale-110">
              <Linkedin size={24} />
            </a>
            <a href="#" className="text-silver hover:text-indigo transition-colors hover:scale-110">
              <Twitter size={24} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 flex justify-center md:justify-end relative"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-indigo/20 rounded-full blur-2xl transform scale-110" />
            <img
              src={myPhoto}
              alt="Shubham Nilesh Verma"
              className="relative z-10 w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-4 border-indigo/30 shadow-2xl shadow-indigo/20"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
