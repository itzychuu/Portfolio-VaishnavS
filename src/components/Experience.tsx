import { Briefcase, GraduationCap, Award, Trophy } from 'lucide-react';

const experiences = [
  {
    role: 'Secretary',
    company: 'IEEE IAS SBCE',
    period: '2026 — Present',
    desc: 'Managing the society of IEEE IAS SBCE. Leading various events, workshops, and technical sessions for the students.',
  },
  {
    role: 'Creative Team Lead',
    company: 'MuLearn SBC',
    period: '2025 — Present',
    desc: 'Led 20+ ideations. Actively leads and participates in event ideation, planning and execution',
  },
  {
    role: 'Volunteer',
    company: 'TinkerHub SBCE',
    period: '2025 — Present',
    desc: 'Volunteer at Tinkerhub Idea Team SBCE. Actively participated and volunteered in events',
  },
  {
    role: 'Social Media and Marketing Volunteer',
    company: 'KTUSpot.in',
    period: '2026 — 2026',
    desc: 'Managed Social media and marketing at KTUSPOT',
  },
];

const education = [
  {
    degree: 'B.Tech in Computer Science',
    institution: 'Sree Buddha College of Engineering, Pattoor',
    period: '2023 - 2027',
    achievements: ['Currently Studying Final Year in CSE'],
  },
  {
    degree: 'Higher Secondary Education',
    institution: 'NSS Higher Secondary, Pandalam',
    period: '2021 - 2022',
    achievements: ['89% scored'],
  },
];

const achievements = [
  {
    title: 'BrainHack 2026: 3rd place Winners',
    event: 'State Level Hackathon - College of Engineering, Adoor',
    year: '2026',
    detail: '12 hour state level hackathon. Built Talent Pilot - An AI Resume Evaluator and Interview Question Generator',
  },
  {
    title: 'Astra 2026: 2nd Place Winners',
    event: 'State Level Hackathon - Carmel Polytechnic College, Punnapra',
    year: '2026',
    detail: '24 hour hackathon. Built ARCANA - AI Powered Phishing and Fraud Detection System',
  },
  {
    title: 'Prism 2026 - 2nd Place Winners',
    event: 'State Level Hackathon - College of Engineering, Aranmula',
    year: '2026',
    detail: '24 hour hackathon. Built AEGIS - AI Powered Phishing and Fraud Detection System. Improved version of ARCANA Engine',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-16 sm:py-28 scroll-mt-20" style={{ zIndex: 2 }}>
      <div className="max-w-[1320px] mx-auto px-5 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Heading, Intro & Education */}
          <div className="lg:col-span-5 reveal-left">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-7 h-px bg-white/40" />
              <span className="section-label">Career Path</span>
            </div>

            <h2
              className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] leading-[1.08] mb-5 text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Experience <span className="text-neutral-400 font-light">&amp;</span> Achievements
            </h2>

            {/* Compact Achievements & Hackathon Wins */}
            <div className="space-y-3">
              <h3
                className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-neutral-400 mb-3"
                style={{ fontFamily: 'var(--font-mono-tech)' }}
              >
                <Trophy size={14} className="text-neutral-300" />
                <span>Achievements</span>
              </h3>

              {achievements.map((item) => (
                <div key={item.title} className="glass glass-hover rounded-2xl p-4">
                  <div className="flex items-start justify-between gap-3 mb-1">
                    <h4
                      className="text-xs sm:text-sm font-semibold text-white"
                      style={{ fontFamily: 'var(--font-alt)' }}
                    >
                      {item.title}
                    </h4>
                    <span
                      className="text-[10px] uppercase tracking-[0.12em] text-neutral-400 shrink-0 mt-0.5"
                      style={{ fontFamily: 'var(--font-mono-tech)' }}
                    >
                      {item.year}
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-300 mb-1.5">{item.event}</p>
                  <p className="text-xs text-neutral-400 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Vertical Work Experience Timeline */}
          <div className="lg:col-span-7 reveal-right">
            <div className="relative pl-7">
              {/* Thin connecting line */}
              <div
                className="absolute left-[7px] top-4 bottom-4 w-px"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(255,255,255,0.35), rgba(255,255,255,0.15), transparent)',
                }}
              />

              <div className="space-y-4">
                {experiences.map((exp) => (
                  <div key={exp.role + exp.company} className="relative">
                    {/* Timeline dot */}
                    <div className="absolute -left-[25px] top-6 w-2.5 h-2.5 rounded-full bg-white border-2 border-[#050505] shadow-[0_0_10px_rgba(255,255,255,0.45)]" />

                    <div className="glass glass-hover rounded-2xl p-4 sm:p-5">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4">
                        <div className="flex items-start gap-3.5 min-w-0">
                          <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.1] flex items-center justify-center text-neutral-200 shrink-0 mt-0.5">
                            <Briefcase size={16} />
                          </div>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                              <h4
                                className="text-sm sm:text-base font-semibold text-white"
                                style={{ fontFamily: 'var(--font-alt)' }}
                              >
                                {exp.role}
                              </h4>
                              <span
                                className="sm:hidden text-[10px] uppercase tracking-[0.1em] text-neutral-400"
                                style={{ fontFamily: 'var(--font-mono-tech)' }}
                              >
                                {exp.period}
                              </span>
                            </div>
                            <p className="text-xs text-neutral-400 mb-2">{exp.company}</p>
                            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                              {exp.desc}
                            </p>
                          </div>
                        </div>

                        <span
                          className="hidden sm:inline-block text-[11px] uppercase tracking-[0.1em] text-neutral-400 shrink-0 mt-1"
                          style={{ fontFamily: 'var(--font-mono-tech)' }}
                        >
                          {exp.period}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
