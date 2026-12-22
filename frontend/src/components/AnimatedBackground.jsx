import { useEffect, useRef } from "react";

// Literal class names per hue so Tailwind keeps them in the build.
const HUES = {
  cyan: { ring: "border-cyan-glow/20", orbit: "border-cyan-glow/15", chip: "border-cyan-glow/25 text-cyan-glow/80", core: "bg-cyan-glow" },
  violet: { ring: "border-violet-glow/20", orbit: "border-violet-glow/15", chip: "border-violet-glow/25 text-violet-glow/80", core: "bg-violet-glow" },
  mint: { ring: "border-mint/20", orbit: "border-mint/15", chip: "border-mint/25 text-mint/80", core: "bg-mint" },
};

const skillSystems = [
  { id: "frontend", hue: "cyan", title: "Frontend", skills: ["React", "Tailwind", "HTML", "CSS", "Redux"], baseX: 18, baseY: 22, radius: 90, orbitDuration: 48 },
  { id: "backend", hue: "mint", title: "Backend", skills: ["Django", "Node", "Express", "REST", "WebSockets"], baseX: 80, baseY: 24, radius: 90, orbitDuration: 56 },
  { id: "ai", hue: "violet", title: "AI / ML", skills: ["LLMs", "RAG", "Agents", "LangChain", "YOLO"], baseX: 24, baseY: 78, radius: 88, orbitDuration: 52 },
  { id: "devops", hue: "cyan", title: "Data / DevOps", skills: ["Python", "Celery", "Redis", "SQL", "Git"], baseX: 74, baseY: 78, radius: 88, orbitDuration: 60 },
  { id: "soft", hue: "violet", title: "Soft Skills", skills: ["Teamwork", "Adapt", "Solve", "Comm", "Lead"], baseX: 50, baseY: 50, radius: 66, orbitDuration: 64 },
];

