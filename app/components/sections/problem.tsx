'use client';

import { motion } from 'framer-motion';

const problems = [
  {
    title: "Informação demais, direção de menos",
    description: "Você tenta aprender tudo ao mesmo tempo e acaba se perdendo no mar de tutoriais infinitos, sem saber o que realmente importa para o mercado."
  },
  {
    title: "O mapa está incompleto",
    description: "Cursos isolados não te preparam para cenários reais. Você termina o vídeo, mas não sabe como construir algo do zero."
  },
  {
    title: "A solidão do programador",
    description: "Aprender sozinho é o caminho mais rápido para a frustração. Sem suporte, qualquer bug se torna uma barreira insuperável."
  }
];

export const Problem = () => {
  return (
    <section className="bg-color-background py-24 px-6">
      <div className="container mx-auto max-w-4xl">
        <motion.h2 
          className="text-text-heading1 font-heading font-bold uppercase tracking-tight text-center mb-16 text-color-foreground"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          A jornada é longa demais para se <span className="text-color-accent">perder sozinho</span>.
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              className="bg-color-surface p-8 rounded-xl border border-color-border hover:border-green-500/50 transition-all duration-300"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
            >
              <h3 className="text-xl font-heading font-bold text-color-foreground mb-4 uppercase">
                {problem.title}
              </h3>
              <p className="text-color-foreground/70 font-sans">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
