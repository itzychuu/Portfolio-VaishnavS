import { useState, useCallback } from 'react';
import { ExternalLink, Github, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, useReducedMotion, type PanInfo } from 'framer-motion';

const projects = [
  {
    num: '01',
    title: 'Arcana - AI Phishing Detection System',
    category: 'Cybersecurity',
    desc: 'Arcana is a phishing detection system that analyzes URLs using machine learning and security signals to classify websites as Safe, Suspicious, or Critical through a browser extension and backend engine.',
    tech: ['Python', 'FastAPI', 'XGBoost', 'Firebase', 'Chrome Extension'],
    url: 'https://github.com/itzychuu/ARCANA',
    img: 'https://i.postimg.cc/X7yCBRmK/Arcana-Image.jpg',
  },
  {
    num: '02',
    title: 'GABRIEL - Autonomous Emergency Network',
    category: 'Emergency Response',
    desc: 'GABRIEL is a real-time emergency coordination system connecting ambulances, hospitals, and citizens through triage-aware dispatch, hospital readiness analysis, and vehicle tracking.',
    tech: ['Next.js', 'Python', 'PostgreSQL', 'Socket.IO', 'Google Maps'],
    url: 'https://github.com/itzychuu/Gabriel---Coordinating-Systems-Ambulance-Hospitals-and-Citizens',
    img: 'https://i.postimg.cc/vmm9T4s5/gabriel-Image.jpg',
  },
  {
    num: '03',
    title: 'TalentPilot - AI Recruitment System',
    category: 'AI Platform',
    desc: 'TalentPilot parses resumes, matches candidates to job requirements using semantic search, verifies claims with agentic workflows, and supports dynamic screening.',
    tech: ['React', 'Tauri', 'FastAPI', 'Python', 'FAISS', 'LangGraph'],
    url: 'https://github.com/itzychuu/TalentPilot',
    img: 'https://i.postimg.cc/3NjWnhhy/Talent-Pilot-AI-Recruitment-Logo.png',
  },
  {
    num: '04',
    title: 'SmartPharmacy - Inventory Intelligence',
    category: 'AI & Analytics',
    desc: 'SmartPharmacy is a predictive inventory system forecasting medicine demand, identifying stock-out risks, and optimizing supplier reordering.',
    tech: ['Python', 'FastAPI', 'Machine Learning', 'XGBoost', 'React'],
    url: '',
    img: 'https://i.postimg.cc/FsWhmzDq/Smart-Pharmacy-Analytics-Logo.png',
  },
  {
    num: '05',
    title: 'CareGuru - Healthcare Platform',
    category: 'Healthcare AI',
    desc: 'CareGuru helps users discover nearby hospitals, check doctor availability, book appointments, access emergency services, and query AI healthcare assistance.',
    tech: ['React', 'Firebase', 'Python', 'AI', 'Vercel'],
    url: 'https://careguruv2-updated.vercel.app/',
    img: 'https://i.ibb.co/ZpdMYpDZ/Screenshot-2026-07-26-150658.png',
  },
  {
    num: '06',
    title: 'DocuSmith - AI Report Generator',
    category: 'AI Productivity',
    desc: 'DocuSmith is an AI-powered report generation platform that helps users create structured documents with intelligent assistance through a modern UI.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'FastAPI', 'Python'],
    url: 'https://docusmithv2.vercel.app/',
    img: 'https://i.postimg.cc/wMWY64c3/Docu-Smith.png',
  },
  {
    num: '07',
    title: 'Coding Club SBCE Website',
    category: 'Web Development',
    desc: 'A modern website for the Coding Club at Sree Buddha College of Engineering featuring events, team profiles, and interactive user experience.',
    tech: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    url: 'https://codingclub-sbce.vercel.app/',
    img: 'https://i.postimg.cc/hPhHLr10/Coding-Club-Image.png',
  },
  {
    num: '08',
    title: 'Personal Portfolio Website',
    category: 'Personal Website',
    desc: 'A personal portfolio showcasing projects, technical skills, career timeline, and certifications across software development, AI, UI/UX, and cybersecurity.',
    tech: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    url: 'https://vaishnav-s.vercel.app/',
    img: 'https://i.postimg.cc/66bPpZxQ/Portfolio-Image.png',
  },
];

