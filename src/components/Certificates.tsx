import { Award, ShieldCheck, CheckCircle2, ExternalLink } from 'lucide-react';

const certificates = [
  {
    title: 'Flutter App Developer',
    issuer: 'Luminar Technolab',
    category: 'Mobile Development',
    icon: Award,
    date: '16/12/2024',
    url: 'https://drive.google.com/file/d/1vqD-Gu-H4md7-8qElF7R1FjHI9mSNwA1/view?usp=sharing',
  },
  {
    title: 'Cyber Security and Ethical Hacking',
    issuer: 'Pacelabs Trivandrum',
    category: 'Cyber Security',
    icon: ShieldCheck,
    date: '06/06/2025',
    url: 'https://drive.google.com/file/d/1k75N0bEleFiVMd35wtjdjhxRI_bwQw6v/view?usp=sharing',
  },
  {
    title: 'Cyber Security and Ethical Hacking',
    issuer: 'Techmaghi',
    category: 'Ethical Hacking',
    icon: ShieldCheck,
    date: '08/06/2026',
    url: 'https://drive.google.com/file/d/1tGh7Y77phLfQ3yxaNHhtC001K2mbtzMs/view?usp=sharing',
  },
  {
    title: 'IEEE EMBS Pune Chapter',
    issuer: 'IEEE EMBS Pune Chapter',
    category: 'Machine Learning',
    icon: ShieldCheck,
    date: '30/06/2026',
    url: 'https://drive.google.com/file/d/1sWMhknkmy3kNVaML4IN9AULtNQoMpo9V/view?usp=sharing',
  },
  {
    title: 'NVIDIA Deep Learning',
    issuer: 'NVIDIA',
    category: 'Deep Learninng',
    icon: ShieldCheck,
    date: '17/01/2026',
    url: 'https://drive.google.com/file/d/19nAOzYKqbQiAlDdWo1qIBUJwnM8wmfxW/view?usp=sharing',
  },
];

export default function Certificates() {
  return (
    <section id="certificates" className="relative py-24 sm:py-32 scroll-mt-20" style={{ zIndex: 2 }}>
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="flex items-center gap-3 mb-4 reveal">
          <span className="w-7 h-px bg-white/40" />
          <span className="section-label">Certifications</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 sm:mb-16 gap-4">
          <h2
            className="text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.025em] leading-[1.08] text-white reveal delay-100"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Verified <span className="text-neutral-400 font-light">Certificates</span>
          </h2>
          <p className="text-sm text-neutral-400 reveal delay-200">
            Professional credentials &amp; specialized training.
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, i) => {
            const Icon = cert.icon;
            return (
              <div
                key={cert.title + cert.issuer}
                className="group glass glass-hover card-tilt rounded-2xl p-6 flex flex-col justify-between reveal-scale"
                style={{ transitionDelay: `${i * 0.06}s` }}
              >
                <div>
                  {/* Top bar */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-white/[0.05] border border-white/[0.1] text-white/85 transition-transform duration-300 group-hover:scale-105">
                      <Icon size={20} />
                    </div>
                    <span
                      className="text-[10px] font-medium px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.09] text-neutral-300 uppercase tracking-[0.08em]"
                      style={{ fontFamily: 'var(--font-mono-tech)' }}
                    >
                      {cert.category}
                    </span>
                  </div>

                  {/* Title & Issuer */}
                  <h3
                    className="text-lg font-semibold text-white mb-1.5"
                    style={{ fontFamily: 'var(--font-alt)' }}
                  >
                    {cert.title}
                  </h3>
                  <p className="text-sm text-neutral-400 mb-6">{cert.issuer}</p>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-white/[0.07] mt-auto">
                  <div
                    className="flex items-center gap-1.5 text-xs text-neutral-400"
                    style={{ fontFamily: 'var(--font-mono-tech)' }}
                  >
                    <CheckCircle2 size={13} className="text-neutral-300" />
                    <span>{cert.date}</span>
                  </div>

                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-white/90 bg-white/[0.05] border border-white/[0.12] transition-all duration-250 hover:bg-white hover:text-[#050505] hover:border-white"
                    style={{ fontFamily: 'var(--font-alt)' }}
                  >
                    <span>View Certificate</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
