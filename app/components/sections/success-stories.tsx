'use client';

import { motion } from 'framer-motion';
import { Eyebrow } from '@/app/components/ui/eyebrow';
import { InfiniteSlider } from '@/app/components/ui/magicui/infinite-slider';
import { cn } from '@/lib/utils';

const testimonialStages = [
  {
    stage: 'Antes',
    quote: 'Eu não imaginava que conseguiria entrar nesse mundo.',
  },
  {
    stage: 'Durante',
    quote: 'Com direção e prática comecei a evoluir.',
  },
  {
    stage: 'Depois',
    quote: 'Hoje consigo criar, trabalhar e enxergar novas possibilidades.',
  },
];

const hiringCompanies = [
  { src: '/bb.png', alt: 'Banco do Brasil' },
  { src: '/ifood.png', alt: 'iFood' },
  { src: '/meli.webp', alt: 'Mercado Livre' },
  { src: '/nubank.png', alt: 'Nubank' },
  { src: '/totvs.png', alt: 'TOTVS' },
  { src: '/unimed.png', alt: 'Unimed' },
];

export function SuccessStories() {
  return (
    <section className="bg-color-background py-large px-6 overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div className="max-w-2xl mb-16">
          <Eyebrow>Prova real</Eyebrow>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-heading1 font-heading font-bold uppercase tracking-tight text-color-foreground leading-[1.05]"
          >
            Histórias diferentes. O mesmo começo:{' '}
            <span className="text-green-500">uma oportunidade</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 text-body-large text-color-foreground/70"
          >
            Cada pessoa começa de um lugar. Algumas buscam uma primeira
            oportunidade. Outras querem mudar de carreira. Outras querem
            construir algo novo. A tecnologia pode ser o ponto de partida.
          </motion.p>
        </div>

        {/* Antes / Durante / Depois — a citação central é destacada */}
        <div className="grid md:grid-cols-3 gap-px bg-color-border rounded-xl overflow-hidden mb-20">
          {testimonialStages.map((item, index) => (
            <motion.div
              key={item.stage}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={cn(
                'bg-color-background p-10 flex flex-col justify-between min-h-[220px]',
                index === 1 && 'bg-color-surface'
              )}
            >
              <span className="text-caption font-heading uppercase tracking-widest text-green-500">
                {item.stage}
              </span>
              <p className="text-heading3 font-heading text-color-foreground mt-6 leading-snug">
                &ldquo;{item.quote}&rdquo;
              </p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-caption font-heading uppercase tracking-widest text-color-foreground/40 mb-6"
        >
          Empresas que já contrataram alunos DevClub
        </motion.p>
        <div className="[mask-image:linear-gradient(to_right,transparent,black,transparent)]">
          <InfiniteSlider gap={48} duration={28} reverse>
            {hiringCompanies.map((logo) => (
              <img
                key={logo.alt}
                src={logo.src}
                alt={logo.alt}
                className="h-8 md:h-10 opacity-50 hover:opacity-90 transition-opacity duration-300"
              />
            ))}
          </InfiniteSlider>
        </div>
      </div>
    </section>
  );
}
