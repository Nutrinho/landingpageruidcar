import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/">
              <a className="flex-shrink-0 flex items-center">
                <span className="text-2xl font-bold text-primary">Ruid<span className="text-secondary">Car</span></span>
              </a>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <NavLinks className="text-secondary hover:text-primary font-medium transition-colors" />
            <Button asChild>
              <a href="#contact">Contato</a>
            </Button>
          </div>
          
          <div className="flex md:hidden items-center">
            <button
              type="button"
              className="text-secondary hover:text-primary"
              onClick={toggleMenu}
              aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-white"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <NavLinks className="block px-3 py-2 text-secondary hover:bg-gray-100 rounded-md" />
            <a href="#contact" className="block px-3 py-2 bg-primary text-white rounded-md">
              Contato
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
}

interface NavLinksProps {
  className?: string;
}

function NavLinks({ className }: NavLinksProps) {
  return (
    <>
      <a href="#calculator" className={className}>
        Calculadora ROI
      </a>
      <a href="#pricing" className={className}>
        Preços de Mercado
      </a>
      <a href="#testimonials-gallery" className={className}>
        Depoimentos
      </a>
      <a href="#success" className={className}>
        Casos de Sucesso
      </a>
      <a href="#specifications" className={className}>
        Especificações
      </a>
      <a href="#influencers" className={className}>
        Influenciadores
      </a>
      <Link href="/map">
        <a className={className}>
          Mapa Interativo
        </a>
      </Link>
    </>
  );
}
