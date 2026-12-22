import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiMoon, FiSun } from "react-icons/fi";
import { personal_details } from "../config/data.js";
import { useTheme } from "../utils/theme.js";

const LINKS = [
  { id: "coding", label: "Coding Profile" },
  { id: "resume", label: "Resume" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const light = theme === "light";
  return (
    <button
      onClick={toggle}
      aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
      title={light ? "Dark mode" : "Light mode"}
      className="relative grid h-8 w-8 place-items-center overflow-hidden rounded-full text-muted transition-colors hover:bg-panel hover:text-ink"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -10, opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          {light ? <FiMoon size={15} /> : <FiSun size={15} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

// Which section is currently under the navbar (for the active indicator).
function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      let current = "";
      for (const { id } of LINKS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return active;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-40 px-4 pt-3 sm:pt-4"
    >
      <div
        className={`mx-auto flex max-w-5xl items-center justify-between rounded-full py-2 pl-5 pr-2 transition-all duration-500 ease-out ${
          scrolled ? "glass" : "glass !shadow-none"
        }`}
      >
        <button onClick={() => scrollTo("hero")} className="group flex items-baseline gap-0.5 text-[15px] font-semibold tracking-tight text-ink">
          <span className="text-gradient">{personal_details.name.split(" ")[0]}</span>
          <span className="font-mono text-xs font-normal text-muted transition-colors group-hover:text-cyan-glow">.code</span>
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className={`relative rounded-full px-3 py-1.5 text-[13px] transition-colors ${
                active === link.id ? "text-cyan-glow" : "text-muted hover:text-ink"
              }`}
            >
              {active === link.id && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-cyan-glow/15 to-violet-glow/15 ring-1 ring-inset ring-violet-glow/25"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
              {link.label}
            </button>
          ))}
          <span className="mx-1.5 h-4 w-px bg-border" />
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            className="grid h-8 w-8 place-items-center rounded-full text-ink transition-colors hover:bg-panel"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <div className="relative h-2.5 w-4">
              <span
                className={`absolute left-0 h-px w-4 bg-ink transition-all duration-300 ${open ? "top-1/2 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-px w-4 bg-ink transition-all duration-300 ${open ? "top-1/2 -rotate-45" : "top-full"}`}
              />
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="glass-strong mx-auto mt-2 flex max-w-5xl flex-col rounded-3xl p-2 md:hidden"
          >
            {LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`rounded-xl px-4 py-2.5 text-left text-sm transition-colors hover:bg-panel ${
                  active === link.id ? "text-cyan-glow" : "text-muted"
                }`}
              >
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
