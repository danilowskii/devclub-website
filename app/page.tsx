import { Hero } from '@/app/components/sections/hero';
import { Problem } from '@/app/components/sections/problem';
import { Transformation } from '@/app/components/sections/transformation';
import { Methodology } from '@/app/components/sections/methodology';
import { Projects } from '@/app/components/sections/projects';
import AccordionGallery from '@/app/components/ui/accordion-gallery';
import { Community } from '@/app/components/sections/community';
import { SuccessStories } from '@/app/components/sections/success-stories';
import { Numbers } from '@/app/components/sections/numbers';
import { Ecosystem } from '@/app/components/sections/ecosystem';
import { FAQ } from '@/app/components/sections/faq';
import { FinalCTA } from '@/app/components/sections/final-cta';
import { ShapeDivider } from '@/app/components/ui/shape-divider';

const portfolioItems = [
  {
    image: '/accordion-1.png',
    label: 'Landing Pages',
    description: 'Crie páginas de vendas.',
  },
  {
    image: '/accordion-2.png',
    label: 'Lojas virtuais',
    description: 'Construa lojas virtuais completas.',
  },
  {
    image: '/accordion-3.png',
    label: 'Sites Institucionais',
    description: 'Crie sites que posicionam marcas.',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <div className="relative -mt-12">
        <ShapeDivider />
        <Problem />
      </div>
      <Transformation />
      <Methodology />
      <Projects />
      <section className="py-20 bg-color-background overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mb-16">
            <h2 className="text-heading1 font-heading font-bold uppercase tracking-tight text-color-foreground leading-[1.05]">
              Aprenda fazendo, crie soluções e venda{' '}
              <span className="text-green-500">Projetos reais dos nossos alunos</span>
            </h2>
          </div>
          <AccordionGallery items={portfolioItems} />
        </div>
      </section>
      <Community />
      <SuccessStories />
      <Numbers />
      <Ecosystem />
      <FAQ />
      <FinalCTA />
    </main>
  );
}
