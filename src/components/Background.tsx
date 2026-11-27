export default function Background() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden bg-[#050505]"
      aria-hidden="true"
      style={{ zIndex: 0 }}
    >
      {/* Subtle monochrome ambient radial depth */}
      <div
        className="absolute -top-48 -left-48 w-[700px] h-[700px] rounded-full opacity-40"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.045) 0%, transparent 65%)',
        }}
      />
      <div
        className="absolute top-1/3 -right-40 w-[620px] h-[620px] rounded-full opacity-35"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.035) 0%, transparent 65%)',
        }}
      />
      <div
        className="absolute -bottom-48 left-1/4 w-[680px] h-[680px] rounded-full opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 65%)',
        }}
      />

      {/* Abstract monochromatic curved light arcs */}
      <svg
        className="absolute inset-0 w-full h-full opacity-35"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="bgCurve1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="bgCurve2" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="45%" stopColor="#ffffff" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M -120 220 C 320 40, 760 -40, 1560 160"
          stroke="url(#bgCurve1)"
          strokeWidth="1"
        />
        <path
          d="M -80 760 C 420 880, 980 860, 1540 650"
          stroke="url(#bgCurve2)"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
