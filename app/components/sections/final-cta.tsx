'use client';

import { motion } from 'framer-motion';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import { Button } from '@/app/components/ui/button';

export function FinalCTA() {
  return (
    <section className="relative bg-color-background py-hero px-6 overflow-hidden border-t border-color-border">
      {/* Glow ambiente sutil, parado */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-500/10 blur-[120px] rounded-full" />

      <div className="relative container mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Sparkles className="mx-auto size-8 text-green-500 mb-8" />
          <h2 className="text-heading1 md:text-display font-heading font-bold uppercase tracking-tight text-color-foreground leading-[1.05]">
            A próxima fase da sua vida pode começar com{' '}
            <span className="bg-clip-text bg-linear-to-r from-green-400 via-green-500 to-green-600 text-transparent">
              uma decisão
            </span>
            .
          </h2>
          <p className="mt-6 text-body-large text-color-foreground/70 max-w-xl mx-auto">
            A tecnologia já transformou o mundo. Agora ela pode transformar a
            sua história. Aprenda. Construa. E prepare-se para novas
            oportunidades.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 flex justify-center"
        >
          <Button variant="cta" className="text-base px-10 py-4">
            Começar minha jornada
            <ArrowUpRight className="inline-block ml-2 size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
