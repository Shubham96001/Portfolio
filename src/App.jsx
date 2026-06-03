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
    <div className="bg-background min-h-screen font-sans selection:bg-primary/30 selection:text-white">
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

      <footer className="bg-card py-8 border-t border-text-muted/10 text-center">
        <div className="container mx-auto px-6">
          <p className="text-text-muted text-sm">
            &copy; {new Date().getFullYear()} Shubham Verma. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;