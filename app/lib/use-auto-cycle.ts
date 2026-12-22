import { useCallback, useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

/**
 * Steps through `count` items on a timer, for tabbed showcases that advance on
 * their own. It runs only while the element behind `ref` is on screen, pauses
 * while the pointer is over it (spread `pauseProps` on that element), stops
 * for good once the visitor picks an item themselves, and never starts for
 * someone who asked for reduced motion.
 *
 * `cycling` says whether the timer is running right now. A progress bar can be
 * keyed on `${index}-${cycling}` so it restarts whenever the timer does.
 */
export function useAutoCycle<T extends HTMLElement = HTMLDivElement>(
  count: number,
  interval = 5000,
) {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [userPicked, setUserPicked] = useState(false);
  const [paused, setPaused] = useState(false);

  const cycling = count > 1 && inView && !paused && !userPicked && !reduceMotion;

  useEffect(() => {
    if (!cycling) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % count), interval);
    return () => clearTimeout(timer);
  }, [cycling, index, count, interval]);

  const select = useCallback((i: number) => {
    setUserPicked(true);
    setIndex(i);
  }, []);

  const pauseProps = {
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
  };

  return { ref, index, select, cycling, interval, pauseProps };
}
