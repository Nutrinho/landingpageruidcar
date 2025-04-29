import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Facebook, Instagram, Youtube, Phone, Mail, MapPin, Globe, ArrowRight, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Footer() {
  const [isBrazil, setIsBrazil] = useState(true);
  const [langSelection, setLangSelection] = useState<'pt' | 'en'>('pt');

  // Simular detecção de país com base no idioma do navegador
  useEffect(() => {
    // Verificar se o idioma do navegador é português
    const userLang = navigator.language || navigator.languages?.[0] || '';
    const fromBrazil = userLang.startsWith('pt') || userLang.includes('BR');
    setIsBrazil(fromBrazil);
    setLangSelection(fromBrazil ? 'pt' : 'en');
  }, []);

  // Dados de contato com base na localização
  const contactInfo = {
    brazil: {
      whatsapp: "(49) 9 9999-2055",
      whatsappLink: "https://wa.me/554999992055",
      email: "comercial@ruidcar.com.br",
      address: "Chapecó, SC - Brasil"
    },
    international: {
      whatsapp: "+55 49 8886-2954",
      whatsappLink: "https://wa.me/5549988862954",
      email: "vendas@ruidcar.com.br",
      address: "Chapecó, SC - Brazil"
    }
  };

  // Configurar informações com base na localização
  const info = isBrazil ? contactInfo.brazil : contactInfo.international;
  
  // Alternar idioma/localização manualmente
  const toggleLocation = () => {
    setIsBrazil(!isBrazil);
    setLangSelection(!isBrazil ? 'pt' : 'en');
  };

  return (
    <footer className="bg-gradient-to-b from-secondary/90 to-secondary text-white">
      {/* Rastro de gradiente na parte superior */}
      <div className="h-1 bg-gradient-to-r from-primary/60 via-primary to-primary/60"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <div>
              <div className="flex items-center mb-4">
                <span className="text-3xl font-bold text-white">Ruid<span className="text-primary">Car</span></span>
                <Badge variant="outline" className="ml-3 border-primary/50 text-primary/90 text-xs px-2">
                  <Award className="h-3 w-3 mr-1" />
                  PATENTEADO
                </Badge>
              </div>
              <p className="text-gray-300 mb-6 text-lg max-w-md">
                Tecnologia inovadora para diagnóstico preciso de ruídos automotivos, transformando o seu negócio.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">
                {langSelection === 'pt' ? 'Fale Conosco' : 'Contact Us'}
              </h3>
              
              <div className="space-y-3">
                <a 
                  href={info.whatsappLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center text-gray-300 hover:text-primary transition-colors group"
                >
                  <div className="bg-primary/10 rounded-full p-2 mr-3 group-hover:bg-primary/20 transition-colors">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <span>WhatsApp: {info.whatsapp}</span>
                </a>
                
                <a 
                  href={`mailto:${info.email}`} 
                  className="flex items-center text-gray-300 hover:text-primary transition-colors group"
                >
                  <div className="bg-primary/10 rounded-full p-2 mr-3 group-hover:bg-primary/20 transition-colors">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <span>E-mail: {info.email}</span>
                </a>
                
                <div className="flex items-center text-gray-300">
                  <div className="bg-primary/10 rounded-full p-2 mr-3">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <span>{info.address}</span>
                </div>
              </div>
            </div>
            
            <div className="pt-4">
              <div className="flex items-center mb-3">
                <Globe className="h-5 w-5 text-gray-400 mr-2" />
                <span className="text-sm text-gray-400">
                  {langSelection === 'pt' ? 'Região atual:' : 'Current region:'} {isBrazil ? 'Brasil 🇧🇷' : 'Internacional 🌎'}
                </span>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                className="text-xs border-gray-700 text-gray-300 hover:bg-gray-800"
                onClick={toggleLocation}
              >
                {langSelection === 'pt' ? 'Alternar para Internacional' : 'Switch to Brazil'}
                <ArrowRight className="h-3 w-3 ml-2" />
              </Button>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-5">
              {langSelection === 'pt' ? 'Produtos' : 'Products'}
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#patented" className="text-gray-300 hover:text-white transition-colors flex items-center">
                  <ArrowRight className="h-3 w-3 mr-2 text-primary" />
                  RuidCar Standard
                </a>
              </li>
              <li>
                <a href="#patented" className="text-gray-300 hover:text-white transition-colors flex items-center">
                  <ArrowRight className="h-3 w-3 mr-2 text-primary" />
                  RuidCar Premium
                </a>
              </li>
              <li>
                <a href="#specifications" className="text-gray-300 hover:text-white transition-colors flex items-center">
                  <ArrowRight className="h-3 w-3 mr-2 text-primary" />
                  {langSelection === 'pt' ? 'Acessórios' : 'Accessories'}
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-white transition-colors flex items-center">
                  <ArrowRight className="h-3 w-3 mr-2 text-primary" />
                  {langSelection === 'pt' ? 'Treinamento' : 'Training'}
                </a>
              </li>
              <li>
                <Link href="/map">
                  <a className="text-gray-300 hover:text-white transition-colors flex items-center">
                    <ArrowRight className="h-3 w-3 mr-2 text-primary" />
                    {langSelection === 'pt' ? 'Mapa Interativo' : 'Interactive Map'}
                  </a>
                </Link>
              </li>
            </ul>
            
            <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mt-8 mb-5">
              {langSelection === 'pt' ? 'Redes Sociais' : 'Social Media'}
            </h3>
            <div className="flex space-x-3">
              <a href="#" className="bg-gray-800 hover:bg-gray-700 p-2 rounded-full transition-colors">
                <span className="sr-only">Facebook</span>
                <Facebook className="h-5 w-5 text-gray-300" />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-gray-700 p-2 rounded-full transition-colors">
                <span className="sr-only">Instagram</span>
                <Instagram className="h-5 w-5 text-gray-300" />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-gray-700 p-2 rounded-full transition-colors">
                <span className="sr-only">YouTube</span>
                <Youtube className="h-5 w-5 text-gray-300" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-5">
              {langSelection === 'pt' ? 'Empresa' : 'Company'}
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors flex items-center">
                  <ArrowRight className="h-3 w-3 mr-2 text-primary" />
                  {langSelection === 'pt' ? 'Sobre nós' : 'About us'}
                </a>
              </li>
              <li>
                <a href="#influencers" className="text-gray-300 hover:text-white transition-colors flex items-center">
                  <ArrowRight className="h-3 w-3 mr-2 text-primary" />
                  {langSelection === 'pt' ? 'Influenciadores' : 'Influencers'}
                </a>
              </li>
              <li>
                <a href="#testimonials-gallery" className="text-gray-300 hover:text-white transition-colors flex items-center">
                  <ArrowRight className="h-3 w-3 mr-2 text-primary" />
                  {langSelection === 'pt' ? 'Depoimentos' : 'Testimonials'}
                </a>
              </li>
              <li>
                <a href="#success" className="text-gray-300 hover:text-white transition-colors flex items-center">
                  <ArrowRight className="h-3 w-3 mr-2 text-primary" />
                  {langSelection === 'pt' ? 'Casos de sucesso' : 'Success cases'}
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-white transition-colors flex items-center">
                  <ArrowRight className="h-3 w-3 mr-2 text-primary" />
                  {langSelection === 'pt' ? 'Contato' : 'Contact'}
                </a>
              </li>
            </ul>
            
            <div className="mt-10 bg-gray-800/50 p-4 rounded-lg border border-gray-700">
              <p className="text-sm text-gray-400">
                {langSelection === 'pt' 
                  ? 'Quer se tornar um revendedor RuidCar?' 
                  : 'Want to become a RuidCar reseller?'}
              </p>
              <Button size="sm" className="mt-3 w-full" asChild>
                <a href="#contact">
                  {langSelection === 'pt' ? 'Entre em contato' : 'Contact us'}
                </a>
              </Button>
            </div>
          </div>
        </div>
        
        <div className="mt-16 border-t border-gray-700/80 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-base text-gray-400">
            &copy; {new Date().getFullYear()} RuidCar. {langSelection === 'pt' ? 'Todos os direitos reservados.' : 'All rights reserved.'}
          </p>
          <div className="mt-4 md:mt-0 flex flex-wrap gap-4 md:gap-6 justify-center">
            <a href="#" className="text-gray-400 hover:text-gray-300 transition-colors text-sm">
              {langSelection === 'pt' ? 'Política de privacidade' : 'Privacy policy'}
            </a>
            <a href="#" className="text-gray-400 hover:text-gray-300 transition-colors text-sm">
              {langSelection === 'pt' ? 'Termos de uso' : 'Terms of use'}
            </a>
            <a href="#" className="text-gray-400 hover:text-gray-300 transition-colors text-sm">
              {langSelection === 'pt' ? 'Garantia' : 'Warranty'}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
