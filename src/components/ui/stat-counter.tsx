"use client";

import { useEffect, useRef, useState } from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

interface StatCounterProps {
  value: number;
  suffix?: string;
  label: string;
  duration?: number;
}

export function StatCounter({ value, suffix = "", label, duration = 2.5 }: StatCounterProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  const [start, setStart] = useState(false);

  useEffect(() => {
    if (inView) setStart(true);
  }, [inView]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <p className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
        {start ? <CountUp end={value} duration={duration} suffix={suffix} /> : `0${suffix}`}
      </p>
      <p className="text-sm sm:text-base text-white/55 mt-2 font-medium">{label}</p>
    </motion.div>
  );
}
