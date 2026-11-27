import { Briefcase, GraduationCap, Award } from 'lucide-react';

const experiences = [
  {
    role: 'Secretary',
    company: 'IEEE IAS SBCE',
    period: '2026 — Present',
    desc: 'Leading end-to-end development of premium web applications for global clients. Specializing in React, Node.js, and cinematic UI design.',
  },
  {
    role: 'Creative Team Lead',
    company: 'MuLearn SBC',
    period: '2025 — Present',
    desc: 'Built and maintained SaaS platforms serving 10k+ users. Implemented CI/CD pipelines and improved performance by 40%.',
  },
  {
    role: 'Volunteer',
    company: 'TinkerHub SBCE',
    period: '2025 — Present',
    desc: 'Developed responsive user interfaces with React and TypeScript. Collaborated with design teams to ship pixel-perfect products.',
  },
  {
    role: 'Social Media and Marketing Volunteer',
    company: 'KTUSpot.in',
    period: '2026 — Present',
    desc: 'Developed responsive user interfaces with React and TypeScript. Collaborated with design teams to ship pixel-perfect products.',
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

export default function Experience() {
  return (
    <section id="experience" className="relative py-16 sm:py-28 scroll-mt-20" style={{ zIndex: 2 }}>
      <div className="max-w-[1320px] mx-auto px-5 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Heading & Intro */}
          <div className="lg:col-span-5 reveal-left">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-7 h-px bg-white/40" />
              <span className="section-label">Career Path</span>
            </div>

            <h2
              className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] leading-[1.08] mb-5 text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Experience <span className="text-neutral-400 font-light">&amp;</span> Education
            </h2>

            <p className="text-sm text-neutral-400 leading-relaxed max-w-md mb-8">
              Internships, leadership roles, community contributions, and academic milestones that have shaped my skills and perspective.
            </p>

            {/* Education Summary Cards */}
            <div className="space-y-3.5">
              <h3
                className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-neutral-400 mb-3"
                style={{ fontFamily: 'var(--font-mono-tech)' }}
              >
                <GraduationCap size={14} className="text-neutral-300" />
                <span>Education</span>
              </h3>

              {education.map((edu) => (
                <div key={edu.degree} className="glass glass-hover rounded-2xl p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-3 mb-1">
                    <h4
                      className="text-sm sm:text-base font-semibold text-white"
                      style={{ fontFamily: 'var(--font-alt)' }}
                    >
                      {edu.degree}
                    </h4>
                    <span
                      className="text-[10px] uppercase tracking-[0.12em] text-neutral-400 shrink-0 mt-0.5"
                      style={{ fontFamily: 'var(--font-mono-tech)' }}
                    >
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-400 mb-2.5">{edu.institution}</p>
                  {edu.achievements.map((a) => (
                    <div key={a} className="flex items-center gap-1.5 text-xs text-neutral-300">
                      <Award size={12} className="text-neutral-400 shrink-0" />
                      <span>{a}</span>
                    </div>
                  ))}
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
