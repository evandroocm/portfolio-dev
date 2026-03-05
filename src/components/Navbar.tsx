import Link from "next/link";
import { Button } from "./ui/button";
// import { ModeToggle } from "./ModeToggle";

export default async function Navbar() {
  return (
    <div className="sticky top-0 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link
              href="/"
              className="text-xl font-bold text-primary font-mono tracking-wider"
            >
              Evandro Marques
            </Link>
          </div>

          {/* Navbar components */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" className="flex items-center gap-2" asChild>
              <Link href="#hero">
                <span className="hidden lg:inline">Inicio</span>
              </Link>
            </Button>

            <Button variant="ghost" className="flex items-center gap-2" asChild>
              <Link href="#process">
                <span className="hidden lg:inline">Processo</span>
              </Link>
            </Button>

            <Button variant="ghost" className="flex items-center gap-2" asChild>
              <Link href="#services">
                <span className="hidden lg:inline">Serviços</span>
              </Link>
            </Button>

            <Button variant="ghost" className="flex items-center gap-2" asChild>
              <Link href="#about">
                <span className="hidden lg:inline">Sobre</span>
              </Link>
            </Button>

            <Button variant="ghost" className="flex items-center gap-2" asChild>
              <Link href="#cta">
                <span className="hidden lg:inline">Contato</span>
              </Link>
            </Button>
          </div>

          <div className="flex gap-4">
            <Button
              variant="default"
              className="flex items-center gap-2"
              asChild
            >
              <Link href="#cta">
                <span className="hidden lg:inline">Entrar em Contato</span>
              </Link>
            </Button>

            {/* <ModeToggle /> */}
          </div>
        </div>
      </div>
    </div>
  );
}
