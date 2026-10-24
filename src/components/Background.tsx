export default function Background() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden bg-[#F3F0E8]"
      aria-hidden="true"
      style={{ zIndex: 0 }}
    >
      {/* Subtle Grid */}
      <div className="absolute inset-0 bg-grid opacity-100" />

      {/* ── TOP THIRD: Subtle warm amber/orange aura ── */}
      <div
        className="blob absolute"
        style={{
          width: '650px',
          height: '650px',
          background: 'radial-gradient(circle, rgba(240,68,36,0.06) 0%, transparent 70%)',
          top: '-180px',
          left: '-160px',
          animationDelay: '0s',
          animationDuration: '24s',
        }}
      />
      <div
        className="blob absolute hidden sm:block"
        style={{
          width: '550px',
          height: '550px',
          background: 'radial-gradient(circle, rgba(17,17,16,0.03) 0%, transparent 70%)',
          top: '-100px',
          right: '-120px',
          animationDelay: '5s',
          animationDuration: '28s',
        }}
      />

      {/* ── MID THIRD ── */}
      <div
        className="blob absolute hidden md:block"
        style={{
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(240,68,36,0.04) 0%, transparent 70%)',
          top: '38%',
          left: '-120px',
          animationDelay: '3s',
          animationDuration: '30s',
        }}
      />
      <div
        className="blob absolute hidden md:block"
        style={{
          width: '450px',
          height: '450px',
          background: 'radial-gradient(circle, rgba(17,17,16,0.025) 0%, transparent 70%)',
          top: '45%',
          right: '-100px',
          animationDelay: '8s',
          animationDuration: '26s',
        }}
      />

      {/* ── BOTTOM THIRD ── */}
      <div
        className="blob absolute hidden lg:block"
        style={{
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(240,68,36,0.04) 0%, transparent 70%)',
          bottom: '-100px',
          left: '-120px',
          animationDelay: '6s',
          animationDuration: '27s',
        }}
      />

      {/* Subtle light beams (desktop only) */}
      <div
        className="light-beam hidden lg:block"
        style={{ left: '25%', animationDelay: '0s', animationDuration: '16s' }}
      />
      <div
        className="light-beam hidden lg:block"
        style={{ left: '65%', animationDelay: '6s', animationDuration: '18s' }}
      />
    </div>
  );
}
