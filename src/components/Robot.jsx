import { useEffect, useRef, useState } from "react";

export default function Robot({ mode = "full" }) {
  const ref = useRef(null);
  const [phase, setPhase] = useState("loading"); // loading | ready | fallback

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let dead = false;
    let cleanup = null;

    setPhase("loading");

    (async () => {
      try {
        const { mountHologram } = await import("../utils/hologramEngine");
        if (dead) return;
        cleanup = await mountHologram({
          el,
          full: mode === "full",
          isDead: () => dead,
          onReady: () => {
            if (!dead) setPhase("ready");
          },
        });
      } catch (err) {
        console.warn("Hologram fallback:", err);
        if (!dead) setPhase("fallback");
      }
    })();

    return () => {
      dead = true;
      if (cleanup) cleanup();
    };
  }, [mode]);

  return (
    <div className="relative w-full h-full">
      <div
        ref={ref}
        className={`w-full h-full transition-opacity duration-700 ${
          phase === "ready" ? "opacity-100" : "opacity-0"
        }`}
        role="img"
        aria-label="Interactive 3D hologram of a robot whose head follows your cursor"
      />
      {phase === "loading" && (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <span className="mono text-xs tc tracking-[.25em] bl">
            OPTICS // ONLINE
          </span>
        </div>
      )}
    </div>
  );
}
