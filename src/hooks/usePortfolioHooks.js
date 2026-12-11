import { useState, useEffect } from "react";

export function useDesktop() {
  const query = "(min-width:768px)";
  const [desktop, setDesktop] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : true
  );

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setDesktop(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return desktop;
}

export function useClock() {
  const format = () => new Date().toLocaleTimeString("en-GB");
  const [time, setTime] = useState(format);

  useEffect(() => {
    const id = setInterval(() => setTime(format()), 1000);
    return () => clearInterval(id);
  }, []);

  return time;
}
