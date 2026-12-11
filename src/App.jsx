import { useEffect } from "react";
import World from "./components/World";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Credentials from "./components/Credentials";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { useDesktop } from "./hooks/usePortfolioHooks";

export default function App() {
  const desktop = useDesktop();

  useEffect(() => {
    const bars = [...document.querySelectorAll(".barw")];
    if (
      window.matchMedia("(prefers-reduced-motion:reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      bars.forEach((b) => b.classList.add("on"));
      return;
    }

    const els = [...document.querySelectorAll(".glass")];
    const vh = window.innerHeight;

    // Only hide cards currently below the viewport; clean up on unmount/HMR so cards never stay invisible
    els.forEach((e) => {
      if (e.getBoundingClientRect().top > vh * 0.92) {
        e.classList.add("rv");
      } else {
        e.classList.remove("rv");
      }
    });

    let n = 0;
    const timers = [];
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const e = en.target;
          io.unobserve(e);
          if (e.classList.contains("barw")) {
            e.classList.add("on");
            return;
          }
          if (e.classList.contains("rv")) {
            e.style.transitionDelay = `${(n++ % 4) * 90}ms`;
            e.classList.remove("rv");
            timers.push(
              setTimeout(() => {
                e.style.transitionDelay = "";
              }, 1100)
            );
          }
        }),
      { threshold: 0.08 }
    );

    [...els, ...bars].forEach((e) => io.observe(e));

    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
      els.forEach((e) => {
        e.classList.remove("rv");
        e.style.transitionDelay = "";
      });
    };
  }, []);

  return (
    <div className="relative z-10">
      <World />
      <Header />
      <main>
        <Hero desktop={desktop} />
        <About desktop={desktop} />
        <Credentials />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}
