'use client';

import { motion } from 'framer-motion';
import { Users, GraduationCap, MessagesSquare } from 'lucide-react';
import { Eyebrow } from '@/app/components/ui/eyebrow';
import { InfiniteSlider } from '@/app/components/ui/magicui/infinite-slider';

const communityFeatures = [
  {
    icon: Users,
    title: 'Pessoas com o mesmo objetivo',
    text: 'Uma rede de aprendizado e crescimento.',
  },
  {
    icon: GraduationCap,
    title: 'Mentores',
    text: 'Orientação de quem já percorreu esse caminho.',
  },
  {
    icon: MessagesSquare,
    title: 'Conexões',
    text: 'Oportunidades nascem de pessoas.',
  },
];

const avatarPlaceholders = Array.from({ length: 10 }, (_, i) => i);

export function Community() {
  return (
    <section className="relative bg-color-background py-large px-6 overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <Eyebrow>Você não está sozinho</Eyebrow>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-heading1 font-heading font-bold uppercase tracking-tight text-color-foreground leading-[1.05]"
          >
            Grandes transformações acontecem quando você não está{' '}
            <span className="text-green-500">sozinho</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 text-body-large text-color-foreground/70"
          >
            Aprender algo novo pode parecer difícil. Por isso você faz parte
            de uma comunidade de pessoas que também estão buscando evolução.
          </motion.p>
        </div>

        {/* Nuvem de avatares em movimento contínuo */}
        <div className="mb-16 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
          <InfiniteSlider gap={20} duration={35}>
            {avatarPlaceholders.map((i) => (
              <div
                key={i}
                className="size-16 rounded-full bg-color-surface border border-color-border flex items-center justify-center text-color-foreground/30 font-heading font-bold"
              >
                {String.fromCharCode(65 + (i % 26))}
              </div>
            ))}
          </InfiniteSlider>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {communityFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                whileHover={{ y: -6 }}
                className="rounded-xl border border-color-border bg-color-surface p-8 text-center transition-colors duration-300 hover:border-green-500/50"
              >
                <div className="mx-auto flex items-center justify-center size-12 rounded-lg bg-green-500/10 text-green-500 mb-5">
                  <Icon className="size-6" />
                </div>
                <h3 className="text-heading3 font-heading font-bold text-color-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-body text-color-foreground/60">
                  {feature.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
