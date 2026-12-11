import { memo, useEffect, useRef } from "react";

function World() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const RW = 1774;
    const RH = 3551;

    // Fixed 100vh probe prevents mobile address-bar resize jumps
    const probe = document.createElement("div");
    probe.style.cssText =
      "position:fixed;top:0;left:0;width:0;height:100vh;visibility:hidden;pointer-events:none";
    document.body.appendChild(probe);

    let W = 0,
      H = 0,
      w = 0,
      h = 0,
      raf = 0;

    const move = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - H;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      const x = Math.round(-(w - W) * 0.2 * 10) / 10;
      const y = Math.round(-(h - H) * p * 10) / 10;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const size = () => {
      const nW = window.innerWidth;
      const nH = probe.offsetHeight || window.innerHeight;
      if (nW !== W || nH !== H) {
        W = nW;
        H = nH;
        const s = Math.max(W / RW, (H * 2) / RH);
        w = Math.ceil(RW * s);
        h = Math.ceil(RH * s);
        el.style.width = `${w}px`;
        el.style.height = `${h}px`;
      }
      move();
    };

    const req = () => {
      if (!raf) raf = requestAnimationFrame(move);
    };

    size();
    window.addEventListener("scroll", req, { passive: true });
    window.addEventListener("resize", size);
    const ro = new ResizeObserver(req);
    ro.observe(document.body);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", req);
      window.removeEventListener("resize", size);
      ro.disconnect();
      probe.remove();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 w-full z-0 overflow-hidden pointer-events-none"
      style={{ height: "100vh" }}
    >
      <div ref={ref} className="world-img absolute top-0 left-0" />
      {/* Single continuous left-to-right readability vignette — zero horizontal seams between sections */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent" />
    </div>
  );
}

export default memo(World);