function getCircularOffset(index: number, activeIndex: number, total: number) {
  let offset = index - activeIndex;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const total = projects.length;

  const prev = useCallback(() => {
    setActiveIndex((i) => (i - 1 + total) % total);
  }, [total]);

  const next = useCallback(() => {
    setActiveIndex((i) => (i + 1) % total);
  }, [total]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -50 || info.velocity.x < -300) {
      next();
    } else if (info.offset.x > 50 || info.velocity.x > 300) {
      prev();
    }
  };

  return (
    <section id="projects" className="relative py-16 sm:py-28 scroll-mt-20 overflow-hidden" style={{ zIndex: 2 }}>
      <div className="max-w-[1320px] mx-auto px-5 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4 reveal">
          <span className="w-7 h-px bg-white/40" />
          <span className="section-label">Selected Work</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-14 gap-4">
          <div>
            <h2
              className="text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.025em] leading-[1.08] text-white reveal delay-100"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Featured <span className="text-neutral-400 font-light">Projects</span>
            </h2>
            <p className="text-sm text-neutral-400 mt-2 reveal delay-200">
              Drag sideways or click any card to explore.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAll((s) => !s)}
            className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2 rounded-full text-xs font-medium text-white/90 bg-white/[0.04] border border-white/[0.14] hover:bg-white hover:text-[#050505] hover:border-white transition-all duration-250"
          >
            <span>{showAll ? '3D Carousel View' : 'View All Projects'}</span>
            <ArrowUpRight size={13} />
          </button>
        </div>

        {showAll ? (
          /* Expanded Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p) => (
              <article
                key={p.num}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl glass glass-hover card-tilt p-5"
              >
                <div>
                  <div className="relative h-40 w-full overflow-hidden rounded-xl bg-[#0a0a0a] border border-white/[0.07] mb-5">
                    <img
                      src={p.img}
                      alt={`${p.title} — ${p.category} project by Vaishnav S`}
                      width={600}
                      height={320}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover grayscale contrast-[1.08] brightness-[0.84] transition-all duration-500 group-hover:scale-105 group-hover:brightness-95"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-[#050505]/20 to-transparent" />
                    <span
                      className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full text-[10px] font-medium text-white/90 bg-[#050505]/75 backdrop-blur-md border border-white/[0.12]"
                      style={{ fontFamily: 'var(--font-mono-tech)', letterSpacing: '0.06em' }}
                    >
                      {p.num} / {p.category}
                    </span>
                    {p.url && (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${p.title} website`}
                        className="absolute top-2.5 right-2.5 grid place-items-center w-8 h-8 rounded-full bg-[#050505]/75 backdrop-blur-md border border-white/[0.14] text-white/90 transition-all duration-250 hover:bg-white hover:text-[#050505]"
                      >
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>

                  <h3
                    className="text-lg font-semibold text-white leading-snug mb-2"
                    style={{ fontFamily: 'var(--font-alt)' }}
                  >
                    {p.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed line-clamp-2 mb-5">
                    {p.desc}
                  </p>
                </div>

                <div className="space-y-3.5 mt-auto">
                  <div className="flex flex-wrap gap-1.5">
                    {p.tech.map((t) => (
                      <span key={t} className="skill-pill">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2.5 pt-3 border-t border-white/[0.07]">
                    {p.url && (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-white text-[#050505] transition-all duration-200 hover:bg-neutral-200"
                      >
                        <ExternalLink size={12} /> Live Demo
                      </a>
                    )}
                    <a
                      href={p.url && p.url.includes('github') ? p.url : 'https://github.com/itzychuu'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-neutral-300 bg-white/[0.04] border border-white/[0.1] transition-all duration-200 hover:text-white hover:bg-white/[0.09]"
                    >
                      <Github size={12} /> Code
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* 3D Draggable Fading Coverflow Carousel */
          <div className="relative">
            <motion.div
              className="relative h-[435px] sm:h-[485px] w-full flex items-center justify-center cursor-grab active:cursor-grabbing touch-pan-y select-none overflow-hidden"
              style={{ perspective: 1200 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.16}
              onDragEnd={handleDragEnd}
            >
              {projects.map((p, idx) => {
                const offset = getCircularOffset(idx, activeIndex, total);
                const absOffset = Math.abs(offset);
                const isCenter = offset === 0;
                const isVisible = absOffset <= 2;

                const xPercent = offset * 62;
                const scale = isCenter ? 1 : absOffset === 1 ? 0.84 : 0.7;
                const opacity = isCenter ? 1 : absOffset === 1 ? 0.42 : absOffset === 2 ? 0.14 : 0;
                const rotateY = offset * -14;
                const zIndex = 30 - absOffset * 10;

                return (
                  <motion.article
                    key={p.num}
                    onClick={() => {
                      if (!isCenter && isVisible) setActiveIndex(idx);
                    }}
                    initial={false}
                    animate={{
                      x: `${xPercent}%`,
                      scale,
                      opacity,
                      rotateY: shouldReduceMotion ? 0 : rotateY,
                      zIndex,
                    }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0.1 }
                        : { type: 'spring', stiffness: 250, damping: 28, mass: 0.9 }
                    }
                    style={{
                      transformStyle: 'preserve-3d',
                      pointerEvents: isVisible ? 'auto' : 'none',
                    }}
                    className={`absolute w-[84%] sm:w-[410px] md:w-[440px] rounded-2xl glass p-4 sm:p-5 flex flex-col justify-between transition-colors duration-300 ${
                      isCenter
                        ? 'border-white/[0.2] shadow-[0_24px_60px_rgba(0,0,0,0.75)]'
                        : 'border-white/[0.08] cursor-pointer hover:border-white/[0.16]'
                    }`}
                  >
                    <div>
                      {/* Image */}
                      <div className="relative h-36 sm:h-44 w-full overflow-hidden rounded-xl bg-[#0a0a0a] border border-white/[0.07] mb-4 sm:mb-5">
                        <img
                          src={p.img}
                          alt={`${p.title} — ${p.category} project by Vaishnav S`}
                          width={600}
                          height={320}
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          className="w-full h-full object-cover grayscale contrast-[1.08] brightness-[0.86] pointer-events-none"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-[#050505]/20 to-transparent" />

                        <span
                          className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full text-[10px] font-medium text-white/90 bg-[#050505]/75 backdrop-blur-md border border-white/[0.12]"
                          style={{ fontFamily: 'var(--font-mono-tech)', letterSpacing: '0.06em' }}
                        >
                          {p.num} / {p.category}
                        </span>

                        {p.url && isCenter && (
                          <a
                            href={p.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${p.title} website`}
                            className="absolute top-2.5 right-2.5 grid place-items-center w-8 h-8 rounded-full bg-[#050505]/75 backdrop-blur-md border border-white/[0.14] text-white/90 transition-all duration-250 hover:bg-white hover:text-[#050505]"
                          >
                            <ArrowUpRight size={14} />
                          </a>
                        )}
                      </div>

                      <h3
                        className="text-lg font-semibold text-white leading-snug mb-2"
                        style={{ fontFamily: 'var(--font-alt)' }}
                      >
                        {p.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed line-clamp-2 mb-4">
                        {p.desc}
                      </p>
                    </div>

                    <div className="space-y-3.5 mt-auto">
                      <div className="flex flex-wrap gap-1.5">
                        {p.tech.slice(0, 4).map((t) => (
                          <span key={t} className="skill-pill">
                            {t}
                          </span>
                        ))}
                      </div>

                      <div
                        className={`flex items-center gap-2.5 pt-3 border-t border-white/[0.07] ${
                          isCenter ? 'pointer-events-auto' : 'pointer-events-none'
                        }`}
                      >
                        {p.url && (
                          <a
                            href={p.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-white text-[#050505] transition-all duration-200 hover:bg-neutral-200"
                          >
                            <ExternalLink size={12} /> Live Demo
                          </a>
                        )}
                        <a
                          href={p.url && p.url.includes('github') ? p.url : 'https://github.com/itzychuu'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-neutral-300 bg-white/[0.04] border border-white/[0.1] transition-all duration-200 hover:text-white hover:bg-white/[0.09]"
                        >
                          <Github size={12} /> Code
                        </a>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>

            {/* Controls & Pagination */}
            <div className="flex items-center justify-center gap-5 mt-6">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous project"
                className="w-9 h-9 rounded-full bg-white/[0.04] border border-white/[0.12] flex items-center justify-center text-neutral-300 hover:bg-white hover:text-[#050505] hover:border-white transition-all duration-200"
              >
                <ChevronLeft size={16} />
              </button>

              <div className="flex items-center gap-2">
                {projects.map((p, idx) => (
                  <button
                    key={p.num}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Select project ${p.title}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      activeIndex === idx ? 'w-6 bg-white' : 'w-2 bg-white/25 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={next}
                aria-label="Next project"
                className="w-9 h-9 rounded-full bg-white/[0.04] border border-white/[0.12] flex items-center justify-center text-neutral-300 hover:bg-white hover:text-[#050505] hover:border-white transition-all duration-200"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
