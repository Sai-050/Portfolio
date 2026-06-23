import React from 'react';
import ParticlesBackground from './components/ParticlesBackground';
import MouseGlow from './components/MouseGlow';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Certifications from './sections/Certifications';
import Achievements from './sections/Achievements';
import CodingProfiles from './sections/CodingProfiles';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="relative text-gray-300 min-h-screen font-sans selection:bg-cyan-accent/30 selection:text-white">
      {/* Background Interactive Canvas Particles */}
      <ParticlesBackground />

      {/* Interactive Cursor Backlight */}
      <MouseGlow />

      {/* Sticky Glass Navbar */}
      <Navbar />

      {/* Main Container Layout */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Achievements />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <CodingProfiles />
        <Contact />
      </main>

      {/* Footer Details */}
      <Footer />
    </div>
  );
}

export default App;
