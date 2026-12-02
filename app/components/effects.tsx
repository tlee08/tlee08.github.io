import { useIntersection, useReducedMotion } from "@mantine/hooks";
import type {
  CSSProperties,
  ReactNode,
  PointerEvent as ReactPointerEvent,
} from "react";
import { useEffect, useRef, useState } from "react";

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
    el.style.setProperty(
      "--mx",
      `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`,
    );
    el.style.setProperty(
      "--my",
      `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`,
    );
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
      const eased = 1 - (1 - t) ** 3;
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
        <Stat
          key={it.label}
          value={it.value}
          label={it.label}
          trigger={inView}
        />
      ))}
    </div>
  );
}

/* ---------------- ScrollOrb ---------------- */
export function ScrollOrb() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduceMotion) {
      el.style.transform = "";
      return;
    }

    let raf = 0;
    let lastScroll = window.scrollY;
    let velocity = 0;
    let angle = 0;
    let lastTime = 0;

    const apply = () => {
      const y = window.scrollY;
      const tilt = 14 + y * 0.01;
      el.style.transform = `rotateX(${tilt}deg) rotateZ(${angle}deg) translateY(${-y * 0.03}px)`;
    };

    const frame = (now: number) => {
      const dt = lastTime ? Math.min(64, now - lastTime) : 16;
      lastTime = now;
      angle += velocity * (dt / 16);
      velocity *= 0.955 ** (dt / 16);
      apply();
      if (Math.abs(velocity) > 0.01) {
        raf = requestAnimationFrame(frame);
      } else {
        velocity = 0;
        raf = 0;
      }
    };

    const kick = () => {
      if (!raf) {
        lastTime = 0;
        raf = requestAnimationFrame(frame);
      }
    };

    const onScroll = () => {
      const y = window.scrollY;
      velocity += (y - lastScroll) * 0.18;
      velocity = Math.max(-40, Math.min(40, velocity));
      lastScroll = y;
      kick();
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reduceMotion]);

  return (
    <div className="scroll-orb" aria-hidden="true">
      <div ref={ref} className="scroll-orb__inner">
        <svg
          viewBox="0 0 400 400"
          className="scroll-orb__svg"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="200" cy="200" r="180" className="orb-ring" />
          {[30, 56, 82, 108, 134, 160].map((rx) => (
            <ellipse
              key={rx}
              cx="200"
              cy="200"
              rx={rx}
              ry="180"
              className="orb-ring"
            />
          ))}
          {[40, 70, 100, 130, 160].map((ry) => (
            <ellipse
              key={ry}
              cx="200"
              cy="200"
              rx="180"
              ry={ry}
              className="orb-ring"
            />
          ))}
        </svg>
      </div>
    </div>
  );
}
