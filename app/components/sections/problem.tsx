'use client';

import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { DotPattern } from '@/app/components/ui/dot-pattern';
import {
  Terminal,
  Map,
  Users,
} from 'lucide-react';

const items = [
  {
    icon: Terminal,
    title: 'Informação demais',
    description:
      'Você assiste dezenas de vídeos, salva cursos e sente que aprende muito... mas nunca sai do lugar.',
  },
  {
    icon: Map,
    title: 'Sem direção',
    description:
      'Cada professor ensina uma coisa diferente. Você nunca sabe qual deveria ser o próximo passo.',
  },
  {
    icon: Users,
    title: 'Aprendendo sozinho',
    description:
      'Quando surge um erro, ninguém responde. A motivação diminui até você pensar em desistir.',
  },
];

export function Problem() {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start center', 'end center'],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 20,
  });

  const lineHeight = useTransform(progress, [0, 1], ['0%', '100%']);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-color-background py-32"
    >
      <DotPattern className="opacity-20 [mask-image:radial-gradient(circle_at_center,white,transparent_75%)]" />

      <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/5 hidden lg:block" />

      <motion.div
        style={{ height: lineHeight }}
        className="absolute left-1/2 top-0 hidden w-px -translate-x-1/2 bg-gradient-to-b from-green-400 via-green-500 to-transparent lg:block"
      />

      <div className="relative z-10 container mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="mx-auto mb-28 max-w-4xl text-center"
        >
          <span className="mb-5 inline-flex rounded-full bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-green-400 backdrop-blur-md">
            O caminho da maioria
          </span>

          <h2 className="font-heading text-5xl font-bold uppercase tracking-tight md:text-7xl">
            Você não está
            <span className="block bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
              aprendendo errado.
            </span>
            <span className="block bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
              Está aprendendo sozinho.
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-white/60">
            Todo iniciante passa pelos mesmos obstáculos.
            O problema não é falta de capacidade.
            É falta de direção.
          </p>
        </motion.div>

        <div className="space-y-36">
          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{
                  opacity: 0,
                  y: 80,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true, amount: .4 }}
                transition={{
                  duration: .6,
                }}
                className={`relative flex items-center gap-16 ${
                  index % 2
                    ? 'lg:flex-row-reverse'
                    : ''
                }`}
              >
                <div className="hidden lg:flex w-1/2 justify-center">
                  <motion.div
                    whileHover={{
                      scale: 1.08,
                    }}
                    className="flex h-20 w-20 items-center justify-center rounded-full bg-green-500/10 ring-1 ring-green-500/20 backdrop-blur-xl"
                  >
                    <Icon
                      size={34}
                      className="text-green-400"
                    />
                  </motion.div>
                </div>

                <div className="w-full lg:w-1/2">
                  <motion.div
                    whileHover={{
                      y: -6,
                    }}
                    transition={{
                      duration: .25,
                    }}
                    className="group relative overflow-hidden rounded-3xl bg-white/[0.025] p-8 shadow-[0_30px_80px_rgba(0,0,0,.18)] backdrop-blur-xl"
                  >
                    <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                      <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-green-500/5 blur-3xl" />
                    </div>

                    <div className="mb-6 flex items-center gap-4 lg:hidden">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500/10 ring-1 ring-green-500/20">
                        <Icon
                          className="text-green-400"
                          size={26}
                        />
                      </div>

                      <div className="h-px flex-1 bg-gradient-to-r from-green-500/50 to-transparent" />
                    </div>

                    <p className="mb-3 text-sm uppercase tracking-[0.3em] text-green-400">
                      Etapa {index + 1}
                    </p>

                    <h3 className="text-3xl font-bold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-5 leading-8 text-white/60">
                      {item.description}
                    </p>

                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '100%' }}
                      transition={{
                        delay: .2,
                        duration: .8,
                      }}
                      className="mt-8 h-px bg-gradient-to-r from-green-500 via-green-400/40 to-transparent"
                    />
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}