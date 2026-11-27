import { Github, Linkedin, Twitter, Instagram, ArrowUp } from 'lucide-react';

const socials = [
  {
    icon: Linkedin,
    href: 'https://www.linkedin.com/in/1920-vaishnav-s/',
    label: 'Connect with Vaishnav S on LinkedIn',
  },
  {
    icon: Github,
    href: 'https://github.com/itzychuu',
    label: "View Vaishnav S's GitHub profile",
  },
  {
    icon: Twitter,
    href: 'https://x.com/_why_choo_',
    label: 'Follow Vaishnav S on X',
  },
  {
    icon: Instagram,
    href: 'https://www.instagram.com/_y._chuu._',
    label: 'Follow Vaishnav S on Instagram',
  },
];

export default function Footer() {
  return (
    <footer
      className="relative py-20 overflow-hidden bg-[#050505] border-t border-white/[0.08]"
      style={{ zIndex: 2 }}
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14 text-center mb-12">
        <h2
          className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.05] reveal text-white"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Got Ideas? Let&apos;s Collab
          <span className="block text-neutral-400 font-light mt-1">and Build Them Together</span>
        </h2>
      </div>

      {/* Socials */}
      <div className="flex justify-center gap-3.5 mb-14 reveal delay-200">
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            className="group bg-white/[0.04] border border-white/[0.1] rounded-full p-3.5 text-neutral-300 transition-all duration-250 hover:bg-white hover:text-[#050505] hover:border-white hover:scale-105"
          >
            <s.icon size={18} />
          </a>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/[0.08]">
          <p
            className="text-xs text-neutral-500"
            style={{ fontFamily: 'var(--font-mono-tech)' }}
          >
            © {new Date().getFullYear()} Vaishnav S. All rights reserved.
          </p>
          <p className="text-xs text-neutral-500">
            Designed &amp; Built with <span className="text-white">♥</span> by Vaishnav S
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 text-xs text-neutral-300 hover:text-white transition-colors"
            style={{ fontFamily: 'var(--font-mono-tech)' }}
          >
            <span>Back to Top</span>
            <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
