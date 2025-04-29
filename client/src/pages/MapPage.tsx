import { useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { ArrowLeft, MapPin, Search } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

export default function MapPage() {
  // Redirecionar para o site do mapa
  useEffect(() => {
    // Definir um pequeno delay para que a animação seja visível
    const redirectTimer = setTimeout(() => {
      window.location.href = "https://ruidcar.replit.app/";
    }, 3000);
    
    // Limpar o timer se o componente for desmontado
    return () => clearTimeout(redirectTimer);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center text-primary hover:text-primary/80 transition">
              <ArrowLeft className="mr-2 h-5 w-5" />
              Voltar para o site
            </a>
          </Link>
        </div>
      </header>
      
      <main className="flex-grow flex flex-col items-center justify-center px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="w-20 h-20 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center"
            >
              <MapPin className="h-10 w-10 text-primary" />
            </motion.div>
            
            <h1 className="text-3xl font-bold text-secondary mb-4">Mapa Interativo do RuidCar</h1>
            <p className="text-gray-600 mb-6">
              Estamos redirecionando você para o mapa interativo onde você poderá encontrar
              oficinas próximas que utilizam o equipamento RuidCar.
            </p>
            
            <div className="flex items-center justify-center">
              <div className="w-8 h-8 border-t-2 border-b-2 border-primary rounded-full animate-spin"></div>
              <p className="ml-3 text-gray-500">Redirecionando...</p>
            </div>
            
            <div className="mt-8 border-t border-gray-100 pt-6">
              <p className="text-sm text-gray-500 mb-4">
                Se você não for redirecionado automaticamente, clique no botão abaixo:
              </p>
              <Button size="lg" asChild>
                <a 
                  href="https://ruidcar.replit.app/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center"
                >
                  <Search className="mr-2 h-5 w-5" />
                  Acessar o mapa agora
                </a>
              </Button>
            </div>
          </div>
          
          <p className="mt-6 text-sm text-gray-500">
            No mapa interativo, você poderá encontrar oficinas credenciadas que possuem o 
            equipamento RuidCar e oferecem serviços de diagnóstico especializado.
          </p>
        </motion.div>
      </main>
      
      <footer className="bg-white border-t border-gray-100 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} RuidCar - Tecnologia Patenteada para Diagnóstico Automotivo
        </div>
      </footer>
    </div>
  );
}