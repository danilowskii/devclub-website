import Image from 'next/image';
import Link from 'next/link';
import { Button } from "@/app/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/app/components/ui/popover";

const navigationLinks = [
  
  { href: "/metodologia", label: "Metodologia" },
  { href: "/comunidade", label: "Comunidade" },
  { href: "/sucesso", label: "Sucesso" },
  { href: "/sobre", label: "Sobre" },
];

export const Navbar = () => {
  return (
    <header className="fixed bg-white/2 top-0 left-0 w-full z-50 border-b-[1px] border-white/10 px-4 md:px-30 bg-color-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-20 items-center justify-between gap-4">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center">
          <Image src="/devclub-logo.png" alt="DevClub" width={35} height={10} className="object-contain" />
        </Link>

        {/* Center: Navigation links (Desktop) */}
        

        {/* Right: CTA (Desktop) */}
        <div className="hidden md:flex items-center gap-4">
          <nav className="hidden md:flex items-center gap-1">
          {navigationLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-white/80 hover:text-black font-sans transition-colors duration-200 ease-in hover:bg-white/90 px-3 py-1 rounded-full"
            >
              {link.label}
            </Link>
          ))}
        </nav>
          <Button asChild variant="cta" size="sm">
            <a href="#">Começar Agora <span className='inline-block font-bold ml-2 transform rotate-45 group-hover:rotate-20 group-hover:translate-x-0.5 transition-all duration-300'>↗</span></a>
          </Button>
        </div>

        {/* Mobile menu trigger */}
        <div className="md:hidden">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant='ghost' size="icon" className="text-white">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-screen bg-black/95 border-x-0 border-t-0 border-b-white p-6">
              <nav className="flex flex-col gap-4">
                {navigationLinks.map((link) => (
                  <Link key={link.label} href={link.href} className="text-white text-lg font-sans">
                    {link.label}
                  </Link>
                ))}
                <Button asChild variant="cta" size="sm" className="w-full">
                  <a href="#">Começar Agora</a>
                </Button>
              </nav>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </header>
  );
};
