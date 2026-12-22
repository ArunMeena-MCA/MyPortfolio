import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiArrowDown, FiArrowRight, FiFileText } from "react-icons/fi";
import { personal_details } from "../config/data.js";
import SocialLinks from "./SocialLinks.jsx";

function useTypewriter(text, speed = 45) {
  const [output, setOutput] = useState("");

  useEffect(() => {
    setOutput("");
    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setOutput(text.slice(0, i));
      if (i >= text.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  return output;
}

const EASE = [0.22, 1, 0.36, 1];
const rise = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
});

export default function Hero() {
  const typed = useTypewriter(personal_details.title, 40);
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" className="relative isolate flex min-h-[100svh] flex-col items-center justify-center px-6 pb-24 pt-28">
      {personal_details.avatar && (
        <motion.img
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.05, ease: EASE }}
          src={personal_details.avatar}
          alt={personal_details.name}
          onError={(e) => (e.target.style.display = "none")}
          className="mb-8 h-40 w-32 rounded-2xl border border-border object-cover shadow-lift"
        />
      )}

      <motion.h1
        {...rise(0.1)}
        className="text-center text-[44px] font-semibold leading-[1.02] tracking-tightest text-ink sm:text-7xl lg:text-[88px]"
      >
        <span className="text-ink/90">Hi, I'm</span>
        <br className="sm:hidden" /> <span className="text-gradient">{personal_details.name}</span>
      </motion.h1>

      <motion.div {...rise(0.2)} className="mt-6 h-6 font-mono text-sm sm:text-base">
        <span className="text-cyan-glow">{typed}</span>
        <span className="ml-0.5 inline-block h-4 w-[7px] translate-y-[3px] animate-pulse bg-cyan-glow/70" />
      </motion.div>

      <motion.p {...rise(0.3)} className="mt-6 max-w-lg text-balance text-center text-base leading-relaxed text-muted sm:text-lg">
        {personal_details.tagline}
      </motion.p>

      <motion.div {...rise(0.4)} className="mt-10 flex flex-wrap items-center justify-center gap-3">
        {personal_details.resumeAvailable && (
          <button onClick={() => scrollTo("resume")} className="btn-primary group">
            <FiFileText size={15} />
            View Resume
          </button>
        )}
        <button onClick={() => scrollTo("projects")} className="btn-ghost group">
          View Projects
          <FiArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5" />
        </button>
      </motion.div>

      <motion.div {...rise(0.5)}>
        <SocialLinks className="mt-10" />
      </motion.div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        onClick={() => scrollTo("coding")}
        className="btn-ghost absolute bottom-8 !h-11 !w-11 !p-0 text-muted hover:!text-ink"
        aria-label="Scroll down"
      >
        <motion.span
          className="grid place-items-center"
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <FiArrowDown size={18} />
        </motion.span>
      </motion.button>
    </section>
  );
}
