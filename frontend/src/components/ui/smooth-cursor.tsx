import { useEffect, useRef, useState, type ReactNode } from "react";

interface Position {
  x: number;
  y: number;
}

export interface SmoothCursorProps {
  cursor?: ReactNode;
  springConfig?: {
    damping: number;
    stiffness: number;
    mass: number;
  };
}

function DefaultCursorSVG() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={34}
      height={38}
      viewBox="0 0 50 54"
      fill="none"
      aria-hidden="true"
      className="block drop-shadow-[0_4px_10px_rgba(32,37,34,0.22)]"
    >
      <path
        d="M42.6817 41.1495L27.5103 6.79925C26.7269 5.02557 24.2082 5.02558 23.3927 6.79925L7.59814 41.1495C6.75833 42.9759 8.52712 44.8902 10.4125 44.1954L24.3757 39.0496C24.8829 38.8627 25.4385 38.8627 25.9422 39.0496L39.8121 44.1954C41.6849 44.8902 43.4884 42.9759 42.6817 41.1495Z"
        fill="#202522"
      />
      <path
        d="M43.7146 40.6933L28.5431 6.34306C27.3556 3.65428 23.5772 3.69516 22.3668 6.32755L6.57226 40.6778C5.3134 43.4156 7.97238 46.298 10.803 45.2549L24.7662 40.109C25.0221 40.0147 25.2999 40.0156 25.5494 40.1082L39.4193 45.254C42.2261 46.2953 44.9254 43.4347 43.7146 40.6933Z"
        stroke="#FAF8F3"
        strokeWidth={2.4}
      />
    </svg>
  );
}

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="tab"], input, textarea, label[for]';

/**
 * Curseur fluide avec inertie ressort et orientation selon la trajectoire.
 * S'active uniquement sur les périphériques à pointeur fin (souris/trackpad desktop).
 */
export function SmoothCursor({
  cursor = <DefaultCursorSVG />,
  springConfig = {
    damping: 32,
    stiffness: 420,
    mass: 0.9,
  },
}: SmoothCursorProps) {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const nodeRef = useRef<HTMLDivElement>(null);

  const targetPos = useRef<Position>({ x: -100, y: -100 });
  const currentPos = useRef<Position>({ x: -100, y: -100 });
  const velPos = useRef<Position>({ x: 0, y: 0 });
  const lastSample = useRef<{ x: number; y: number; t: number }>({
    x: 0,
    y: 0,
    t: 0,
  });

  const targetAngle = useRef(0);
  const currentAngle = useRef(0);
  const prevRawAngle = useRef(0);
  const targetScale = useRef(1);
  const currentScale = useRef(1);
  const hoveringInteractive = useRef(false);
  const moveTimeout = useRef<number | null>(null);
  const visibleRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const mqPointer = window.matchMedia("(pointer: fine)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      const ok = mqPointer.matches && !mqMotion.matches;
      setEnabled(ok);
      if (!ok) {
        visibleRef.current = false;
        setVisible(false);
      }
    };

    update();
    mqPointer.addEventListener("change", update);
    mqMotion.addEventListener("change", update);

    return () => {
      mqPointer.removeEventListener("change", update);
      mqMotion.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.removeAttribute("data-bj-cursor");
      return;
    }

    document.documentElement.setAttribute("data-bj-cursor", "on");

    let rafId = 0;
    let lastTick = performance.now();

    const onMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      const x = e.clientX;
      const y = e.clientY;

      if (!visibleRef.current) {
        visibleRef.current = true;
        currentPos.current = { x, y };
        targetPos.current = { x, y };
        lastSample.current = { x, y, t: now };
        setVisible(true);
      }

      const dt = Math.max(1, now - lastSample.current.t);
      const vx = (x - lastSample.current.x) / dt;
      const vy = (y - lastSample.current.y) / dt;
      lastSample.current = { x, y, t: now };

      targetPos.current = { x, y };

      const targetEl = e.target as Element | null;
      hoveringInteractive.current = Boolean(targetEl?.closest(INTERACTIVE_SELECTOR));

      const speedMag = Math.hypot(vx, vy);
      if (speedMag > 0.12) {
        const angle = Math.atan2(vy, vx) * (180 / Math.PI) + 90;
        let diff = angle - prevRawAngle.current;
        if (diff > 180) diff -= 360;
        if (diff < -180) diff += 360;
        targetAngle.current += diff;
        prevRawAngle.current = angle;

        targetScale.current = hoveringInteractive.current ? 1.06 : 0.92;
        if (moveTimeout.current) window.clearTimeout(moveTimeout.current);
        moveTimeout.current = window.setTimeout(() => {
          targetScale.current = hoveringInteractive.current ? 1.12 : 1;
        }, 120);
      } else {
        targetScale.current = hoveringInteractive.current ? 1.12 : 1;
      }
    };

    const onMouseDown = () => {
      targetScale.current = 0.84;
    };

    const onMouseUp = () => {
      targetScale.current = hoveringInteractive.current ? 1.12 : 1;
    };

    const onMouseLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    const tick = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.004, (now - lastTick) / 1000));
      lastTick = now;

      const stiffness = springConfig.stiffness;
      const damping = springConfig.damping;
      const mass = Math.max(0.3, springConfig.mass);

      // Ressort 2D X / Y
      const fx = (targetPos.current.x - currentPos.current.x) * stiffness - velPos.current.x * damping;
      const fy = (targetPos.current.y - currentPos.current.y) * stiffness - velPos.current.y * damping;
      velPos.current.x += (fx / mass) * dt;
      velPos.current.y += (fy / mass) * dt;
      currentPos.current.x += velPos.current.x * dt;
      currentPos.current.y += velPos.current.y * dt;

      // Interpolation douce rotation & taille
      currentAngle.current += (targetAngle.current - currentAngle.current) * Math.min(1, dt * 15);
      currentScale.current += (targetScale.current - currentScale.current) * Math.min(1, dt * 18);

      if (nodeRef.current) {
        nodeRef.current.style.transform = `translate3d(${currentPos.current.x.toFixed(1)}px, ${currentPos.current.y.toFixed(1)}px, 0) translate(-24%, -16%) rotate(${currentAngle.current.toFixed(2)}deg) scale(${currentScale.current.toFixed(3)})`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("blur", onMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.documentElement.removeAttribute("data-bj-cursor");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("blur", onMouseLeave);
      if (moveTimeout.current) window.clearTimeout(moveTimeout.current);
      cancelAnimationFrame(rafId);
    };
  }, [enabled, springConfig.damping, springConfig.mass, springConfig.stiffness]);

  if (!enabled) return null;

  return (
    <>
      <style>{`
        html[data-bj-cursor="on"],
        html[data-bj-cursor="on"] * {
          cursor: none !important;
        }
      `}</style>
      <div
        ref={nodeRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          zIndex: 9999,
          pointerEvents: "none",
          willChange: "transform",
          opacity: visible ? 1 : 0,
          transition: "opacity 160ms ease",
        }}
      >
        {cursor}
      </div>
    </>
  );
}

export default SmoothCursor;
