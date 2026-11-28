import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Download } from 'lucide-react';

function MonogramLogo() {
  return (
    <svg
      width="26"
      height="20"
      viewBox="0 0 44 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 transition-transform duration-300 group-hover:scale-105"
      aria-label="VS Monogram"
    >
      <path d="M0 0H9.5L16.5 21L23.5 0H33L20 30H13L0 0Z" fill="#ffffff" />
      <path d="M23 0H44V6H29.5V11H44V30H24V24H37.5V17H24L23 0Z" fill="#ffffff" fillOpacity="0.82" />
    </svg>
  );
}

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [active, setActive] = useState('#home');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = links.map((l) => document.querySelector(l.href));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive('#' + entry.target.id);
        });
      },
      { threshold: 0.25 }
    );
    sections.forEach((s) => s && observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#050505]/80 backdrop-blur-xl border-b border-white/[0.08]'
            : 'bg-transparent border-b border-transparent'
        }`}
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between mx-auto px-5 py-3.5 sm:px-8 lg:px-12 max-w-[1440px]">
          {/* Brand */}
          <a
            href="#home"
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="Vaishnav S Portfolio Home"
          >
            <MonogramLogo />
            <span
              className="text-sm sm:text-[15px] font-semibold tracking-tight text-white/95"
              style={{ fontFamily: 'var(--font-alt)' }}
            >
              Vaishnav S
            </span>
          </a>

          {/* Desktop center links */}
          <ul className="hidden lg:flex items-center gap-2">
            {links.map((l) => {
              const isActive = active === l.href;
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className={`block px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-white/[0.09] text-white border border-white/[0.12]'
                        : 'text-neutral-400 hover:text-white border border-transparent'
                    }`}
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right action: Download CV + Mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href="/Documents/VaishnavResumeLatest.pdf"
              download="Vaishnav_S_Resume.pdf"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-white/90 bg-white/[0.04] border border-white/[0.14] hover:bg-white hover:text-[#050505] hover:border-white transition-all duration-250"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              <Download size={13} />
              <span>Download CV</span>
            </a>

            <button
              className="lg:hidden text-white/90 p-2 rounded-full bg-white/[0.04] border border-white/[0.1] hover:bg-white/[0.1] transition-colors"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu modal overlay */}
      {open && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505]/95 backdrop-blur-2xl px-6 animate-[fadeIn_0.25s_ease]">
          <button
            onClick={() => setOpen(false)}
            className="absolute top-5 right-5 text-white/80 p-2.5 rounded-full bg-white/[0.05] border border-white/[0.12] hover:bg-white/[0.12] hover:text-white transition-colors"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>

          <div className="flex items-center gap-3 mb-10">
            <MonogramLogo />
            <span
              className="text-base font-semibold tracking-tight text-white"
              style={{ fontFamily: 'var(--font-alt)' }}
            >
              Vaishnav S
            </span>
          </div>

          <ul className="flex flex-col items-center gap-2 w-full max-w-xs">
            {links.map((l) => {
              const isActive = active === l.href;
              return (
                <li key={l.href} className="w-full">
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 flex items-center justify-between w-full border ${
                      isActive
                        ? 'bg-white/[0.09] border-white/[0.16] text-white'
                        : 'bg-transparent border-transparent text-neutral-400 hover:text-white hover:bg-white/[0.04]'
                    }`}
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    <span>{l.label}</span>
                    <ArrowUpRight size={15} className="text-neutral-500" />
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href="/Documents/VaishnavResumeLatest.pdf"
            download="Vaishnav_S_Resume.pdf"
            onClick={() => setOpen(false)}
            className="mt-8 inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-medium bg-white text-[#050505] hover:bg-neutral-200 transition-colors"
          >
            <Download size={14} />
            <span>Download CV</span>
          </a>
        </div>
      )}
    </>
  );
}
