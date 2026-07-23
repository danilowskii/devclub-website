import { Hero } from '@/app/components/sections/hero';
import { Problem } from '@/app/components/sections/problem';
import { ShapeDivider } from '@/app/components/ui/shape-divider';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <div className="relative -mt-12">
        <ShapeDivider />
        <Problem />
      </div>
      
      {/* Add other sections as defined in 15-home-sections.md */}
    </main>
  );
}
