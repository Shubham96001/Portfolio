import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Blog from './components/Blog';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-charcoal min-h-screen font-sans selection:bg-indigo/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Certifications />
        <Blog />
        <Contact />
      </main>
      
      <footer className="bg-navy py-8 border-t border-silver/10 text-center">
        <div className="container mx-auto px-6">
          <p className="text-silver text-sm">
            &copy; {new Date().getFullYear()} Shubham Nilesh Verma. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
