'use client';

import { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  Rocket,
  Workflow,
  GraduationCap,
} from 'lucide-react';
import { DotPattern } from '@/app/components/ui/dot-pattern';
import { Eyebrow } from '@/app/components/ui/eyebrow';

const points = [
  {
    icon: Rocket,
    eyebrow: '01',
    title: 'Ideias viram empresas.',
    description:
      'Nosso alunos saem construindo empresas de tecnologia e mudando de vida',
  },
  {
    icon: Workflow,
    eyebrow: '02',
    title: 'Mercados mudam rapidamente.',
    description:
      'Nós temos profissionais preparados para capacitar você às mudanças do mercado.',
  },
  {
    icon: GraduationCap,
    eyebrow: '03',
    title: 'Carreiras são transformadas.',
    description:
      'O que muda seu futuro é a decisão de aprender uma habilidade que o mercado realmente procura.',
  },
];

export function Transformation() {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  });

  const lineHeight = useTransform(progress, [0, 1], ['0%', '100%']);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-color-background py-24 lg:py-40"
    >
      <DotPattern
        className="
        opacity-[0.12]
        [mask-image:radial-gradient(circle_at_center,white,transparent_75%)]
      "
      />

      {/* Progress Line on the left */}
      <div className="absolute left-6 top-0 hidden h-full w-px bg-white/5 lg:block" />

      <motion.div
        style={{
          height: lineHeight,
        }}
        className="
        absolute
        left-6
        top-0
        hidden
        w-px
        bg-gradient-to-b
        from-green-400
        via-green-500
        to-transparent
        lg:block
      "
      />

      <div className="relative z-10 container mx-auto max-w-7xl px-6 lg:pl-24">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.5fr] lg:gap-24">
          {/* LEFT */}

          <div className="lg:sticky lg:top-40 h-fit">
            <Eyebrow>Por que tecnologia?</Eyebrow>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="
              mt-5
              font-heading
              text-4xl
              font-bold
              uppercase
              tracking-tight
              md:text-5xl
            "
            >
              A tecnologia

              <span className="block bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                transforma
              </span>

              <span className="block bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
                pessoas.
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              viewport={{ once: true }}
              className="
              mt-6
              max-w-md
              text-base
              leading-7
              text-white/60
            "
            >
              Muito antes de existir código,
              existiam pessoas tentando resolver
              problemas.

              <br />
              <br />

              A programação apenas tornou
              possível criar soluções em uma
              escala nunca vista.
            </motion.p>
          </div>

          {/* RIGHT */}

          <div className="relative space-y-24 py-10 lg:py-0">
            {points.map((point, index) => {
              const Icon = point.icon;

              return (
                <motion.div
                  key={point.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5 }}
                  className="relative"
                >
                  <p className="text-xs uppercase tracking-[.35em] text-green-400">
                    {point.eyebrow}
                  </p>

                  <h3 className="mt-4 text-3xl font-bold leading-tight text-white md:text-4xl">
                    {point.title}
                  </h3>

                  <p className="mt-6 max-w-xl text-base leading-8 text-white/60">
                    {point.description}
                  </p>

                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.8,
                      delay: 0.2,
                    }}
                    className="mt-10 h-px bg-gradient-to-r from-green-500 via-green-500/20 to-transparent"
                  />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CTA Final */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mt-40 max-w-4xl text-center"
        >
          <div className="mx-auto mb-10 h-px w-56 bg-gradient-to-r from-transparent via-green-500 to-transparent" />

          <p className="mb-5 text-xs uppercase tracking-[0.35em] text-green-400">
            Agora imagine você
          </p>

          <h2 className="font-heading text-4xl font-bold uppercase tracking-tight md:text-6xl">
            A tecnologia pode

            <span className="block bg-gradient-to-r from-green-400 via-green-500 to-green-600 bg-clip-text text-transparent">
              transformar
            </span>

            sua vida também.
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-white/60">
            Não importa sua idade, profissão ou de onde você veio.
            Todos os dias pessoas comuns entram na área de tecnologia
            porque decidiram aprender da maneira certa.
          </p>
        </motion.div>
      </div>

      {/* Background Blurs */}
      <div className="pointer-events-none absolute left-0 top-40 h-80 w-80 rounded-full bg-green-500/[0.03] blur-[120px]" />
      <div className="pointer-events-none absolute right-0 bottom-20 h-96 w-96 rounded-full bg-green-500/[0.025] blur-[150px]" />
    </section>
  );
}
