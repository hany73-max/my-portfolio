import Robot from "./Robot";
import { useScramble } from "./ScrambleText";
import { IDENTITY, NAV_LINKS } from "../data/portfolio";

function HeroNavItem({ id, label, index }) {
  const { ref, trigger } = useScramble(label);
  return (
    <a href={`#${id}`} className="nav" onMouseEnter={trigger}>
      <b>0{index + 1}</b>
      <span ref={ref}>{label}</span>
      <i aria-hidden="true">→</i>
    </a>
  );
}

export default function Hero({ desktop }) {
  const corner = "absolute w-6 h-6 border-[#2EE6A8]/65 pointer-events-none";

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden flex items-center"
    >
      <div
        aria-hidden="true"
        className={`${corner} top-20 left-4 border-t-2 border-l-2`}
      />
      <div
        aria-hidden="true"
        className={`${corner} top-20 right-4 border-t-2 border-r-2`}
      />
      <div
        aria-hidden="true"
        className={`${corner} bottom-6 left-4 border-b-2 border-l-2`}
      />
      <div
        aria-hidden="true"
        className={`${corner} bottom-6 right-4 border-b-2 border-r-2`}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 pt-28 pb-16 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <p className="mono tc text-xs tracking-[.25em]">{IDENTITY.nodeTag}</p>
          <h1
            className="glitch mt-5 font-bold leading-[.94] tracking-tight text-6xl sm:text-7xl lg:text-8xl uppercase"
            data-text={IDENTITY.handle}
          >
            {IDENTITY.handle}
          </h1>
          <div className="cyber-badge mt-5 inline-block mono text-sm tracking-[.2em] uppercase px-4 py-1.5 font-bold">
            {IDENTITY.roleBadge}
          </div>
          <p className="mt-6 max-w-md text-xl leading-snug text-slate-200">
            {IDENTITY.heroLead}
          </p>
          <nav className="mt-9 flex flex-col gap-1" aria-label="Main">
            {NAV_LINKS.map((l, i) => (
              <HeroNavItem key={l.id} id={l.id} label={l.label} index={i} />
            ))}
          </nav>
        </div>
      </div>

      {desktop && (
        <div className="absolute z-10 pointer-events-none right-[6%] bottom-[5vh] h-[68vh] w-[min(30vw,640px)]">
          {/* Soft atmospheric halo so hologram pops cleanly against bright street lights */}
          <div
            aria-hidden="true"
            className="absolute -inset-12 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 56% 52% at 50% 54%, rgba(5,6,10,0.62) 0%, rgba(5,6,10,0.22) 55%, transparent 78%)",
            }}
          />
          <Robot mode="full" />
        </div>
      )}
    </section>
  );
}
