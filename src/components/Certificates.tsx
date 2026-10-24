import { Award, ShieldCheck, CheckCircle2, ExternalLink } from 'lucide-react';
import BorderGlow from './BorderGlow/BorderGlow';

const certificates = [
  {
    title: 'Flutter App Developer',
    issuer: 'Luminar Technolab',
    category: 'Mobile Development',
    icon: Award,
    date: '16/12/2024',
    url: 'https://drive.google.com/file/d/1vqD-Gu-H4md7-8qElF7R1FjHI9mSNwA1/view?usp=sharing', // Replace with your certificate link / PDF URL
  },
  {
    title: 'Cyber Security and Ethical Hacking',
    issuer: 'Pacelabs Trivandrum',
    category: 'Cyber Security',
    icon: ShieldCheck,
    date: '06/06/2025',
    url: 'https://drive.google.com/file/d/1k75N0bEleFiVMd35wtjdjhxRI_bwQw6v/view?usp=sharing', // Replace with your certificate link / PDF URL
  },
  {
    title: 'Cyber Security and Ethical Hacking',
    issuer: 'Techmaghi',
    category: 'Ethical Hacking',
    icon: ShieldCheck,
    date: '08/06/2026',
    url: 'https://drive.google.com/file/d/1tGh7Y77phLfQ3yxaNHhtC001K2mbtzMs/view?usp=sharing', // Replace with your certificate link / PDF URL
  },
  {
    title: 'IEEE EMBS Pune Chapter',
    issuer: 'IEEE EMBS Pune Chapter',
    category: 'Machine Learning',
    icon: ShieldCheck,
    date: '30/06/2026',
    url: 'https://drive.google.com/file/d/1sWMhknkmy3kNVaML4IN9AULtNQoMpo9V/view?usp=sharing', // Replace with your certificate link / PDF URL
  },
  {
    title: 'NVIDIA Deep Learning',
    issuer: 'NVIDIA',
    category: 'Deep Learninng',
    icon: ShieldCheck,
    date: '17/01/2026',
    url: 'https://drive.google.com/file/d/19nAOzYKqbQiAlDdWo1qIBUJwnM8wmfxW/view?usp=sharing', // Replace with your certificate link / PDF URL
  },
];

export default function Certificates() {
  return (
    <section id="certificates" className="relative py-20 sm:py-32 scroll-mt-20" style={{ zIndex: 2 }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-4 reveal">
          <span className="w-8 h-px" style={{ background: 'var(--accent)' }} />
          <span className="section-label">Certifications</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16">
          <h2
            className="text-4xl sm:text-6xl lg:text-7xl font-bold reveal delay-100"
            style={{ fontFamily: 'var(--font-display)', lineHeight: 0.95 }}
          >
            Verified <span style={{ color: 'var(--accent)' }}>Certificates</span>
          </h2>
          <p className="text-sm mt-4 sm:mt-0 reveal delay-200" style={{ fontFamily: 'var(--font-body)', color: 'var(--text-secondary)' }}>
            Professional credentials & specialized training.
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certificates.map((cert, i) => {
            const Icon = cert.icon;
            return (
              <BorderGlow
                key={cert.title + cert.issuer}
                className="reveal-scale"
                edgeSensitivity={30}
                glowColor="12 88 54"
                backgroundColor="#FFFFFF"
                borderRadius={16}
                glowRadius={40}
                glowIntensity={0.8}
                coneSpread={25}
                animated={false}
                colors={['#F04424', '#111110', '#F04424']}
              >
                <div
                  className="p-6 h-full flex flex-col justify-between shadow-xs"
                  style={{ transitionDelay: `${i * 0.1}s` }}
                >
                  <div>
                    {/* Top bar with icon & category badge */}
                    <div className="flex items-center justify-between mb-6">
                      <div
                        className="flex items-center justify-center w-12 h-12 rounded-xl transition-transform duration-300 group-hover:scale-110"
                        style={{ background: 'rgba(240, 68, 36, 0.1)', border: '1px solid rgba(240, 68, 36, 0.25)' }}
                      >
                        <Icon size={22} style={{ color: 'var(--accent)' }} />
                      </div>
                      <span
                        className="text-xs font-semibold px-3 py-1 rounded-full"
                        style={{ fontFamily: 'var(--font-mono-tech, monospace)', color: 'var(--accent)', background: 'rgba(243,240,232,0.9)', border: '1px solid rgba(17,17,16,0.12)', letterSpacing: '0.05em' }}
                      >
                        {cert.category}
                      </span>
                    </div>

                    {/* Title & Issuer */}
                    <h3
                      className="text-xl font-bold text-[#111110] mb-2 transition-colors duration-300"
                      style={{ fontFamily: 'var(--font-alt)' }}
                    >
                      {cert.title}
                    </h3>
                    <p
                      className="text-sm font-medium mb-6"
                      style={{ fontFamily: 'var(--font-body)', color: 'var(--text-secondary)' }}
                    >
                      {cert.issuer}
                    </p>
                  </div>

                  {/* Footer status & button */}
                  <div className="flex items-center justify-between pt-4 border-t border-[#111110]/10 mt-auto">
                    <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-medium" style={{ fontFamily: 'var(--font-alt)' }}>
                      <CheckCircle2 size={14} />
                      <span>{cert.date}</span>
                    </div>

                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#111110] transition-all duration-300 hover:scale-105"
                      style={{
                        fontFamily: 'var(--font-alt)',
                        background: 'rgba(240, 68, 36, 0.1)',
                        border: '1px solid rgba(240, 68, 36, 0.25)',
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.background = 'var(--accent)';
                        (e.currentTarget as HTMLElement).style.color = '#FFFFFF';
                        (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)';
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.background = 'rgba(240, 68, 36, 0.1)';
                        (e.currentTarget as HTMLElement).style.color = '#111110';
                        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(240, 68, 36, 0.25)';
                      }}
                    >
                      View Certificate <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              </BorderGlow>
            );
          })}
        </div>
      </div>
    </section>
  );
}
