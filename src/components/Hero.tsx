import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative w-full h-[100dvh] min-h-[580px] max-h-[100dvh] bg-[#F3F0E8] text-[#111110] flex flex-col justify-between selection:bg-[#F04424] selection:text-white overflow-hidden pt-14 sm:pt-16 pb-2 sm:pb-3"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* ── Archival Paper Grain Texture ── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035] mix-blend-multiply z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      {/* ── MAIN HERO BODY (Collage centered on the page and significantly enlarged) ── */}
      <div className="relative z-10 max-w-[1580px] w-full mx-auto px-5 sm:px-8 lg:px-12 flex-1 flex flex-col justify-center min-h-0 py-1 sm:py-2">
        <div className="relative flex flex-col lg:flex-row items-center justify-between w-full">
          
          {/* ════ LEFT COLUMN: Identity & Headline ════ */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-[400px] xl:w-[450px] shrink-0 z-20 flex flex-col justify-center"
          >
            {/* Index / Coordinate Line */}
            <div className="mb-2 sm:mb-3">
              <span
                className="font-mono text-[11px] sm:text-xs font-bold tracking-[0.2em] text-[#77746D] block mb-1"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                [ 01 ]
              </span>
              <p
                className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] text-[#55534E] uppercase leading-snug"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                COMPUTER SCIENCE ENGINEER<br />
                <span className="text-[#77746D]">DEVELOPER • DESIGNER • CURIOUS BUILDER</span>
              </p>
            </div>

            {/* Giant Monolithic Name Headline */}
            <h1
              className="tracking-[-0.03em] leading-[0.86] select-none text-[#111110] flex flex-col"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
              }}
            >
              <span className="text-5xl sm:text-6xl md:text-7xl lg:text-[4.8rem] xl:text-[5.8rem] font-black uppercase">
                VAISHNAV
              </span>
              <span className="text-5xl sm:text-6xl md:text-7xl lg:text-[4.8rem] xl:text-[5.8rem] font-light tracking-wider text-[#111110]/95 uppercase">
                S.
              </span>
            </h1>

            {/* Signal Orange Accent Bar */}
            <div className="w-14 h-1 bg-[#F04424] mt-3 sm:mt-4 rounded-full" />

            {/* Action Buttons */}
            <div className="mt-5 sm:mt-7 flex flex-wrap items-center gap-4 sm:gap-6">
              {/* Button 1: Explore Selected Work */}
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 bg-[#111110] text-[#F3F0E8] px-6 py-3 font-mono text-xs font-bold tracking-[0.14em] uppercase transition-all duration-200 hover:bg-[#F04424] hover:shadow-lg active:scale-95 cursor-target"
                data-cursor-label="Explore"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                <ArrowUpRight className="w-3.5 h-3.5 text-[#F3F0E8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span>EXPLORE MY WORK</span>
              </a>

              {/* Button 2: About Me */}
              <a
                href="#about"
                className="group inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.14em] text-[#111110] uppercase transition-colors hover:text-[#F04424] relative py-1 border-b-2 border-[#F04424] cursor-target"
                data-cursor-label="About"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                <span>ABOUT ME</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#F04424] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>

          {/* ════ CENTER: Portrait Collage (Moved to center of page & enlarged) ════ */}
          <div className="relative flex-1 w-full flex items-center justify-center min-h-0 mt-6 lg:mt-0 lg:-ml-20 xl:-ml-32 2xl:-ml-40">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[400px] sm:max-w-[480px] lg:max-w-[620px] xl:max-w-[700px] 2xl:max-w-[760px] flex items-end justify-center pt-2 sm:pt-4"
            >
              {/* Target / Focus Bracket Top-Left */}
              <div className="absolute -top-3 -left-2 sm:-top-5 sm:-left-6 pointer-events-none select-none z-20 opacity-70">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="text-[#111110]">
                  <path d="M7 2H2V7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M17 2H22V7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M7 22H2V17" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M17 22H22V17" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="12" cy="12" r="1.5" fill="currentColor"/>
                </svg>
              </div>

              {/* Fine Crosshair Top */}
              <span className="absolute -top-4 left-1/3 font-mono text-base text-[#111110]/40 select-none pointer-events-none">
                +
              </span>

              {/* Layer 1: Dark Photocopy Block (Angled left behind portrait) */}
              <div
                className="absolute top-0 sm:top-2 -left-4 sm:-left-8 lg:-left-12 w-56 sm:w-72 lg:w-[360px] xl:w-[420px] h-68 sm:h-88 lg:h-[440px] xl:h-[490px] bg-[#111110] pointer-events-none select-none z-0 transform -rotate-3 overflow-hidden shadow-lg"
                style={{
                  clipPath: 'polygon(0% 2%, 98% 0%, 100% 90%, 92% 100%, 4% 96%)',
                }}
              >
                <div
                  className="w-full h-full opacity-35 bg-cover bg-center filter grayscale contrast-125"
                  style={{
                    backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px), linear-gradient(135deg, rgba(0,0,0,0.85) 0%, rgba(20,20,20,0.95) 100%)`,
                    backgroundSize: '4px 4px, 100% 100%',
                  }}
                />
              </div>

              {/* Layer 2: Signal Orange Paper Cutout (Angled right behind shoulder) */}
              <div
                className="absolute top-4 sm:top-8 -right-3 sm:-right-6 lg:-right-8 xl:-right-10 w-60 sm:w-76 lg:w-[380px] xl:w-[440px] h-72 sm:h-92 lg:h-[460px] xl:h-[510px] bg-[#F04424] pointer-events-none select-none z-0 transform rotate-3 shadow-md"
                style={{
                  clipPath: 'polygon(8% 0%, 100% 6%, 94% 94%, 0% 100%, 0% 14%)',
                }}
              >
                <div
                  className="w-full h-full opacity-20 mix-blend-multiply"
                  style={{
                    backgroundImage: `radial-gradient(#111110 1.2px, transparent 1.2px)`,
                    backgroundSize: '6px 6px',
                  }}
                />
              </div>

              {/* Layer 3: Curved Orbital Arc */}
              <svg
                className="absolute -left-16 -bottom-3 w-[130%] h-52 sm:h-64 pointer-events-none select-none z-0 opacity-40 overflow-visible"
                viewBox="0 0 500 200"
                fill="none"
              >
                <path
                  d="M -40,170 C 60,50 380,20 540,150"
                  stroke="#111110"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />
              </svg>

              {/* Layer 4: Authentic Portrait (Enlarged and positioned centrally) */}
              <img
                src="/images/vaishnav-s-front.png"
                alt="Vaishnav S — Developer, Researcher & Security Builder"
                width={700}
                height={780}
                className="relative z-10 w-full h-auto object-contain max-h-[440px] sm:max-h-[500px] lg:max-h-[560px] xl:max-h-[620px] 2xl:max-h-[660px] pointer-events-none select-none filter contrast-[1.02]"
                loading="eager"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.src.includes('hero')) {
                    target.src = '/images/hero/vaishnav-s-front.png';
                  }
                }}
              />

              {/* Layer 5: Handwritten Annotation ("Curious by nature. Builder by practice.") */}
              <div className="absolute top-1 sm:top-4 -right-3 sm:-right-8 lg:-right-4 xl:right-0 z-20 pointer-events-none select-none transform rotate-3">
                <p
                  className="text-lg sm:text-2xl lg:text-3xl xl:text-4xl text-[#111110] font-bold leading-[1.1] whitespace-nowrap drop-shadow-xs"
                  style={{ fontFamily: "'Caveat', cursive" }}
                >
                  Curious by nature.<br />
                  <span className="relative inline-block">
                    Builder by practice.
                    <svg
                      className="absolute -bottom-1.5 left-0 w-full overflow-visible"
                      height="6"
                      viewBox="0 0 130 6"
                      fill="none"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M2 3C40 1.2 90 4.2 128 2.5"
                        stroke="#F04424"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </p>
              </div>

              {/* Fine Crosshair Bottom-Right */}
              <span className="absolute -bottom-2 -right-4 sm:-right-8 font-mono text-base text-[#111110]/40 select-none pointer-events-none">
                +
              </span>
            </motion.div>
          </div>

        </div>
      </div>

      {/* ── CLEAN BOTTOM HERO STRIP (Clean scroll explore link only, [02] text removed) ── */}
      <div className="relative z-10 max-w-[1580px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-2 pb-1 border-t border-[#111110]/10 shrink-0">
        <div className="flex items-center justify-end">
          <a
            href="#about"
            className="group flex items-center gap-2.5 cursor-target"
            data-cursor-label="Scroll"
            aria-label="Scroll to explore about section"
          >
            <span
              className="font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.16em] text-[#111110] group-hover:text-[#F04424] transition-colors uppercase"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              SCROLL TO EXPLORE
            </span>
            <div className="w-8 h-8 rounded-full border border-[#111110]/20 flex items-center justify-center transition-all duration-200 group-hover:border-[#F04424] group-hover:bg-[#F04424] group-hover:text-white">
              <ArrowDown size={13} className="transition-transform group-hover:translate-y-0.5" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
