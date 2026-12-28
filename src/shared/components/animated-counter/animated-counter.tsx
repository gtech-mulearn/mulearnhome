"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  separator?: string;
  /** Start trigger from the parent (e.g. its section entering view); defaults to this counter's own visibility. */
  start?: boolean;
}

export const AnimatedCounter = ({
  end,
  duration = 2.5,
  separator = ",",
  start,
}: AnimatedCounterProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const play = start ?? isInView;
  const reduceMotion = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!play) return;
    if (reduceMotion) {
      setValue(end);
      return;
    }

    const controls = animate(0, end, {
      duration,
      ease: "easeOut",
      onUpdate: (latest) => setValue(Math.round(latest)),
    });

    return () => controls.stop();
  }, [play, end, duration, reduceMotion]);

  return <span ref={ref}>{value.toLocaleString("en-US").replaceAll(",", separator)}</span>;
};
