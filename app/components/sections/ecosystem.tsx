'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Layers, Users, Rocket, Cpu, Globe2 } from 'lucide-react';
import { Eyebrow } from '@/app/components/ui/eyebrow';
import { cn } from '@/lib/utils';

const ecosystemNodes = [
  { icon: GraduationCap, label: 'Aprendizado', text: 'Conteúdo estruturado.' },
  { icon: Layers, label: 'Prática', text: 'Projetos reais.' },
  { icon: Users, label: 'Comunidade', text: 'Pessoas evoluindo juntas.' },
  { icon: Rocket, label: 'Carreira', text: 'Preparação para novas oportunidades.' },
  { icon: Cpu, label: 'Inteligência Artificial', text: 'Ferramentas do presente e do futuro.' },
  { icon: Globe2, label: 'Eventos', text: 'Encontros que aproximam a comunidade.' },
];

export function Ecosystem() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="relative bg-color-background py-large px-6 overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <Eyebrow>Mais do que um curso</Eyebrow>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-heading1 font-heading font-bold uppercase tracking-tight text-color-foreground leading-[1.05]"
          >
            Um ambiente criado para{' '}
            <span className="text-green-500">acelerar sua evolução</span>.
          </motion.h2>
        </div>

        <div className="relative grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Linhas conectoras sutis entre os cards, ligadas ao card central em hover */}
          <svg
            className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <line x1="16.6%" y1="25%" x2="50%" y2="25%" stroke="currentColor" strokeWidth="1" className="text-color-border" />
            <line x1="50%" y1="25%" x2="83.3%" y2="25%" stroke="currentColor" strokeWidth="1" className="text-color-border" />
            <line x1="16.6%" y1="75%" x2="50%" y2="75%" stroke="currentColor" strokeWidth="1" className="text-color-border" />
            <line x1="50%" y1="75%" x2="83.3%" y2="75%" stroke="currentColor" strokeWidth="1" className="text-color-border" />
          </svg>

          {ecosystemNodes.map((node, index) => {
            const Icon = node.icon;
            const isActive = activeIndex === index;
            return (
              <motion.div
                key={node.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
                className={cn(
                  'relative z-10 rounded-xl border bg-color-surface p-8 transition-all duration-300',
                  isActive
                    ? 'border-green-500/60 -translate-y-1.5 shadow-[0_0_40px_-15px_rgba(34,197,94,0.5)]'
                    : 'border-color-border'
                )}
              >
                <div
                  className={cn(
                    'flex items-center justify-center size-12 rounded-lg mb-5 transition-colors duration-300',
                    isActive
                      ? 'bg-green-500 text-black'
                      : 'bg-green-500/10 text-green-500'
                  )}
                >
                  <Icon className="size-6" />
                </div>
                <h3 className="text-heading3 font-heading font-bold uppercase text-color-foreground mb-2">
                  {node.label}
                </h3>
                <p className="text-body text-color-foreground/60">{node.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
