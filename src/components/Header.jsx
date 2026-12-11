import { useEffect, useState } from "react";
import { useScramble } from "./ScrambleText";
import { NAV_LINKS } from "../data/portfolio";
import { useClock } from "../hooks/usePortfolioHooks";

function TopNavLink({ id, label, active }) {
  const { ref, trigger } = useScramble(label);
  return (
    <a
      href={`#${id}`}
      onMouseEnter={trigger}
      className={`uppercase transition-colors ${
        active ? "tm" : "text-[#98A0B0] hover:text-white"
      }`}
    >
      <span ref={ref}>{label}</span>
    </a>
  );
}

export default function Header() {
  const time = useClock();
  const [active, setActive] = useState("");

  useEffect(() => {
    const ids = ["hero", ...NAV_LINKS.map((l) => l.id)];
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const mid = window.scrollY + window.innerHeight * 0.4;
        let cur = "hero";
        for (const id of ids) {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= mid) cur = id;
        }
        setActive(cur === "hero" ? "" : cur);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-gradient-to-b from-black/88 via-black/42 to-transparent py-4 px-4 md:px-10">
      <div className="mx-auto max-w-7xl flex items-center justify-between gap-4 mono text-[0.846rem] sm:text-xs tracking-widest">
        <a
          href="#hero"
          className="text-white font-bold glitch"
          data-text="HE // OS"
        >
          HE // OS
        </a>

        <nav
          aria-label="Quick section jump"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((l) => (
            <TopNavLink
              key={l.id}
              id={l.id}
              label={l.label}
              active={active === l.id}
            />
          ))}
        </nav>

        <div className="flex items-center gap-6">
          <span className="hidden sm:inline">
            SYS TIME:{" "}
            <b className="text-white font-normal tabular-nums">{time}</b>
          </span>
          <span className="flex items-center gap-2">
            STATUS: <b className="tc font-normal">ONLINE</b>
            <i
              className="w-2 h-2 rounded-full"
              style={{
                background: "var(--c)",
                boxShadow: "0 0 10px var(--c), 0 0 20px var(--c)",
              }}
            />
          </span>
        </div>
      </div>
    </header>
  );
}
