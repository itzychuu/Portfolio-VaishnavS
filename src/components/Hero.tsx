import { ArrowUpRight, Mail, ChevronDown } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const heroOpacity = useTransform(scrollY, [80, 760], [1, 0]);
  const heroScale = useTransform(scrollY, [80, 760], [1, 0.92]);
  const heroY = useTransform(scrollY, [80, 760], [0, 32]);

  return (
    <motion.section
      id="home"
      className="sticky top-0 z-0 w-full min-h-[100dvh] flex flex-col justify-between overflow-hidden pt-20 sm:pt-20 pb-6 sm:pb-8 will-change-transform"
      style={{
        fontFamily: 'var(--font-body)',
        opacity: shouldReduceMotion ? 1 : heroOpacity,
        scale: shouldReduceMotion ? 1 : heroScale,
        y: shouldReduceMotion ? 0 : heroY,
      }}
    >
      {/* Main Hero Content */}
      <div className="relative z-10 max-w-[1320px] w-full mx-auto px-5 sm:px-10 lg:px-14 flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 sm:gap-10 lg:gap-6 w-full">
          {/* Left Column: Greeting, Name, Roles, CTAs */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 z-20 flex flex-col items-start pt-2 lg:pt-0"
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-4 sm:mb-5">
              <span className="w-7 h-px bg-white/40" />
              <span
                className="text-[11px] font-medium tracking-[0.28em] text-neutral-400 uppercase"
                style={{ fontFamily: 'var(--font-mono-tech)' }}
              >
                Hello, I&apos;m
              </span>
            </div>

            {/* Name */}
            <h1
              className="text-5xl sm:text-6xl md:text-7xl xl:text-[5.25rem] font-bold tracking-[-0.03em] leading-[1.02] text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Vaishnav S
            </h1>

            {/* Roles */}
            <p className="mt-4 sm:mt-5 text-sm sm:text-base text-neutral-400 font-normal tracking-wide leading-relaxed max-w-xl">
              Computer Science Engineer
              <span className="mx-2.5 text-neutral-600">/</span>
              Developer
              <span className="mx-2.5 text-neutral-600">/</span>
              Designer
              <span className="mx-2.5 text-neutral-600">/</span>
              Curious Builder
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white text-[#050505] text-xs sm:text-sm font-semibold tracking-tight transition-all duration-300 hover:bg-neutral-200 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Explore My Work</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white/[0.03] text-white/90 border border-white/[0.14] text-xs sm:text-sm font-medium tracking-tight backdrop-blur-md transition-all duration-300 hover:bg-white/[0.08] hover:border-white/[0.3] active:scale-[0.98]"
              >
                <Mail size={14} className="text-neutral-400 group-hover:text-white transition-colors" />
                <span>Let&apos;s Connect</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Free-standing Blended Portrait */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex items-end justify-center lg:justify-end"
          >
            {/* Subtle monochrome studio backlight */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 55% 42%, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.02) 42%, transparent 70%)',
              }}
              aria-hidden="true"
            />

            {/* Subtle orbital light arc behind portrait */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none select-none opacity-60"
              viewBox="0 0 500 500"
              fill="none"
              aria-hidden="true"
            >
              <ellipse
                cx="265"
                cy="255"
                rx="220"
                ry="145"
                transform="rotate(-22 265 255)"
                stroke="url(#heroOrbit)"
                strokeWidth="1"
              />
              <defs>
                <linearGradient id="heroOrbit" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                  <stop offset="45%" stopColor="#ffffff" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>

            {/* Portrait image — free-standing, grayscale, masked into dark background */}
            <div className="relative w-full max-w-[290px] sm:max-w-[400px] lg:max-w-[500px] xl:max-w-[540px] flex items-end justify-center">
              <img
                src="/images/vaishnav-s-front.png"
                alt="Vaishnav S — Computer Science Engineer, Developer & Designer"
                width={700}
                height={780}
                loading="eager"
                className="w-full h-auto max-h-[38vh] sm:max-h-[56vh] lg:max-h-[76vh] object-contain object-bottom select-none pointer-events-none grayscale contrast-[1.08] brightness-[0.94]"
                style={{
                  maskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,1) 62%, rgba(0,0,0,0.65) 82%, rgba(0,0,0,0) 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,1) 62%, rgba(0,0,0,0.65) 82%, rgba(0,0,0,0) 100%)',
                }}
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.src.includes('hero')) {
                    target.src = '/images/hero/vaishnav-s-front.png';
                  }
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Center Scroll Indicator */}
      <div className="relative z-10 flex justify-center pt-2">
        <a
          href="#about"
          aria-label="Scroll to explore about section"
          className="group inline-flex flex-col items-center gap-1.5 text-neutral-500 hover:text-white transition-colors duration-300"
        >
          <span
            className="text-[10px] tracking-[0.3em] uppercase"
            style={{ fontFamily: 'var(--font-mono-tech)' }}
          >
            Scroll
          </span>
          <ChevronDown
            size={15}
            className="transition-transform duration-300 group-hover:translate-y-1"
          />
        </a>
      </div>
    </motion.section>
  );
}
