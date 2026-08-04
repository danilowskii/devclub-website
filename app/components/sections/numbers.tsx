'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';

function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 1800, bounce: 0 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) motionValue.set(to);
  }, [isInView, motionValue, to]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      setDisplayValue(Math.round(latest));
    });
    return unsubscribe;
  }, [springValue]);

  return (
    <span ref={ref}>
      {displayValue.toLocaleString('pt-BR')}
      {suffix}
    </span>
  );
}

const stats = [
  { value: 50000, suffix: '+', label: 'Alunos impactados' },
  { value: 1200, suffix: '+', label: 'Projetos construídos' },
  { value: 25, suffix: '+', label: 'Países alcançados' },
  { value: 98, suffix: '%', label: 'Satisfação da comunidade' },
];

export function Numbers() {
  return (
    <section className="bg-color-surface/40 border-y border-color-border py-medium px-6">
      <div className="container mx-auto max-w-6xl grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="text-center md:text-left"
          >
            <div className="text-display font-heading font-bold bg-clip-text bg-linear-to-r from-green-400 via-green-500 to-green-600 text-transparent">
              <Counter to={stat.value} suffix={stat.suffix} />
            </div>
            <p className="mt-2 text-caption md:text-body text-color-foreground/60 uppercase tracking-wide">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
