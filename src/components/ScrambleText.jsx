import { useRef, useCallback } from "react";

const GLYPHS = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿ0123456789//<>#X%";

export function useScramble(text) {
  const ref = useRef(null);
  const timerRef = useRef(0);

  const trigger = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion:reduce)").matches) return;

    clearInterval(timerRef.current);
    const len = text.length;
    let step = 0;
    const totalSteps = 8;

    timerRef.current = window.setInterval(() => {
      step++;
      if (step >= totalSteps) {
        clearInterval(timerRef.current);
        el.textContent = text;
        return;
      }
      const locked = Math.floor((step / totalSteps) * len);
      let out = "";
      for (let i = 0; i < len; i++) {
        const ch = text[i];
        if (ch === " " || ch === "↗" || ch === "↓" || ch === "→" || i < locked) {
          out += ch;
        } else {
          out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }
      el.textContent = out;
    }, 20);
  }, [text]);

  return { ref, trigger };
}

export default function ScrambleText({ text, className = "" }) {
  const { ref, trigger } = useScramble(text);
  return (
    <span ref={ref} onMouseEnter={trigger} className={className}>
      {text}
    </span>
  );
}
