import Robot from "./Robot";
import { SYSTEM_SPECS, SKILL_BARS } from "../data/portfolio";

function Bar({ label, segments, tag }) {
  return (
    <div className="mb-3.5">
      <div className="flex justify-between mono text-xs">
        <span className="tc">{label}</span>
        <span className="tm">{tag}</span>
      </div>
      <div className="barw flex gap-[3px] mt-1">
        {Array.from({ length: 20 }, (_, i) => {
          const lit = i < segments;
          const peak = i === segments - 1;
          return (
            <i
              key={i}
              className="h-2 flex-1"
              style={{
                "--i": i,
                background: peak
                  ? "var(--m)"
                  : lit
                  ? "var(--c)"
                  : "rgba(255,255,255,.08)",
                boxShadow: peak
                  ? "0 0 8px var(--m)"
                  : lit
                  ? "0 0 6px rgba(46,230,168,.55)"
                  : "none",
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

export default function About({ desktop }) {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
        {!desktop && (
          <div className="relative h-[340px] -mx-6 mb-6">
            <Robot mode="bust" />
            <div className="absolute top-0 left-6 mono text-[0.846rem] tc tracking-widest">
              UNIT-07 // OPTICS LIVE
            </div>
          </div>
        )}
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
          <div>
            <p className="mono tc text-xs tracking-[.25em]">
              [ 02 // PROFILE ]
            </p>
            <div className="sec-head mt-3 mb-6">
              <span aria-hidden="true" className="sec-num">
                02
              </span>
              <h2
                className="glitch font-bold text-5xl md:text-6xl uppercase"
                data-text="System specs"
              >
                System specs
              </h2>
            </div>
            <p className="text-xl leading-snug max-w-lg text-slate-200">
              I design, validate, and deploy ML pipelines and async Python
              backends—from first-principles mathematics and leakage-free
              evaluation to live FastAPI and PostgreSQL services.
            </p>
            <div className="mt-8 max-w-lg">
              {SKILL_BARS.map((b) => (
                <Bar key={b.label} {...b} />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 md:pt-24">
            {SYSTEM_SPECS.map(([k, v], i) => (
              <div
                key={k}
                className={`glass p-5 ${["", "b", "c", "d"][i]}`}
              >
                <div className="mono text-[0.846rem] tc tracking-[.25em]">
                  / {k} /
                </div>
                <div className="mt-2 text-white text-xl font-semibold leading-tight">
                  {v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
