// Light/dark theme. The initial class is applied by an inline script in
// index.html (before first paint); this hook keeps React in sync with it,
// saves the visitor's choice, and follows the OS setting until they pick one.
import { useCallback, useEffect, useState } from "react";

const KEY = "pf_theme";

const current = () => (document.documentElement.classList.contains("light") ? "light" : "dark");

const EVENT = "pf-themechange";

// Every useTheme() instance (desktop and mobile toggles) follows this event.
function apply(theme) {
  document.documentElement.classList.toggle("light", theme === "light");
  window.dispatchEvent(new Event(EVENT));
}

export function useTheme() {
  const [theme, setTheme] = useState(current);

  useEffect(() => {
    const sync = () => setTheme(current());
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const onChange = () => {
      let saved = null;
      try {
        saved = localStorage.getItem(KEY);
      } catch {}
      if (saved) return; // an explicit choice wins over the OS setting
      apply(mq.matches ? "light" : "dark");
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggle = useCallback(() => {
    const next = current() === "light" ? "dark" : "light";
    apply(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {}
  }, []);

  return { theme, toggle };
}
