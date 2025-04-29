import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle } from "lucide-react";

export default function TechnicalSpecs() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  
  const componentsData = [
    {
      label: "Osciladoras",
      description: "Sistema patenteado para reprodução de vibrações veiculares"
    },
    {
      label: "Cavaletes de Apoio",
      description: "Suporte para veículos de até 3.000 kg com ajuste de altura"
    },
    {
      label: "Painel Elétrico",
      description: "Controle digital com interface intuitiva para ajustes precisos"
    }
  ];
  
  const advantagesData = [
    "Diagnóstico ultrarrápido em apenas 5 minutos",
    "Compatível com todos os modelos de veículos do mercado",
    "Sistema exclusivo que identifica a origem exata do ruído",
    "Treinamento e suporte técnico incluídos"
  ];

  return (
    <section id="specifications" className="py-16 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Especificações Técnicas</h2>
          <p className="section-subtitle">
            Conheça os detalhes técnicos do equipamento RuidCar que o torna único no mercado.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <motion.div 
            className="bg-neutral-light rounded-xl overflow-hidden"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative pb-[75%]">
              <img 
                src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80" 
                alt="Equipamento RuidCar" 
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white rounded-lg p-3 text-center">
                  <p className="text-sm text-secondary">Capacidade</p>
                  <p className="text-lg font-bold text-primary">3.000 kg</p>
                </div>
                <div className="bg-white rounded-lg p-3 text-center">
                  <p className="text-sm text-secondary">Diagnóstico</p>
                  <p className="text-lg font-bold text-primary">5 min</p>
                </div>
                <div className="bg-white rounded-lg p-3 text-center">
                  <p className="text-sm text-secondary">Precisão</p>
                  <p className="text-lg font-bold text-primary">99%</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-xl font-semibold text-secondary mb-4">Componentes Principais</h3>
              <ul className="space-y-3">
                {componentsData.map((component, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span className="text-secondary/80">
                      <span className="font-medium text-secondary">{component.label}:</span> {component.description}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-xl font-semibold text-secondary mb-4">Vantagens Exclusivas</h3>
              <ul className="space-y-3">
                {advantagesData.map((advantage, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary mr-2 mt-0.5" />
                    <span className="text-secondary/80">
                      {advantage}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
