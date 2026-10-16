import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About & Exp', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-charcoal/90 backdrop-blur-md shadow-xl py-3 border-b border-silver/10' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#home" className="text-xl md:text-2xl font-black text-snow hover:text-indigo-400 transition-colors tracking-tight flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-indigo inline-block" />
          <span>Shubham<span className="text-indigo-400">.</span></span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-silver hover:text-snow transition-colors text-xs font-semibold uppercase tracking-wider hover:scale-105"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right CTA Links */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://github.com/Shubham96001"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-navy/80 border border-silver/10 text-silver hover:text-indigo-400 transition-colors"
            title="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href="https://linkedin.com/in/shubham-verma-cse-aspirant/"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-navy/80 border border-silver/10 text-silver hover:text-indigo-400 transition-colors"
            title="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="#contact"
            className="text-xs font-semibold px-4 py-2 rounded-xl bg-indigo hover:bg-indigo/90 text-white transition-all shadow-md shadow-indigo/20"
          >
            Hire / Connect
          </a>
        </div>

        {/* Mobile Nav Toggle */}
        <button
          className="lg:hidden text-snow p-2 rounded-lg bg-navy/80 border border-silver/10 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-navy/95 backdrop-blur-lg border-b border-silver/10 px-6 py-6 flex flex-col gap-4 overflow-hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-silver hover:text-indigo-300 font-medium text-sm py-1 border-b border-silver/5"
              >
                {link.name}
              </a>
            ))}
            <div className="flex items-center gap-3 pt-3">
              <a
                href="https://github.com/Shubham96001"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-xs text-silver hover:text-snow"
              >
                <Github size={16} /> GitHub
              </a>
              <a
                href="https://linkedin.com/in/shubham-verma-cse-aspirant/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-xs text-silver hover:text-snow"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
