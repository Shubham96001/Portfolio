import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import Certifications from './components/Certifications';
import Blog from './components/Blog';
import Contact from './components/Contact';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

function App() {
  return (
    <div className="bg-charcoal min-h-screen font-sans selection:bg-indigo/30 selection:text-white text-snow">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Achievements />
        <Certifications />
        <Blog />
        <Contact />
      </main>

      <footer className="bg-navy/80 py-10 border-t border-silver/10 text-center">
        <div className="container mx-auto px-6 max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <span className="text-base font-bold text-snow">Shubham Nilesh Verma</span>
            <p className="text-xs text-silver mt-0.5">
              AI Engineer & Full-Stack Developer • Nagpur, India
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Shubham96001"
              target="_blank"
              rel="noreferrer"
              className="text-silver hover:text-indigo transition-colors"
              title="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="https://linkedin.com/in/shubham-verma-cse-aspirant/"
              target="_blank"
              rel="noreferrer"
              className="text-silver hover:text-indigo transition-colors"
              title="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="mailto:shubhamverma9298@gmail.com"
              className="text-silver hover:text-indigo transition-colors"
              title="Email"
            >
              <Mail size={18} />
            </a>
          </div>

          <p className="text-silver text-xs flex items-center justify-center gap-1">
            &copy; {new Date().getFullYear()} Shubham Verma. Crafted with precision.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;