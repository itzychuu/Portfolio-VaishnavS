import {
  LayoutGrid,
  Compass,
  Sparkles,
  Accessibility,
  Network,
  Cpu,
  Shield,
  Terminal,
  Lightbulb,
  Crown,
  Users,
  MessageSquare,
  RefreshCw,
  Database,
} from 'lucide-react';

interface SkillIconProps {
  name: string;
  size?: number;
  className?: string;
}

export function SkillIcon({ name, size = 24, className = '' }: SkillIconProps) {
  const s = size;

  switch (name) {
    case 'Figma':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M8.5 2h3.5v6.5H8.5a3.25 3.25 0 1 1 0-6.5Z" stroke="currentColor" strokeWidth="1.7" />
          <path d="M12 2h3.5a3.25 3.25 0 1 1 0 6.5H12V2Z" stroke="currentColor" strokeWidth="1.7" />
          <path d="M12 8.5h3.5a3.25 3.25 0 1 1 0 6.5H12V8.5Z" stroke="currentColor" strokeWidth="1.7" />
          <path d="M8.5 8.5H12V15H8.5a3.25 3.25 0 1 1 0-6.5Z" stroke="currentColor" strokeWidth="1.7" />
          <path d="M8.5 15H12v3.25a3.25 3.25 0 1 1-3.5-3.25Z" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );

    case 'React.js':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'Next.js':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M9 16V8l7.8 10.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15 8v5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'Vite':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M21 4.5 12 20.5 3 4.5l9 2.5 9-2.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M13.5 3.5 10 11.5h3l-1.5 5 4.5-6.5h-2.8l1.8-6.5Z" fill="currentColor" />
        </svg>
      );

    case 'Tailwind CSS':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.48 6 12 6Zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.48 12 7 12Z" />
        </svg>
      );

    case 'Framer Motion':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M4 3h16v6h-8L4 3Zm0 6h8l8 6H4V9Zm0 6h8v6l-8-6Z" />
        </svg>
      );

    case 'Python':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3c-3.5 0-3.3 1.5-3.3 1.5V6.5h3.4v.8H6.8S4 7 4 11s2.5 3.8 2.5 3.8h1.5v-1.9s-.1-2.5 2.5-2.5h3.8s2.2.1 2.2-2.2V5.2S16.8 3 12 3Zm-1.7 1.3a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M12 21c3.5 0 3.3-1.5 3.3-1.5v-2h-3.4v-.8h5.3s2.8.3 2.8-3.7-2.5-3.8-2.5-3.8H16v1.9s.1 2.5-2.5 2.5H9.7s-2.2-.1-2.2 2.2v3s-.3 2.2 4.5 2.2Zm1.7-1.3a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );

    case 'JavaScript':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M10.5 11v5a1.8 1.8 0 0 1-3.2 1.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M17 12.2c-.3-.7-1-1.2-1.9-1.2-1.1 0-1.9.7-1.9 1.6 0 2 3.9 1.3 3.9 3.6 0 1-.9 1.8-2.1 1.8-1.1 0-1.9-.5-2.3-1.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'C':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.5 20.2 7.25v9.5L12 21.5l-8.2-4.75v-9.5L12 2.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M15.2 9.4A4.2 4.2 0 1 0 15.2 14.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'Java':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M6 12h10v3.5a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4V12Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M16 13h1.5a2 2 0 0 1 0 4H16" stroke="currentColor" strokeWidth="1.6" />
          <path d="M9 8.5c0-1.5 1.8-1.8 1.8-3.5M13 8.5c0-1.5 1.8-1.8 1.8-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M5 21h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'SQL':
      return <Database size={s} strokeWidth={1.6} className={className} />;

    case 'FastAPI':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M13 6.5 8 13h4l-1 4.5 5-6.5h-4l1-4.5Z" fill="currentColor" />
        </svg>
      );

    case 'Node.js':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.5 20.2 7.25v9.5L12 21.5l-8.2-4.75v-9.5L12 2.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M9 14.5V9.5l6 5V9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'Express.js':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 12h7c0-2.5-1.5-4-3.5-4S4 9.5 4 12s1.5 4 3.5 4c1.3 0 2.4-.6 3-1.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m14 9 6 7m0-7-6 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'Firebase':
    case 'Firestore':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="m5 17.5 2.3-13a.6.6 0 0 1 1.1-.2l2.6 4.7 2.2-3.2a.6.6 0 0 1 1 .1l1.2 2.2 2.4-2.1a.6.6 0 0 1 1 .4L19 17.5 12 21l-7-3.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          {name === 'Firestore' && <path d="M8 14.5h8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />}
        </svg>
      );

    case 'MySQL':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" stroke="currentColor" strokeWidth="1.6" />
          <path d="M5 6.5v11c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-11" stroke="currentColor" strokeWidth="1.6" />
          <path d="M5 12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );

    case 'OpenAI API':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3.2a4.2 4.2 0 0 1 3.7 2.2 4.2 4.2 0 0 1 4.1 5.4 4.2 4.2 0 0 1-1.6 5.8 4.2 4.2 0 0 1-6.2 4.2 4.2 4.2 0 0 1-5.8-1.6 4.2 4.2 0 0 1-2-6.2 4.2 4.2 0 0 1 2.2-5.9A4.2 4.2 0 0 1 12 3.2Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <polygon points="12,8.5 15,10.2 15,13.8 12,15.5 9,13.8 9,10.2" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );

    case 'Gemini API':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10Z" />
        </svg>
      );

    case 'Ollama':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M7 9V5.5C7 4 8.5 3.5 9.5 5l1 2h3l1-2c1-1.5 2.5-1 2.5.5V9c1.2 1.2 2 2.8 2 4.8 0 3.7-3.1 6.7-7 6.7S5 17.5 5 13.8C5 11.8 5.8 10.2 7 9Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="9.5" cy="13" r="1" fill="currentColor" />
          <circle cx="14.5" cy="13" r="1" fill="currentColor" />
        </svg>
      );

    case 'XGBoost':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="5" r="2" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="6.5" cy="13" r="2" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="17.5" cy="13" r="2" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="4.5" cy="19.5" r="1.5" fill="currentColor" />
          <circle cx="9" cy="19.5" r="1.5" fill="currentColor" />
          <circle cx="15" cy="19.5" r="1.5" fill="currentColor" />
          <circle cx="19.5" cy="19.5" r="1.5" fill="currentColor" />
          <path d="M10.8 6.6 7.5 11.2m5.7-4.6 3.3 4.6M6 15l-1 3m2-3 1.5 3m8.5-3-1.5 3m2.5-3 1 3" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );

    case 'Kali Linux':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M5 18c2.5-4.5 6-6.5 11.5-6.5 1.5 0 2.5.4 3.5 1-2-2.8-5.5-4.5-9.5-4.5-2.5 0-4.8.7-6.5 2 2-3.2 5.8-5 10-5 2 0 3.8.4 5.2 1.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="m14 14 4 3.5-3.5 1.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'Burp Suite':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12.5 7 9 12h4l-1.5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'Nmap':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M2.5 12s3.8-6 9.5-6 9.5 6 9.5 6-3.8 6-9.5 6-9.5-6-9.5-6Z" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="2.8" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );

    case 'Wireshark':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M3 18h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M6 18C6.5 10.5 10.5 6 15.5 5c-1.8 4-1 8.5 1.5 13" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );

    case 'Flutter':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M14 3 5 12l2.8 2.8L19.5 3H14Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="m14 12-4.8 4.8L14 21.5h5.5l-4.8-4.7 4.8-4.8H14Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );

    case 'Git':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="m12 2.5 9.5 9.5L12 21.5 2.5 12 12 2.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="12" cy="9" r="1.4" fill="currentColor" />
          <circle cx="12" cy="15.5" r="1.4" fill="currentColor" />
          <circle cx="15.5" cy="12" r="1.4" fill="currentColor" />
          <path d="M12 10.4v3.7M10 7l4.6 4.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'GitHub':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.89-.01-1.74-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
        </svg>
      );

    case 'Postman':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="m8.5 15.5 7.5-7.5M12.5 8H16v3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'Vercel':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 4 21 19.5H3L12 4Z" />
        </svg>
      );

    case 'Render':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="4" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8.5 16V8h4.2a2.6 2.6 0 0 1 0 5.2H8.5m4.2 0L16 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'Wireframing':
      return <LayoutGrid size={s} strokeWidth={1.6} className={className} />;
    case 'Prototyping':
      return <Compass size={s} strokeWidth={1.6} className={className} />;
    case 'Design Thinking':
      return <Sparkles size={s} strokeWidth={1.6} className={className} />;
    case 'Accessibility':
      return <Accessibility size={s} strokeWidth={1.6} className={className} />;
    case 'REST APIs':
      return <Network size={s} strokeWidth={1.6} className={className} />;
    case 'LLMs':
      return <Cpu size={s} strokeWidth={1.6} className={className} />;
    case 'Network Security':
      return <Shield size={s} strokeWidth={1.6} className={className} />;
    case 'Ethical Hacking':
      return <Terminal size={s} strokeWidth={1.6} className={className} />;
    case 'Problem Solving':
      return <Lightbulb size={s} strokeWidth={1.6} className={className} />;
    case 'Leadership':
      return <Crown size={s} strokeWidth={1.6} className={className} />;
    case 'Teamwork':
      return <Users size={s} strokeWidth={1.6} className={className} />;
    case 'Communication':
      return <MessageSquare size={s} strokeWidth={1.6} className={className} />;
    case 'Adaptability':
      return <RefreshCw size={s} strokeWidth={1.6} className={className} />;

    default:
      return <Cpu size={s} strokeWidth={1.6} className={className} />;
  }
}

