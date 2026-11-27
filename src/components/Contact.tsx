import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Instagram } from 'lucide-react';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'vaishnavshalkumar49@gmail.com',
    href: 'mailto:vaishnavshalkumar49@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 85476 12760',
    href: 'tel:+918547612760',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Pandalam, Pathanamthitta, Kerala, India',
    href: '#',
  },
];

const socials = [
  {
    icon: Linkedin,
    name: 'LinkedIn',
    handle: 'linkedin.com/in/1920-vaishnav-s',
    href: 'https://www.linkedin.com/in/1920-vaishnav-s/',
    label: 'Connect with Vaishnav S on LinkedIn',
  },
  {
    icon: Github,
    name: 'GitHub',
    handle: 'github.com/itzychuu',
    href: 'https://github.com/itzychuu',
    label: "View Vaishnav S's GitHub profile",
  },
  {
    icon: Twitter,
    name: 'X',
    handle: 'x.com/_why_choo_',
    href: 'https://x.com/_why_choo_',
    label: 'Follow Vaishnav S on X',
  },
  {
    icon: Instagram,
    name: 'Instagram',
    handle: 'instagram.com/_y._chuu._',
    href: 'https://www.instagram.com/_y._chuu._',
    label: 'Follow Vaishnav S on Instagram',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-16 sm:py-28 scroll-mt-20" style={{ zIndex: 2 }}>
      <div className="max-w-[1320px] mx-auto px-5 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-12">
          {/* Left: Heading & Intro */}
          <div className="lg:col-span-7 reveal-left">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-7 h-px bg-white/40" />
              <span className="section-label">Get In Touch</span>
            </div>

            <h2
              className="text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.025em] leading-[1.08] mb-5 text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Let&apos;s Build <span className="text-neutral-400 font-light">Together</span>
            </h2>

            <p className="text-sm sm:text-base text-neutral-400 leading-[1.8] max-w-xl">
              Have a project in mind or just want to say hello? I&apos;m always open to discussing
              new opportunities, creative ideas, or collaborations. Let&apos;s build something amazing together.
            </p>
          </div>

          {/* Right: Monochrome Paper Plane & Orbital Arc */}
          <div className="hidden lg:flex lg:col-span-5 justify-end items-center reveal-right">
            <svg
              width="280"
              height="180"
              viewBox="0 0 280 180"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="opacity-85 select-none pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="planeBody" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#737373" stopOpacity="0.8" />
                </linearGradient>
                <linearGradient id="planeWing" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#d4d4d4" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#404040" stopOpacity="0.9" />
                </linearGradient>
                <linearGradient id="planeArc" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                  <stop offset="50%" stopColor="#ffffff" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Orbital trail */}
              <path
                d="M 25 148 C 95 162, 225 130, 260 64"
                stroke="url(#planeArc)"
                strokeWidth="1.2"
              />
              {/* Paper plane */}
              <polygon points="225,35 90,92 142,110" fill="url(#planeBody)" />
              <polygon points="225,35 142,110 158,142" fill="url(#planeWing)" />
              <polygon points="225,35 158,142 204,124" fill="#a3a3a3" fillOpacity="0.55" />
              <polygon points="142,110 158,142 169,122" fill="#262626" />
            </svg>
          </div>
        </div>

        {/* Contact Details Pills */}
        <div className="flex flex-wrap gap-3 sm:gap-3.5 mb-4 sm:mb-5 reveal">
          {contactInfo.map((c) => (
            <a
              key={c.label}
              href={c.href}
              className="group inline-flex items-center gap-3 px-4 py-2.5 rounded-full glass glass-hover max-w-full"
            >
              <span className="w-7 h-7 rounded-full bg-white/[0.06] border border-white/[0.1] flex items-center justify-center text-neutral-300 group-hover:bg-white group-hover:text-[#050505] transition-all duration-250 shrink-0">
                <c.icon size={13} />
              </span>
              <span className="text-xs sm:text-sm text-neutral-200 group-hover:text-white transition-colors break-all sm:break-normal">
                {c.value}
              </span>
            </a>
          ))}
        </div>

        {/* Social Media Handles */}
        <div className="flex flex-wrap gap-3.5 reveal delay-100">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full glass glass-hover"
            >
              <span className="w-7 h-7 rounded-full bg-white/[0.06] border border-white/[0.1] flex items-center justify-center text-neutral-300 group-hover:bg-white group-hover:text-[#050505] transition-all duration-250 shrink-0">
                <s.icon size={13} />
              </span>
              <span className="text-xs sm:text-sm text-neutral-300 group-hover:text-white transition-colors">
                {s.handle}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
