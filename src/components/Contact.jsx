import { useState } from "react";
import { IDENTITY } from "../data/portfolio";

export default function Contact() {
  const [f, setF] = useState({ n: "", e: "", m: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | ok | err
  const set = (k) => (ev) => setF({ ...f, [k]: ev.target.value });

  const submit = async (ev) => {
    ev.preventDefault();
    if (ev.target.botcheck && ev.target.botcheck.checked) return;
    setStatus("sending");
    try {
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: IDENTITY.web3formsKey,
          subject: `Portfolio inquiry from ${f.n}`,
          from_name: f.n,
          name: f.n,
          email: f.e,
          message: f.m,
        }),
      });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error("send failed");
      setF({ n: "", e: "", m: "" });
      setStatus("ok");
    } catch {
      setStatus("err");
    }
  };

  const ch = [
    ["EMAIL", IDENTITY.email, `mailto:${IDENTITY.email}`],
    ["GITHUB", IDENTITY.githubLabel, IDENTITY.github],
    ["LINKEDIN", IDENTITY.linkedinLabel, IDENTITY.linkedin],
    ["LOCATION", IDENTITY.location, null],
  ];

  const fld = "fld w-full px-3 py-2 text-white mono text-[1.000rem]";
  const lab = "block mono text-[0.846rem] tc tracking-[.25em] mb-2";

  return (
    <section
      id="contact"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-16">
        <div className="grid md:grid-cols-5 gap-x-12 gap-y-6 md:gap-y-0 items-stretch">
          <div className="md:col-span-2 md:row-start-1">
            <p className="mono tc text-xs tracking-[.25em]">[ 05 // COMMS ]</p>
            <div className="sec-head mt-3">
              <span aria-hidden="true" className="sec-num">
                05
              </span>
              <h2
                className="glitch font-bold text-4xl md:text-5xl uppercase"
                data-text="Open channel"
              >
                Open channel
              </h2>
            </div>
            <p className="mt-3 text-base leading-snug text-slate-200">
              Got a model to ship or a problem worth solving? Send a
              transmission and I will get back to you.
            </p>
          </div>

          <div className="md:col-span-2 md:row-start-2 md:mt-6 flex flex-col gap-2">
            {ch.map(([k, v, h], i) => {
              const inner = (
                <>
                  <span className="mono text-[0.846rem] tc tracking-[.25em] block">
                    / {k} /
                  </span>
                  <span className="text-white text-base font-semibold">
                    {v}
                  </span>
                </>
              );
              const variant = ["c", "e", "b", "d"][i];
              return h ? (
                <a
                  key={k}
                  href={h}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`glass block px-4 py-2 ${variant}`}
                >
                  {inner}
                </a>
              ) : (
                <div key={k} className={`glass px-4 py-2 ${variant}`}>
                  {inner}
                </div>
              );
            })}
          </div>

          <form
            onSubmit={submit}
            className="glass p-5 md:p-6 md:col-span-3 md:row-start-2 md:mt-6 flex flex-col"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="n" className={lab}>
                  NAME
                </label>
                <input
                  id="n"
                  required
                  value={f.n}
                  onChange={set("n")}
                  className={fld}
                  autoComplete="name"
                />
              </div>
              <div>
                <label htmlFor="e" className={lab}>
                  EMAIL
                </label>
                <input
                  id="e"
                  type="email"
                  required
                  value={f.e}
                  onChange={set("e")}
                  className={fld}
                  autoComplete="email"
                />
              </div>
            </div>
            <div className="mt-4 flex-1 flex flex-col">
              <label htmlFor="m" className={lab}>
                MESSAGE
              </label>
              <textarea
                id="m"
                required
                rows="4"
                value={f.m}
                onChange={set("m")}
                className={`${fld} resize-none flex-1`}
              />
            </div>
            <div className="mt-5 flex items-center gap-4 flex-wrap">
              <input
                type="checkbox"
                name="botcheck"
                tabIndex="-1"
                autoComplete="off"
                style={{ display: "none" }}
              />
              <button
                type="submit"
                className="btn"
                disabled={status === "sending"}
                style={
                  status === "sending"
                    ? { opacity: 0.6, cursor: "wait" }
                    : undefined
                }
              >
                {status === "sending" ? "Transmitting…" : "Transmit →"}
              </button>
              {status === "ok" && (
                <span className="mono text-xs tc" role="status">
                  TRANSMISSION RECEIVED // I WILL REPLY SOON
                </span>
              )}
              {status === "err" && (
                <span className="mono text-xs tr" role="alert">
                  TRANSMISSION FAILED // EMAIL ME DIRECTLY: {IDENTITY.email}
                </span>
              )}
            </div>
          </form>
        </div>

        <p className="mt-10 mono text-[0.846rem] tracking-[.25em] opacity-60">
          © 2026 HANY EL34RY // ALL SYSTEMS NOMINAL // 3D MODEL: MESHY AI
        </p>
      </div>
    </section>
  );
}
