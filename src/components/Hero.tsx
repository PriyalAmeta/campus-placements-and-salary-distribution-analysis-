const HERO_BG_SRC = '/assets/aistudio/845832373793806221_4bec3a04.jpg';

export function Hero() {
  return (
    <section
      id="top"
      className="relative w-full min-h-screen flex items-center justify-center px-6 sm:px-10 py-16 overflow-hidden bg-[#EFECE6]"
    >
      {/* Full-bleed attached background artwork */}
      <img
        src={HERO_BG_SRC}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
      />

      {/* Subtle luminous mist veil over upper-center only so dark bold italic ink retains high contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-white/35 via-white/20 to-transparent pointer-events-none"
      />

      {/* Centrally positioned levitating project heading */}
      <div className="relative z-10 pb-20 sm:pb-24 max-w-5xl mx-auto text-center">
        <h1 className="hero-levitate font-editorial-italic text-[clamp(2.8rem,6.2vw,5.75rem)] leading-[1.03] tracking-[-0.015em] text-[#0B0B0B]">
          Campus Placements and
          <br className="hidden sm:inline" /> Salary Distribution Analysis
        </h1>
      </div>
    </section>
  );
}
