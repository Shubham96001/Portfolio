import React from 'react';
import { Github, Linkedin, Mail, MapPin, ArrowRight, Award, Sparkles, Terminal, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import myPhoto from '../assets/my-photo.png';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-28 pb-20 px-6 md:px-12 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/10 w-[500px] h-[500px] bg-indigo/15 rounded-full blur-[140px] -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[140px] -z-10 pointer-events-none" />

      <div className="container mx-auto max-w-7xl flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-16">
        {/* Left Intro Text Column */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 flex flex-col items-start"
        >
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-navy border border-indigo/30 mb-5 shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-semibold text-silver tracking-wide">
              Trainee @ PwC Launchpad | AI & Full-Stack
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-snow mb-3 leading-tight tracking-tight">
            Shubham Nilesh <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-indigo-200 to-cyan-400">Verma</span>
          </h1>

          <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-silver mb-4 flex items-center gap-2 flex-wrap">
            <span>AI Systems & Software Engineer</span>
            <span className="text-indigo-400">•</span>
            <span className="text-indigo-300 font-medium">Department Topper</span>
          </h2>

          <p className="text-silver/90 text-base md:text-lg mb-6 max-w-2xl leading-relaxed">
            B.Tech Computer Science student (<span className="text-snow font-bold">CGPA 9.22</span>, minor in AI) at GHRCE Nagpur.
            Passionate about architecting multi-agent reasoning systems, deep learning clinical pipelines,
            and scalable web platforms that solve high-impact, real-world problems.
          </p>

          {/* Quick Info Badges */}
          <div className="flex flex-wrap gap-3 mb-8 text-xs text-silver">
            <div className="flex items-center gap-1.5 bg-navy/80 px-3.5 py-2 rounded-xl border border-silver/10">
              <MapPin size={15} className="text-indigo-400" />
              <span>Nagpur, India</span>
            </div>
            <div className="flex items-center gap-1.5 bg-navy/80 px-3.5 py-2 rounded-xl border border-silver/10">
              <Award size={15} className="text-amber-400" />
              <span>Runner-Up MEDHA & Top 5 India-Israel</span>
            </div>
            <div className="flex items-center gap-1.5 bg-navy/80 px-3.5 py-2 rounded-xl border border-silver/10">
              <Sparkles size={15} className="text-indigo-400" />
              <span>President, NSS (GHRCE)</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <a
              href="#projects"
              className="bg-indigo hover:bg-indigo/90 text-white px-7 py-3.5 rounded-xl font-semibold flex items-center gap-2 transition-all hover:scale-105 shadow-lg shadow-indigo/25"
            >
              Explore Projects <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="bg-navy hover:bg-navy/80 border border-silver/20 hover:border-indigo text-snow px-7 py-3.5 rounded-xl font-semibold flex items-center gap-2 transition-all hover:scale-105"
            >
              Contact Me
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Shubham96001"
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-xl bg-navy border border-silver/15 text-silver hover:text-indigo-400 hover:border-indigo/50 transition-all hover:scale-110 shadow-sm"
              title="GitHub Profile (Shubham96001)"
            >
              <Github size={22} />
            </a>
            <a
              href="https://linkedin.com/in/shubham-verma-cse-aspirant/"
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-xl bg-navy border border-silver/15 text-silver hover:text-indigo-400 hover:border-indigo/50 transition-all hover:scale-110 shadow-sm"
              title="LinkedIn Profile"
            >
              <Linkedin size={22} />
            </a>
            <a
              href="mailto:shubhamverma9298@gmail.com"
              className="p-3 rounded-xl bg-navy border border-silver/15 text-silver hover:text-indigo-400 hover:border-indigo/50 transition-all hover:scale-110 shadow-sm"
              title="Email Shubham"
            >
              <Mail size={22} />
            </a>
          </div>
        </motion.div>

        {/* Right Photo Column - Enhanced and Prominently Enlarged */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 flex justify-center items-center relative"
        >
          <div className="relative flex items-center justify-center">
            {/* Ambient Multi-layer Aura */}
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/30 via-indigo-600/20 to-cyan-400/25 rounded-full blur-3xl transform scale-125 pointer-events-none" />
            <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 rounded-full blur-xl pointer-events-none" />

            {/* Substantially Enlarged Photo Container */}
            <div className="relative z-10 w-72 h-72 sm:w-88 sm:h-88 md:w-[420px] md:h-[420px] lg:w-[460px] lg:h-[460px] xl:w-[490px] xl:h-[490px] rounded-full p-2 bg-gradient-to-br from-indigo-400/40 via-navy to-cyan-400/30 shadow-2xl shadow-indigo/25">
              <img
                src={myPhoto}
                alt="Shubham Nilesh Verma"
                className="w-full h-full rounded-full object-cover border-4 border-navy shadow-inner"
              />
            </div>

            {/* Floating Top-Left Card: PwC Trainee */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute -top-3 -left-2 sm:-left-6 z-20 bg-navy/95 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-indigo/40 shadow-xl flex items-center gap-2.5"
            >
              <div className="p-1.5 bg-indigo/20 text-indigo-300 rounded-lg">
                <ShieldCheck size={18} />
              </div>
              <div className="text-left">
                <div className="text-[10px] text-silver uppercase font-mono tracking-wider">Industry</div>
                <div className="text-xs font-bold text-snow">PwC Launchpad Trainee</div>
              </div>
            </motion.div>

            {/* Floating Bottom-Right Card: Academic Topper */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="absolute -bottom-3 -right-2 sm:-right-6 z-20 bg-navy/95 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-indigo/40 shadow-xl flex items-center gap-2.5"
            >
              <div className="p-1.5 bg-emerald-500/20 text-emerald-400 rounded-lg">
                <Terminal size={18} />
              </div>
              <div className="text-left">
                <div className="text-[10px] text-silver uppercase font-mono tracking-wider">Department Topper</div>
                <div className="text-xs font-bold text-snow">9.22 CGPA • Rank 1</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