// Drifting skill "systems" behind the page. Positions are written straight to
// the DOM nodes each frame (no React state), so the drift costs no re-renders.
export default function AnimatedBackground() {
  const nodes = useRef([]);
  const auroraRef = useRef(null);
  const systemsRef = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pos = skillSystems.map((s) => ({ x: s.baseX + (Math.random() - 0.5) * 6, y: s.baseY + (Math.random() - 0.5) * 4 }));
    const vel = skillSystems.map(() => ({
      vx: (Math.random() > 0.5 ? 1 : -1) * (0.1 + Math.random() * 0.06),
      vy: (Math.random() > 0.5 ? 1 : -1) * (0.08 + Math.random() * 0.05),
    }));

    const paint = () =>
      nodes.current.forEach((el, i) => {
        if (el) {
          el.style.left = `${pos[i].x}%`;
          el.style.top = `${pos[i].y}%`;
        }
      });

    paint();
    if (reduce) return undefined;

    // Depth parallax: layers shift against the pointer at different rates,
    // so the aurora reads as far away and the skill systems as nearer.
    const target = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };
    const onMove = (e) => {
      target.x = e.clientX / window.innerWidth - 0.5;
      target.y = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let frame = 0;
    let last = performance.now();
    const step = (now) => {
      const dt = Math.min(0.03, (now - last) / 1000);
      last = now;

      for (let i = 0; i < pos.length; i += 1) {
        pos[i].x += vel[i].vx * dt * 9;
        pos[i].y += vel[i].vy * dt * 9;
        if (pos[i].x < 8 || pos[i].x > 92) {
          vel[i].vx *= -1;
          pos[i].x = Math.min(92, Math.max(8, pos[i].x));
        }
        if (pos[i].y < 8 || pos[i].y > 92) {
          vel[i].vy *= -1;
          pos[i].y = Math.min(92, Math.max(8, pos[i].y));
        }
      }

      // keep systems apart
      for (let i = 0; i < pos.length; i += 1) {
        for (let j = i + 1; j < pos.length; j += 1) {
          const dx = pos[j].x - pos[i].x;
          const dy = pos[j].y - pos[i].y;
          const d = Math.hypot(dx, dy);
          if (d < 18) {
            const nx = dx / (d || 1);
            const ny = dy / (d || 1);
            const push = (18 - d) / 2;
            pos[i].x -= nx * push;
            pos[i].y -= ny * push;
            pos[j].x += nx * push;
            pos[j].y += ny * push;
            vel[i].vx *= -1;
            vel[j].vx *= -1;
            vel[i].vy *= -1;
            vel[j].vy *= -1;
          }
        }
      }

      paint();
      eased.x += (target.x - eased.x) * 0.04;
      eased.y += (target.y - eased.y) * 0.04;
      if (auroraRef.current) auroraRef.current.style.transform = `translate3d(${eased.x * -18}px, ${eased.y * -14}px, 0)`;
      if (systemsRef.current) systemsRef.current.style.transform = `translate3d(${eased.x * -40}px, ${eased.y * -30}px, 0)`;
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-void" />

      {/* Aurora: three large blurred colour fields drifting slowly. The glass
          panels above pick these colours up through their backdrop blur. */}
      <div ref={auroraRef} className="absolute -inset-[10%]" style={{ opacity: "var(--aurora-alpha)" }}>
        <div className="absolute left-[2%] top-[-8%] h-[55vmax] w-[55vmax] rounded-full bg-cyan-glow/60 blur-[120px] [animation:aurora-a_26s_ease-in-out_infinite]" />
        <div className="absolute right-[-6%] top-[18%] h-[50vmax] w-[50vmax] rounded-full bg-violet-glow/70 blur-[120px] [animation:aurora-b_32s_ease-in-out_infinite]" />
        <div className="absolute bottom-[-18%] left-[28%] h-[45vmax] w-[45vmax] rounded-full bg-pink-glow/50 blur-[130px] [animation:aurora-c_38s_ease-in-out_infinite]" />
      </div>

      {/* faint dot lattice for texture */}
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage: "radial-gradient(rgb(var(--c-ink) / 0.07) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Systems fade (not vanish) behind the centre column where the copy sits. */}
      <div
        ref={systemsRef}
        className="absolute inset-0 opacity-50 sm:opacity-90"
        style={{
          maskImage: "radial-gradient(ellipse 38% 42% at 50% 48%, rgb(0 0 0 / 0.3) 40%, black 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 38% 42% at 50% 48%, rgb(0 0 0 / 0.3) 40%, black 100%)",
        }}
      >
        {skillSystems.map((system, index) => {
          const hue = HUES[system.hue];
          return (
          <div key={system.id} ref={(el) => (nodes.current[index] = el)} className="absolute -translate-x-1/2 -translate-y-1/2">
            <div className={`relative h-24 w-24 rounded-full border ${hue.ring} sm:h-28 sm:w-28`}>
              {/* orbit path */}
              <div
                className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed ${hue.orbit}`}
                style={{ width: system.radius * 2, height: system.radius * 2 }}
              />
              <div
                className="absolute inset-0 animate-spin rounded-full"
                style={{ animationDuration: `${system.orbitDuration}s`, animationTimingFunction: "linear" }}
              >
                {system.skills.map((skill, i) => {
                  const angle = (i / system.skills.length) * Math.PI * 2 - Math.PI / 2;
                  return (
                    <div
                      key={skill}
                      className={`absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border bg-void/60 pl-[0.12em] backdrop-blur-sm text-center font-mono text-[7px] font-medium uppercase leading-tight tracking-[0.12em] ${hue.chip}`}
                      style={{
                        left: `calc(50% + ${Math.cos(angle) * system.radius}px)`,
                        top: `calc(50% + ${Math.sin(angle) * system.radius}px)`,
                      }}
                    >
                      {skill}
                    </div>
                  );
                })}
              </div>

              <div className={`absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full ${hue.core} shadow-[0_0_12px_currentColor]`} />
              <div className="absolute left-1/2 top-1/2 w-20 -translate-x-1/2 translate-y-2 pl-[0.2em] text-center font-mono text-[8px] font-medium uppercase leading-tight tracking-[0.2em] text-muted">
                {system.title}
              </div>
            </div>
          </div>
          );
        })}
      </div>

      {/* soft vignette keeps the edges calm */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_60%,rgb(var(--c-void)/0.85)_100%)]" />
    </div>
  );
}
