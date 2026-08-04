'use client';

import { motion } from 'framer-motion';
import { Braces, Workflow, Layers, Award, CheckCircle2, Rocket } from 'lucide-react';
import { Eyebrow } from '@/app/components/ui/eyebrow';
import { Terminal, AnimatedSpan } from '@/app/components/ui/magicui/terminal';

const projectLabels = [
  { icon: Braces, label: 'Tecnologias utilizadas' },
  { icon: Workflow, label: 'Problemas resolvidos' },
  { icon: Layers, label: 'Experiência construída' },
  { icon: Award, label: 'Portfólio desenvolvido' },
];

export function Projects() {
  return (
    <section className="bg-color-surface/40 py-large px-6 border-y border-color-border">
      <div className="container mx-auto max-w-6xl grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <Eyebrow>Aprender construindo</Eyebrow>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-heading1 font-heading font-bold uppercase tracking-tight text-color-foreground leading-[1.05]"
          >
            Você não muda sua vida apenas consumindo conteúdo.{' '}
            <span className="bg-clip-text bg-linear-to-r from-green-400 via-green-500 to-green-600 text-transparent">
              Você muda construindo.
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 text-body-large text-color-foreground/70 max-w-lg"
          >
            Durante sua jornada você cria projetos reais, resolve problemas
            reais e desenvolve habilidades que tornam você um <span className='text-green-500'>profissional disputado no mercado.</span>
          </motion.p>

          <div className="grid grid-cols-2 gap-4 mt-10">
            {projectLabels.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="flex items-center gap-3 text-color-foreground/70"
                >
                  <Icon className="size-4 text-green-500 shrink-0" />
                  <span className="text-body">{item.label}</span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Preview de código — reaproveita <Terminal /> já existente */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          whileHover={{ y: -6 }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-green-500/10 blur-3xl rounded-full" />
          <Terminal className="relative">
            <AnimatedSpan className="text-color-foreground/40">
              <span>$ npm run build</span>
            </AnimatedSpan>
            <AnimatedSpan className="text-green-500">
              <CheckCircle2 className="size-4" />
              <span>projeto-mudar-de-vida compilado com sucesso</span>
            </AnimatedSpan>
            <AnimatedSpan className="text-color-foreground/40">
              <span>$ deploy --production</span>
            </AnimatedSpan>
            <AnimatedSpan className="text-green-500">
              <Rocket className="size-4" />
              <span>construindo seu futuro 🚀</span>
            </AnimatedSpan>
          </Terminal>
        </motion.div>
      </div>
    </section>
  );
}
