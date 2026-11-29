import { useRef, useCallback } from "react";

/**
 * Magnetic + tilt hover effect shared by ProjectCard and ViewAllCard.
 * Writes CSS variables straight to the element (no React re-renders per mouse move).
 */
export default function useMagneticCard({ maxDistance = 8, maxTilt = 5 } = {}) {
  const cardRef = useRef(null);
  const frame = useRef(null);

  const setVars = useCallback((x, y, rx, ry) => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--translate-x", `${x}px`);
    el.style.setProperty("--translate-y", `${y}px`);
    el.style.setProperty("--rotate-x", `${rx}deg`);
    el.style.setProperty("--rotate-y", `${ry}deg`);
  }, []);

  const handleMouseMove = useCallback(
    (e) => {
      const el = cardRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);

      const clamp = (v) =>
        Math.min(Math.max(v * 0.3, -maxDistance), maxDistance);
      const rotateY = (dx / (rect.width / 2)) * maxTilt;
      const rotateX = -(dy / (rect.height / 2)) * maxTilt;

      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() =>
        setVars(clamp(dx), clamp(dy), rotateX, rotateY),
      );
    },
    [maxDistance, maxTilt, setVars],
  );

  const resetPosition = useCallback(() => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => setVars(0, 0, 0, 0));
  }, [setVars]);

  return { cardRef, handleMouseMove, resetPosition };
}
