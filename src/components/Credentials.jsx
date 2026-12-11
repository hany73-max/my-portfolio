import ScrambleText from "./ScrambleText";
import { TIMELINE, CERTIFICATIONS, IDENTITY } from "../data/portfolio";

function CertCard({ cert, index }) {
  const cls = `glass px-4 py-3 flex items-center justify-between gap-4 ${cert.variant}`;
  const content = (
    <>
      <div>
        <div className="mono text-[0.769rem] tc tracking-[.25em]">
          / CERT_0{index + 1} /
        </div>
        <div className="text-lg font-semibold text-white">{cert.title}</div>
        <div className="mono text-xs text-slate-400">{cert.org}</div>
      </div>
      {cert.link ? (
        <span className="mono text-xs tracking-widest whitespace-nowrap sign">
          <ScrambleText text="VIEW ↗" />
        </span>
      ) : (
        <span
          className={`mono text-xs tracking-widest whitespace-nowrap ${
            cert.status === "VERIFIED" ? "tm" : "tc opacity-85"
          }`}
        >
          {cert.status}
        </span>
      )}
    </>
  );

  return cert.link ? (
    <a
      href={cert.link}
      target="_blank"
      rel="noopener noreferrer"
      className={`${cls} lc`}
    >
      {content}
    </a>
  ) : (
    <div className={cls}>{content}</div>
  );
}

export default function Credentials() {
  const h3 = "mono tc text-xs tracking-[.25em] mb-4";

  return (
    <section
      id="credentials"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-16">
        <p className="mono tc text-xs tracking-[.25em]">[ 03 // RECORD ]</p>
        <div className="sec-head mt-3">
          <span aria-hidden="true" className="sec-num">
            03
          </span>
          <h2
            className="glitch font-bold text-4xl md:text-5xl uppercase"
            data-text="Credentials & Certificates"
          >
            Credentials &amp; Certificates
          </h2>
        </div>

        <div className="mt-8 grid md:grid-cols-2 gap-10 md:gap-14 items-stretch">
          <div className="flex flex-col">
            <h3 className={h3}>/ EXPERIENCE &amp; EDUCATION /</h3>
            <ol
              className="relative ml-1.5 flex-1 flex flex-col justify-between gap-7 border-l"
              style={{ borderColor: "rgba(46,230,168,.38)" }}
            >
              {TIMELINE.map((item, i) => (
                <li key={i} className="relative pl-6">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[6px] top-1.5 w-[11px] h-[11px] rotate-45"
                    style={{
                      background: i === 0 ? "var(--m)" : "var(--c)",
                      boxShadow:
                        i === 0 ? "0 0 10px var(--m)" : "0 0 10px var(--c)",
                    }}
                  />
                  <div className="mono text-xs tm">{item.period}</div>
                  <div className="mt-1 text-xl font-bold text-white">
                    {item.title}
                  </div>
                  <div className="mono text-xs tc mt-0.5">{item.org}</div>
                  <p className="mt-2 text-base leading-snug text-slate-200">
                    {item.desc}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <h3 className={h3}>/ CERTIFICATIONS /</h3>
              <div className="flex flex-col gap-3">
                {CERTIFICATIONS.map((c, i) => (
                  <CertCard key={c.title} cert={c} index={i} />
                ))}
              </div>
            </div>

            <div className="mt-8">
              <h3 className={h3}>/ CURRICULUM VITAE /</h3>
              <div className="glass px-4 py-3 flex items-center justify-between gap-4 flex-wrap c">
                <div>
                  <div className="text-lg font-semibold text-white">
                    {IDENTITY.handle} — CV
                  </div>
                  <div className="mono text-xs text-slate-400">
                    PDF · view in browser or download
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <a
                    href={IDENTITY.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono text-xs tracking-widest whitespace-nowrap sign"
                  >
                    <ScrambleText text="OPEN ↗" />
                  </a>
                  <a
                    href={IDENTITY.cvUrl}
                    download={IDENTITY.cvDownloadName}
                    className="mono text-xs tracking-widest whitespace-nowrap sign"
                  >
                    <ScrambleText text="DOWNLOAD ↓" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
