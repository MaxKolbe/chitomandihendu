import { useCallback, useEffect, useRef, useState } from "react";

/** A section becomes active once its top passes this fraction of the viewport. */
const ACTIVATION_LINE = 0.35;
/** Fallback for browsers without the `scrollend` event. */
const SELECT_LOCK_MS = 1200;

/**
 * Tracks which section is currently being read, from scroll position.
 * The last section becomes active at the bottom of the page even if it is short.
 *
 * `select(id)` marks a section active right away (e.g. on a nav click) and holds it
 * while the smooth scroll passes the sections in between.
 */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0]);
  const lockUntil = useRef(0);

  useEffect(() => {
    let frame = 0;

    const compute = () => {
      frame = 0;
      if (performance.now() < lockUntil.current) return;

      const doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 2) {
        setActive(ids[ids.length - 1]);
        return;
      }

      const line = window.innerHeight * ACTIVATION_LINE;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(compute);
    };
    const onScrollEnd = () => {
      lockUntil.current = 0;
      schedule();
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("scrollend", onScrollEnd);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scrollend", onScrollEnd);
    };
  }, [ids]);

  const select = useCallback((id: string) => {
    lockUntil.current = performance.now() + SELECT_LOCK_MS;
    setActive(id);
  }, []);

  return [active, select] as const;
}
