import { motion } from "framer-motion";
import { Clock, BarChart3, Wallet } from "lucide-react";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  
  const features = [
    {
      icon: <Clock className="h-8 w-8 text-primary" />,
      title: "5-30 minutos",
      description: "Diagnósticos rápidos que antes levavam até 60 minutos.*"
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-primary" />,
      title: "+200% no faturamento",
      description: "Aumento médio comprovado em oficinas parceiras."
    },
    {
      icon: <Wallet className="h-8 w-8 text-primary" />,
      title: "Até R$700 por análise",
      description: "Novo serviço especializado de diagnóstico de ruídos."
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
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section className="py-16 bg-background dark:bg-slate-900" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            className="section-title dark:text-white"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            Por que escolher o RuidCar
          </motion.h2>
          <motion.p 
            className="section-subtitle dark:text-gray-300"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Mais rápido. Mais preciso. Mais lucrativo.
          </motion.p>
        </div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index} 
              className="feature-card dark:bg-slate-800 dark:border-slate-700 dark:p-8 dark:rounded-xl text-center"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-primary dark:text-primary-foreground mb-3">{feature.title}</h3>
              <p className="text-base text-secondary/90 dark:text-gray-300">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
        
        {/* Disclaimer */}
        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <p className="text-xs text-muted-foreground italic">
            * Tempo estimado baseado em atendimentos anteriores. Pode variar conforme o caso.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
