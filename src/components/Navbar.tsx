import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

function MonogramLogo() {
  return (
    <svg
      width="34"
      height="24"
      viewBox="0 0 44 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 transition-transform duration-200 hover:scale-105"
      aria-label="VS Monogram"
    >
      <path
        d="M0 0H9.5L16.5 21L23.5 0H33L20 30H13L0 0Z"
        fill="#111110"
      />
      <path
        d="M23 0H44V6H29.5V11H44V30H24V24H37.5V17H24L23 0Z"
        fill="#111110"
      />
    </svg>
  );
}

const links = [
  { label: 'Home',         href: '#home' },
  { label: 'About',        href: '#about' },
  { label: 'Projects',     href: '#projects' },
  { label: 'Skills',       href: '#skills' },
  { label: 'Experience',   href: '#experience' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact',      href: '#contact' },
];

export default function Navbar() {
  const [active, setActive] = useState('#home');
  const [open, setOpen]     = useState(false);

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
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [open]);

  return (
    <>
      <nav
        className="fixed top-0 left-0 w-full z-50 bg-[#F3F0E8]/92 backdrop-blur-md border-b border-[#111110]/15 transition-all duration-200"
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between mx-auto px-5 py-3 sm:px-8 max-w-[1600px]">
          {/* Logo & Brand */}
          <a
            href="#home"
            className="flex items-center gap-3 group focus:outline-hidden"
            aria-label="Vaishnav S Portfolio Home"
          >
            <MonogramLogo />
            <div className="flex flex-col">
              <span
                className="font-mono text-xs sm:text-[13px] font-bold tracking-widest text-[#111110] leading-none uppercase"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Vaishnav S
              </span>
              <span
                className="font-mono text-[9px] sm:text-[10px] tracking-[0.2em] text-[#77746D] leading-tight mt-0.5 uppercase"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Computer Science Engineer
              </span>
            </div>
          </a>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-7 xl:gap-9">
            {links.map((l) => {
              const isActive = active === l.href;
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="font-mono text-xs font-semibold tracking-[0.16em] uppercase transition-colors duration-200 relative py-1"
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      color: isActive ? '#F04424' : '#55534E',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#F04424')}
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = isActive ? '#F04424' : '#55534E')
                    }
                  >
                    {l.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#F04424] rounded-full" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Mobile toggle */}
          <div className="flex items-center gap-4 lg:hidden">
            <button
              className="text-[#111110] p-1.5 rounded-md hover:bg-[#111110]/5 transition-colors"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu modal overlay (Warm Ivory Editorial) */}
      {open && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F3F0E8] backdrop-blur-xl animate-fadeIn px-6">
          <button
            onClick={() => setOpen(false)}
            className="absolute top-5 right-5 text-[#111110] p-2.5 rounded-full bg-[#111110]/5 hover:bg-[#111110]/10 transition-colors"
            aria-label="Close menu"
          >
            <X size={24} />
          </button>

          <div className="flex flex-col items-center gap-1 mb-8">
            <MonogramLogo />
            <span
              className="font-mono text-xs font-bold tracking-widest text-[#111110] uppercase mt-2"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              Vaishnav S
            </span>
          </div>

          <ul className="flex flex-col items-center gap-5 w-full max-w-xs">
            {links.map((l) => (
              <li key={l.href} className="w-full">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-mono text-base font-bold tracking-[0.2em] uppercase transition-colors duration-200 py-2 border-b border-[#111110]/10 flex items-center justify-between w-full"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    color: active === l.href ? '#F04424' : '#111110',
                  }}
                >
                  <span>{l.label}</span>
                  <ArrowUpRight size={16} className="text-[#F04424]" />
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-8 inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.16em] text-[#F04424]"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            <span className="w-2 h-2 rounded-full bg-[#F04424]" />
            AVAILABLE FOR OPPORTUNITIES
          </a>
        </div>
      )}
    </>
  );
}
