'use client';

import { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  stat: string;
  suffix: string;
  label: string;
}

export function AnimatedCounter({ stat, suffix, label }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            const target = parseInt(stat);
            const duration = 2000;
            const steps = 60;
            const stepValue = target / steps;
            let current = 0;

            const interval = setInterval(() => {
              current += stepValue;
              if (current >= target) {
                setCount(target);
                clearInterval(interval);
              } else {
                setCount(Math.floor(current));
              }
            }, duration / steps);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [stat]);

  return (
    <div
      ref={ref}
      className="rounded-[28px] border border-white/10 bg-white/[0.03] p-8"
    >
      <div className="text-4xl font-semibold tracking-tight text-white">
        {count}
        {suffix}
      </div>
      <p className="mt-3 text-sm uppercase tracking-[0.3em] text-white/45">{label}</p>
    </div>
  );
}
