import ScrambleText from "./ScrambleText";
import { PROJECTS } from "../data/portfolio";

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <p className="mono tc text-xs tracking-[.25em]">[ 04 // WORK ]</p>
        <div className="sec-head mt-3">
          <span aria-hidden="true" className="sec-num">
            04
          </span>
          <h2
            className="glitch font-bold text-5xl md:text-6xl uppercase"
            data-text="Projects"
          >
            Projects
          </h2>
        </div>
        <p className="mt-3 max-w-xl text-xl leading-snug text-slate-200">
          Selected systems taken from first-principles math and raw data to
          production.
        </p>

        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PROJECTS.map((p, i) => (
            <article
              key={p.title}
              className={`glass p-5 flex flex-col justify-between ${p.variant}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mono text-[0.769rem] tracking-[.25em]">
                  <span className="tc">/ PRJ_0{i + 1} /</span>
                  {p.liveUrl && (
                    <span className="inline-flex items-center gap-1.5 text-white">
                      <i className="live-dot" aria-hidden="true" />
                      LIVE
                    </span>
                  )}
                </div>

                <h3 className="mt-2.5 text-2xl font-bold text-white uppercase tracking-wide">
                  {p.title}
                </h3>
                <div className="mono text-xs tc mt-1">{p.stack}</div>

                <p className="mt-2.5 text-base leading-snug text-slate-200">
                  {p.desc}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between gap-3 mono text-xs tracking-widest">
                <span className="tm font-bold">{p.badge}</span>

                <div className="flex items-center gap-4 whitespace-nowrap">
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tc hover:text-[#FCEE0A] transition-colors"
                    >
                      <ScrambleText text="LIVE ↗" />
                    </a>
                  )}
                  <a
                    href={p.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sign"
                  >
                    <ScrambleText text="CODE ↗" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
