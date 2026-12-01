import { useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactNode } from "react";
import { useIntersection, useReducedMotion } from "@mantine/hooks";

/* ---------------- GlareCard ---------------- */
export function GlareCard({
  children,
  href,
  className = "",
  style,
}: {
  children: ReactNode;
  href?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const onMove = (e: ReactPointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
  };

  const cls = `card glare ${className}`.trim();

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={cls}
        style={style}
        onPointerMove={onMove}
      >
        {children}
      </a>
    );
  }

  return (
    <div className={cls} style={style} onPointerMove={onMove}>
      {children}
    </div>
  );
}

/* ---------------- Magnetic ---------------- */
export function Magnetic({
  children,
  strength = 8,
}: {
  children: ReactNode;
  strength?: number;
}) {
  const reduceMotion = useReducedMotion();

  const onMove = (e: ReactPointerEvent<HTMLSpanElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) / strength}px, ${
      (e.clientY - (r.top + r.height / 2)) / strength
    }px)`;
  };

  const onLeave = (e: ReactPointerEvent<HTMLSpanElement>) => {
    e.currentTarget.style.transform = "";
  };

  return (
    <span className="magnetic" onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </span>
  );
}

/* ---------------- ScrollProgress ---------------- */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      const el = ref.current;
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      el.style.transform = `scaleX(${p})`;
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return <div ref={ref} className="scroll-progress" aria-hidden="true" />;
}

/* ---------------- Stats ---------------- */
function Stat({
  value,
  label,
  trigger,
}: {
  value: number;
  label: string;
  trigger: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!trigger || reduceMotion) return;

    let raf = 0;
    const start = performance.now();
    const duration = 1200;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * value));
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [trigger, value, reduceMotion]);

  return (
    <div className="stat">
      <div className="stat__value">{reduceMotion ? value : display}</div>
      <div className="stat__label">{label}</div>
    </div>
  );
}

export function Stats({
  items,
}: {
  items: { value: number; label: string }[];
}) {
  const { ref, entry } = useIntersection({ threshold: 0.4 });
  const inView = entry?.isIntersecting ?? false;

  return (
    <div ref={ref} className="stats">
      {items.map((it) => (
        <Stat key={it.label} value={it.value} label={it.label} trigger={inView} />
      ))}
    </div>
  );
}

/* ---------------- SkillDiagram ---------------- */
export function SkillDiagram() {
  return (
    <svg
      viewBox="0 0 640 180"
      className="skill-diagram"
      role="presentation"
      aria-hidden="true"
      fill="none"
    >
      <line x1="320" y1="90" x2="100" y2="45" className="diagram-line" />
      <line x1="320" y1="90" x2="100" y2="135" className="diagram-line" />
      <line x1="320" y1="90" x2="540" y2="90" className="diagram-line" />
      <circle cx="320" cy="90" r="22" className="diagram-core" />
      <circle cx="100" cy="45" r="10" className="diagram-node" />
      <circle cx="100" cy="135" r="10" className="diagram-node" />
      <circle cx="540" cy="90" r="10" className="diagram-node" />
      <text x="320" y="95" textAnchor="middle" className="diagram-label">
        TL
      </text>
    </svg>
  );
}
