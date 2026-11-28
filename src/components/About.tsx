import { useCounter } from '@/hooks/useScrollReveal';

function Counter({ value, label }: { value: number; label: string }) {
  const ref = useCounter(value);
  return (
    <div className="pt-2 sm:pt-0">
      <div className="flex items-baseline gap-0.5">
        <span
          ref={ref}
          className="text-2xl sm:text-4xl font-bold text-white tracking-tight"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          0
        </span>
        <span className="text-xl sm:text-3xl font-light text-neutral-400">+</span>
      </div>
      <p
        className="text-[10px] sm:text-[11px] mt-1 uppercase tracking-[0.18em] text-neutral-500"
        style={{ fontFamily: 'var(--font-mono-tech)' }}
      >
        {label}
      </p>
    </div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="relative z-10 py-16 sm:py-28 scroll-mt-20 bg-[#070707] border-t border-white/[0.12] rounded-t-3xl shadow-[0_-32px_80px_rgba(0,0,0,0.95)]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-10 lg:px-14">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-4 reveal">
          <span className="w-7 h-px bg-white/40" />
          <span className="section-label">About Me</span>
        </div>

        <h2
          className="text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.025em] leading-[1.08] mb-10 sm:mb-14 reveal delay-100 text-white"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          The Story <span className="text-neutral-400 font-light">Behind</span> The Code
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Editorial Bio & Metrics */}
          <div className="lg:col-span-7 reveal-left space-y-8">
            <div className="space-y-5 text-sm sm:text-base text-neutral-400 leading-[1.8]">
              <p>
                I&apos;m <span className="text-white font-semibold">Vaishnav S</span>, a Computer Science and Engineering student from Kerala, India, with a passion for building meaningful digital experiences through technology, design, and innovation. My interests span Full-Stack Web Development, UI/UX Design, Cybersecurity, and AI applications, where I transform ideas into secure, scalable, and visually engaging products.
              </p>
              <p>
                Beyond academics, I actively contribute to student communities and collaborative initiatives, taking on leadership roles that allow me to create impact while learning from others. I enjoy working on projects that challenge me to think creatively, improve continuously, and push the boundaries of what&apos;s possible with modern technologies.
              </p>
            </div>

            {/* 3-Column Metrics */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 py-5 sm:py-6 border-y border-white/[0.08]">
              <Counter value={3} label="Years" />
              <Counter value={40} label="Projects" />
              <Counter value={80} label="Repositories" />
            </div>
          </div>

          {/* Right: Grayscale Editorial Portrait */}
          <div className="lg:col-span-5 reveal-right">
            <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[420px] rounded-2xl overflow-hidden border border-white/[0.1] bg-[#0a0a0a]">
              <img
                src="/images/hero/vaishnav-s-about.jpeg"
                alt="Vaishnav S"
                width={500}
                height={600}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[5/6] object-cover grayscale contrast-[1.08] brightness-[0.92] transition-transform duration-700 hover:scale-[1.03]"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(to top, rgba(5,5,5,0.75) 0%, rgba(5,5,5,0.1) 40%, transparent 100%)',
                }}
              />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-neutral-300">
                <span className="font-medium tracking-tight" style={{ fontFamily: 'var(--font-alt)' }}>
                  Vaishnav S
                </span>
                <span
                  className="text-[10px] uppercase tracking-[0.2em] text-neutral-400"
                  style={{ fontFamily: 'var(--font-mono-tech)' }}
                >
                  Kerala, India
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
