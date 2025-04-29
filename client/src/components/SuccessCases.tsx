import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { TrendingUp, User } from "lucide-react";

export default function SuccessCases() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  
  const successCases = [
    {
      name: "Auto Center São Paulo",
      location: "São Paulo, SP",
      testimonial: "Antes do RuidCar, perdíamos horas tentando identificar ruídos. Agora diagnosticamos em minutos e aumentamos nosso faturamento em mais de 180% nos primeiros 3 meses.",
      stats: [
        { label: "Aumento de faturamento", value: "180%" },
        { label: "ROI alcançado em", value: "4 meses" }
      ]
    },
    {
      name: "Blindadora Premium",
      location: "Rio de Janeiro, RJ",
      testimonial: "Criamos um serviço especializado para diagnóstico de ruídos pós-blindagem. Cobramos R$700 por diagnóstico e temos uma agenda cheia. O RuidCar se pagou no primeiro mês.",
      stats: [
        { label: "Valor por diagnóstico", value: "R$ 700,00" },
        { label: "ROI alcançado em", value: "1 mês" }
      ]
    },
    {
      name: "Mecânica Especializada",
      location: "Belo Horizonte, MG",
      testimonial: "Nossa oficina agora é referência em diagnóstico de ruídos. Fazemos em média 25 diagnósticos por mês a R$300 cada. O RuidCar nos colocou em outro patamar no mercado.",
      stats: [
        { label: "Diagnósticos mensais", value: "25" },
        { label: "Faturamento adicional", value: "R$ 7.500,00/mês" }
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="success" className="py-16 bg-gradient-to-br from-neutral-light to-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Casos de Sucesso</h2>
          <p className="section-subtitle">
            Conheça histórias reais de oficinas e centros automotivos que transformaram seu negócio com o RuidCar.
          </p>
        </motion.div>
        
        <div className="relative pb-12">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary/20"></div>
          
          <motion.div 
            className="relative mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-center justify-center">
              <div className="bg-primary text-white font-bold rounded-full h-12 w-12 flex items-center justify-center z-10">
                <TrendingUp className="h-6 w-6" />
              </div>
            </div>
            <div className="mt-6 text-center">
              <h3 className="text-2xl font-bold text-secondary">Faturamento transformado</h3>
              <p className="text-xl text-primary font-bold mt-2">
                Clientes no Brasil faturam mais de R$ 40.000,00 mensais apenas com diagnósticos
              </p>
            </div>
          </motion.div>
          
          {/* Testimonials */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {successCases.map((testimonial, index) => (
              <motion.div 
                key={index}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border border-gray-100"
                variants={itemVariants}
              >
                <div className="flex items-center mb-4">
                  <div className="bg-primary/10 rounded-full h-12 w-12 flex items-center justify-center mr-4">
                    <User className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-secondary">{testimonial.name}</h4>
                    <p className="text-sm text-secondary/70">{testimonial.location}</p>
                  </div>
                </div>
                <p className="text-secondary/80 italic">
                  "{testimonial.testimonial}"
                </p>
                <div className="mt-4 space-y-2">
                  {testimonial.stats.map((stat, statIndex) => (
                    <div key={statIndex} className="flex items-center">
                      <p className="text-sm font-medium text-secondary mr-2">{stat.label}:</p>
                      <p className={`text-sm font-bold ${statIndex === 1 ? 'text-green-500' : 'text-primary'}`}>
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
          
          <motion.div 
            className="mt-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <Button size="lg" asChild>
              <a href="#contact">
                Seja o próximo caso de sucesso
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
