'use client';
import { Button } from '@/app/components/ui/button';
import { motion, Variants } from 'framer-motion';
import { DotPattern } from '@/app/components/ui/dot-pattern';
import { LogoCloud } from '@/app/components/ui/magicui/logo-cloud';
import Image from 'next/image';

const hiringPartners = [
  { src: "/bb.png", alt: "Banco do Brasil" },
  { src: "/ifood.png", alt: "iFood" },
  { src: "/meli.webp", alt: "Mercado Livre" },
  { src: "/nubank.png", alt: "Nubank" },
  { src: "/totvs.png", alt: "TOTVS" },
  { src: "/unimed.png", alt: "XP Inc" },
];

export const Hero = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1.0] } },
  };

  return (
    <motion.section 
      className="bg-color-background min-h-screen flex flex-col items-center justify-center text-center px-6 relative overflow-hidden pt-20"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <DotPattern className="opacity-30" />
      <motion.h1 
        className="text-5xl text-color-foreground font-heading font-bold mb-6 tracking-tight uppercase relative z-10"
        variants={itemVariants}
      >
        <div className='mb-8 flex flex-row gap-2 text-xl items-center justify-center'>
          <Image src="/devclub-logo.png" alt="DevClub" width={30} height={10} className="object-contain" />
          <p className=''>Dev <span className='text-green-500'>Club</span></p>
        </div>
        <span className="text-color-accent bg-clip-text bg-linear-to-r from-white to-gray-200 text-transparent">Transforme sua carreira com</span> <span className="bg-clip-text bg-linear-to-r from-green-400 via-green-500 to-green-600 text-transparent">tecnologia</span>
      </motion.h1>
      <motion.h2 
        className="bg-clip-text bg-linear-to-r from-gray-100 to-gray-200 text-transparent text-text-heading1 text-color-foreground/80 max-w-2xl mb-12 uppercase tracking-tight relative z-10"
        variants={itemVariants}
      >
        Aprenda programação, inteligência artificial, construa habilidades do futuro e conquiste novas oportunidades na área que mais cresce o mundo.
      </motion.h2>
      <motion.div 
        className="flex gap-4 relative z-10 mb-12"
        variants={itemVariants}
      >
        <Button variant="ghost">Transformar carreira</Button>
        <Button variant="cta">Conhecer o caminho <span className='inline-block font-bold ml-1 transform rotate-45 group-hover:rotate-135 group-hover:translate-x-1 transition-all duration-300'>↗</span></Button>
      </motion.div>

      {/* Logo Cloud Section */}
      <motion.div className="relative z-10 mt-8 w-full max-w-4xl" variants={itemVariants}>
        <p className="text-color-foreground mb-6 font-heading uppercase tracking-wider text-sm">
          Empresas que contratam <br/><span className="text-green-500 text-lg">nossos alunos</span>
        </p>
        <LogoCloud logos={hiringPartners} />
      </motion.div>
    </motion.section>
  );
};
