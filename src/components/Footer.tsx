import { Github, Linkedin, Twitter, Instagram, ArrowUp } from 'lucide-react';

const socials = [
  { icon: Linkedin,   href: 'https://www.linkedin.com/in/1920-vaishnav-s/',   label: 'Connect with Vaishnav S on LinkedIn' },
  { icon: Github,     href: 'https://github.com/itzychuu',         label: "View Vaishnav S's GitHub profile" },
  { icon: Twitter,    href: 'https://x.com/_why_choo_',        label: 'Follow Vaishnav S on X' },
  { icon: Instagram,  href: 'https://www.instagram.com/_y._chuu._',      label: 'Follow Vaishnav S on Instagram' }
];

export default function Footer() {
  return (
    <footer className="relative py-20 overflow-hidden bg-[#F3F0E8] border-t border-[#111110]/12" style={{ zIndex: 2 }}>
      {/* Massive typography */}
      <div className="max-w-7xl mx-auto px-6 text-center mb-12">
        <h2
          className="text-5xl sm:text-7xl lg:text-9xl font-bold reveal text-[#111110]"
          style={{ fontFamily: 'var(--font-display)', lineHeight: 0.9, letterSpacing: '0.01em' }}
        >
          Got Ideas? Let's Collab <span style={{ color: 'var(--accent)' }}><br />and Build Them Together</span>
        </h2>
      </div>

      {/* Socials */}
      <div className="flex justify-center gap-4 mb-12 reveal delay-200">
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            className="group bg-white border border-[#111110]/12 rounded-full p-4 transition-all duration-200 hover:bg-[#F04424] hover:border-[#F04424] hover:scale-105 shadow-xs"
          >
            <s.icon size={20} className="text-[#111110] transition-colors duration-200 group-hover:text-white" />
          </a>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t" style={{ borderColor: 'rgba(17,17,16,0.12)' }}>
          <p className="text-xs font-mono font-medium" style={{ fontFamily: 'var(--font-mono-tech, monospace)', color: 'var(--text-secondary)' }}>
            © {new Date().getFullYear()} Vaishnav S. All rights reserved.
          </p>
          <p className="text-xs" style={{ fontFamily: 'var(--font-alt)', color: 'var(--text-secondary)' }}>
            Designed &amp; Built with <span style={{ color: 'var(--accent)' }}>♥</span> by Vaishnav S
          </p>
          <a
            href="#home"
            className="flex items-center gap-2 text-xs font-mono font-semibold transition-colors hover:text-[#F04424]"
            style={{ fontFamily: 'var(--font-mono-tech, monospace)', color: '#111110' }}
          >
            Back to Top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
