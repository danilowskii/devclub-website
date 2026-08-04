'use client';

import { motion } from 'framer-motion';
import { Eyebrow } from '@/app/components/ui/eyebrow';

const journeySteps = [
  {
    number: '01',
    title: 'Primeiro passo',
    text: 'Aprenda os fundamentos e descubra como a tecnologia funciona.',
  },
  {
    number: '02',
    title: 'Construção',
    text: 'Crie projetos reais e transforme conhecimento em habilidade.',
  },
  {
    number: '03',
    title: 'Evolução',
    text: 'Desenvolva pensamento profissional e aprenda como o mercado funciona.',
  },
  {
    number: '04',
    title: 'Oportunidades',
    text: 'Prepare-se para conquistar novos caminhos através da tecnologia.',
  },
];

export function Methodology() {
  return (
    <section className="bg-color-background py-large px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="max-w-2xl mb-20">
          <Eyebrow>Como funciona</Eyebrow>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-heading1 font-heading font-bold uppercase tracking-tight text-color-foreground leading-[1.05]"
          >
            O caminho entre onde você está e onde{' '}
            <span className="text-green-500">quer chegar</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 text-body-large text-color-foreground/70"
          >
            Você não precisa tentar descobrir tudo sozinho. Criamos uma
            jornada estruturada para guiar sua evolução passo a passo.
          </motion.p>
        </div>

        {/* Linha de progresso + steps */}
        <div className="relative grid md:grid-cols-4 gap-8 md:gap-6">
          {/* Linha conectora — some no mobile, aparece a partir de md */}
          <div className="hidden md:block absolute top-6 left-[12.5%] right-[12.5%] h-px bg-color-border">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
              style={{ originX: 0 }}
              className="h-full bg-linear-to-r from-green-400 via-green-500 to-green-600"
            />
          </div>

          {journeySteps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative"
            >
              <div className="relative z-10 size-12 rounded-full bg-color-surface border border-color-border flex items-center justify-center mb-6 font-heading font-bold text-green-500">
                {step.number}
              </div>
              <h3 className="text-heading3 font-heading font-bold uppercase text-color-foreground mb-2">
                {step.title}
              </h3>
              <p className="text-body text-color-foreground/60">
                {step.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
