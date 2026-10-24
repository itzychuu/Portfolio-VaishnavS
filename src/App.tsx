import { useScrollReveal, useProgressBars } from '@/hooks/useScrollReveal';
import TargetCursor from '@/components/TargetCursor/TargetCursor';
import Background from '@/components/Background';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Certificates from '@/components/Certificates';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

function App() {
  useScrollReveal();
  useProgressBars();

  return (
    <>
      {/* Page-load overlay: fades from solid black to transparent on every load */}
      <div className="page-overlay" aria-hidden="true" />
      <TargetCursor
        spinDuration={2}
        hoverDuration={0.2}
        size={36}
        cornerSize={12}
        thickness={3}
        padding={6}
        dotSize={4}
        cursorColor="#ffffff"
        cursorColorOnTarget="#ffffff"
        blendMode="difference"
        parallaxOn
        matchRadius
        showLabel
        clickEffect
        hideDefaultCursor
        targetSelector="a, button, .cursor-target, [role='button'], input, textarea"
      />
      <Background />
      <div className="noise-overlay" />
      <Navbar />

      <main className="relative" style={{ zIndex: 2 }}>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Certificates />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
