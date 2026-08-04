'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Eyebrow } from '@/app/components/ui/eyebrow';
import { cn } from '@/lib/utils';

const faqItems = [
  {
    question: 'Preciso ter experiência para começar?',
    answer:
      'Não. O caminho foi criado para pessoas que querem entrar no universo da tecnologia e evoluir com direção.',
  },
  {
    question: 'Programação é para qualquer pessoa?',
    answer:
      'Sim. Tecnologia não é sobre um perfil específico. É sobre curiosidade, dedicação e vontade de aprender.',
  },
  {
    question: 'Preciso fazer faculdade?',
    answer:
      'O conhecimento prático e a capacidade de construir soluções são cada vez mais valorizados pelo mercado.',
  },
  {
    question: 'Quanto tempo leva para aprender?',
    answer:
      'Cada pessoa possui seu ritmo. O mais importante é ter consistência e seguir uma jornada estruturada.',
  },
];

function FAQItem({
  item,
  isOpen,
  onToggle,
}: {
  item: (typeof faqItems)[number];
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-color-border">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-6 text-left group"
        aria-expanded={isOpen}
      >
        <span className="text-heading3 font-heading font-medium text-color-foreground group-hover:text-green-500 transition-colors duration-200 pr-8">
          {item.question}
        </span>
        <ChevronDown
          className={cn(
            'size-5 shrink-0 text-color-foreground/50 transition-transform duration-300',
            isOpen && 'rotate-180 text-green-500'
          )}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-body-large text-color-foreground/70 max-w-2xl">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-color-background py-large px-6">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-16">
          <Eyebrow>Dúvidas frequentes</Eyebrow>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-heading1 font-heading font-bold uppercase tracking-tight text-color-foreground"
          >
            O que ainda pode estar{' '}
            <span className="text-green-500">na sua cabeça</span>
          </motion.h2>
        </div>

        <div>
          {faqItems.map((item, index) => (
            <FAQItem
              key={item.question}
              item={item}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
