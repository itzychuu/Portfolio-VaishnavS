import { useState, type CSSProperties } from 'react';
import {
  Code,
  Server,
  Palette,
  Database,
  ShieldCheck,
  Wrench,
  Globe,
  Smartphone,
  BrainCircuit,
  Users,
  Layers,
} from 'lucide-react';
import { SkillIcon } from './SkillIcons';

const categories = [
  {
    name: 'UI/UX Design',
    icon: Palette,
    skills: ['Figma', 'Wireframing', 'Prototyping', 'Design Thinking', 'Accessibility'],
  },
  {
    name: 'Programming Languages',
    icon: Globe,
    skills: ['Python', 'JavaScript', 'C', 'Java', 'SQL'],
  },
  {
    name: 'Frontend Development',
    icon: Code,
    skills: ['React.js', 'Vite', 'Next.js', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    name: 'Backend Development',
    icon: Server,
    skills: ['FastAPI', 'Node.js', 'Express.js', 'REST APIs'],
  },
  {
    name: 'Databases',
    icon: Database,
    skills: ['Firebase', 'Firestore', 'MySQL'],
  },
  {
    name: 'AI & Machine Learning',
    icon: BrainCircuit,
    skills: ['OpenAI API', 'Gemini API', 'Ollama', 'LLMs', 'XGBoost'],
  },
  {
    name: 'Cybersecurity',
    icon: ShieldCheck,
    skills: [
      'Kali Linux',
      'Burp Suite',
      'Nmap',
      'Wireshark',
      'Network Security',
      'Ethical Hacking',
    ],
  },
  {
    name: 'Mobile Development',
    icon: Smartphone,
    skills: ['Flutter'],
  },
  {
    name: 'Tools & Platform',
    icon: Wrench,
    skills: ['Git', 'GitHub', 'Postman', 'Vercel', 'Render'],
  },
  {
    name: 'Soft Skills',
    icon: Users,
    skills: ['Problem Solving', 'Leadership', 'Teamwork', 'Communication', 'Adaptability'],
  },
];

interface TapeProps {
  items: { skill: string; category: string }[];
  direction?: 'left' | 'right';
  angle?: number;
  duration?: string;
  highlighted?: boolean;
}

function SkillTape({
  items,
  direction = 'left',
  angle = -2,
  duration = '36s',
  highlighted = false,
}: TapeProps) {
  // Repeat items enough times so short categories still fill wide viewports seamlessly
  const minItems = 10;
  const repeatCount = Math.max(2, Math.ceil(minItems / Math.max(items.length, 1)));
  const halfTrack = Array.from({ length: repeatCount }, () => items).flat();
  const fullTrack = [...halfTrack, ...halfTrack];

  return (
    <div
      className="tape-ribbon relative w-[108%] -left-[4%] py-3.5 sm:py-4 border-y backdrop-blur-md select-none overflow-hidden transition-colors duration-300"
      style={{
        transform: `rotate(${angle}deg)`,
        borderColor: highlighted ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.1)',
        background: highlighted
          ? 'linear-gradient(90deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.09) 50%, rgba(255,255,255,0.06) 100%)'
          : 'linear-gradient(90deg, rgba(255,255,255,0.025) 0%, rgba(255,255,255,0.045) 50%, rgba(255,255,255,0.025) 100%)',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.45)',
      }}
    >
      <div
        className={direction === 'left' ? 'tape-track-left' : 'tape-track-right'}
        style={{ '--tape-duration': duration } as CSSProperties}
      >
        {fullTrack.map(({ skill, category }, idx) => (
          <div
            key={`${category}-${skill}-${idx}`}
            title={category}
            className="inline-flex items-center gap-3 px-6 sm:px-8 shrink-0 group"
          >
            <span className="text-neutral-200 group-hover:text-white group-hover:scale-110 transition-all duration-200">
              <SkillIcon name={skill} size={20} />
            </span>
            <span
              className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-neutral-200 group-hover:text-white transition-colors whitespace-nowrap"
              style={{ fontFamily: 'var(--font-mono-tech)' }}
            >
              {skill}
            </span>
            <span className="text-white/25 text-xs pl-3 sm:pl-4" aria-hidden="true">
              /
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const allItems = categories.flatMap((cat) =>
    cat.skills.map((skill) => ({ skill, category: cat.name }))
  );

  // Split all items across 3 crossing crime-scene-style tapes
  const chunkSize = Math.ceil(allItems.length / 3);
  const tape1 = allItems.slice(0, chunkSize);
  const tape2 = allItems.slice(chunkSize, chunkSize * 2);
  const tape3 = allItems.slice(chunkSize * 2);

  const selectedItems =
    categories
      .find((cat) => cat.name === selectedCategory)
      ?.skills.map((skill) => ({ skill, category: selectedCategory })) ?? [];

  return (
    <section
      id="skills"
      className="relative py-16 sm:py-28 skills-section scroll-mt-20 overflow-hidden"
      style={{ zIndex: 2 }}
    >
      {/* Header & Category Filter */}
      <div className="max-w-[1320px] mx-auto px-5 sm:px-10 lg:px-14 mb-10 sm:mb-16">
        <div className="flex items-center gap-3 mb-4 reveal">
          <span className="w-7 h-px bg-white/40" />
          <span className="section-label">Capabilities</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h2
              className="text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.025em] leading-[1.08] text-white reveal delay-100"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Skills <span className="text-neutral-400 font-light">&amp;</span> Expertise
            </h2>
            <p className="text-sm text-neutral-400 mt-3 max-w-lg reveal delay-200">
              Technologies, tools, and domains I work with to build, design, and secure digital products.
            </p>
          </div>
        </div>

        {/* Category Filter Pills — single-row horizontal scroll on mobile, wrapped on desktop */}
        <div className="flex flex-nowrap overflow-x-auto sm:flex-wrap gap-2 mt-7 pb-2 sm:pb-0 no-scrollbar reveal delay-200">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-medium transition-all duration-200 border ${
              selectedCategory === 'All'
                ? 'bg-white text-[#050505] border-white'
                : 'bg-white/[0.03] text-neutral-400 border-white/[0.08] hover:text-white hover:bg-white/[0.07]'
            }`}
          >
            <Layers size={12} />
            <span>All</span>
          </button>

          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => setSelectedCategory(cat.name)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-medium transition-all duration-200 border ${
                  isSelected
                    ? 'bg-white text-[#050505] border-white'
                    : 'bg-white/[0.03] text-neutral-400 border-white/[0.08] hover:text-white hover:bg-white/[0.07]'
                }`}
              >
                <Icon size={12} />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Flowing Crime-Scene Style Crossing Tapes */}
      <div
        className="relative py-8 sm:py-12 space-y-6 sm:space-y-8"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
        }}
      >
        {selectedCategory === 'All' ? (
          <>
            <SkillTape items={tape1} direction="left" angle={-2.2} duration="38s" highlighted />
            <SkillTape items={tape2} direction="right" angle={1.8} duration="42s" />
            <SkillTape items={tape3} direction="left" angle={-1.4} duration="35s" highlighted />
          </>
        ) : (
          <>
            <SkillTape items={selectedItems} direction="left" angle={-2} duration="26s" highlighted />
            <SkillTape items={selectedItems} direction="right" angle={1.6} duration="30s" />
          </>
        )}
      </div>
    </section>
  );
}
