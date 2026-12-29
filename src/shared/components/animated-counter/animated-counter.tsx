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
  const current = useRef(0);
  const [value, setValue] = useState<number | null>(null);

  useEffect(() => {
    if (!play || reduceMotion) {
      setValue(null);
      return;
    }

    const controls = animate(current.current, end, {
      duration,
      ease: "easeOut",
      onUpdate: (latest) => {
        current.current = Math.round(latest);
        setValue(current.current);
      },
    });

    return () => controls.stop();
  }, [play, end, duration, reduceMotion]);

  return <span ref={ref}>{(value ?? end).toLocaleString("en-US").replaceAll(",", separator)}</span>;
};
