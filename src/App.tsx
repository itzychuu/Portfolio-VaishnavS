import { lazy, Suspense } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import TargetCursor from '@/components/TargetCursor/TargetCursor';
import Background from '@/components/Background';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';

const About = lazy(() => import('@/components/About'));
const Projects = lazy(() => import('@/components/Projects'));
const Skills = lazy(() => import('@/components/Skills'));
const Experience = lazy(() => import('@/components/Experience'));
const Certificates = lazy(() => import('@/components/Certificates'));
const Gallery = lazy(() => import('@/components/Gallery'));
const Contact = lazy(() => import('@/components/Contact'));
const Footer = lazy(() => import('@/components/Footer'));

function App() {
  useScrollReveal();

  return (
    <>
      <div className="page-overlay" aria-hidden="true" />
      <TargetCursor
        spinDuration={2.4}
        hoverDuration={0.2}
        size={28}
        cornerSize={8}
        thickness={1.5}
        padding={6}
        dotSize={3}
        cursorColor="rgba(255, 255, 255, 0.85)"
        cursorColorOnTarget="#ffffff"
        blendMode="difference"
        parallaxOn
        matchRadius
        showLabel={false}
        clickEffect
        hideDefaultCursor
        targetSelector="a, button, .cursor-target, [role='button'], input, textarea"
      />
      <Background />
      <div className="noise-overlay" />
      <Navbar />

      <main className="relative" style={{ zIndex: 2 }}>
        <Hero />
        <Suspense fallback={<div className="min-h-[40vh]" />}>
          <About />
          <Projects />
          <Skills />
          <Experience />
          <Certificates />
          <Gallery />
          <Contact />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  );
}

export default App;
