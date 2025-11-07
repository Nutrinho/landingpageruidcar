import { motion } from "framer-motion";
import { Clock, BarChart3, Wallet } from "lucide-react";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  
  const features = [
    {
      icon: <Clock className="h-6 w-6 text-primary" />,
      title: "Diagnósticos mais rápidos",
      description: "Reduza para 5 a 30 minutos diagnósticos que levavam até 60 minutos pelos métodos tradicionais. Obs: este é apenas um tempo estimado com base em atendimentos anteriores e pode variar conforme o caso."
    },
    {
      icon: <BarChart3 className="h-6 w-6 text-primary" />,
      title: "Aumento comprovado de receita",
      description: "Oficinas parceiras registram aumento médio de 200% no faturamento após implementação."
    },
    {
      icon: <Wallet className="h-6 w-6 text-primary" />,
      title: "Novo fluxo de receita",
      description: "Crie um serviço especializado de diagnóstico cobrando até R$700 por análise."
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
            Por que o RuidCar revoluciona sua oficina
          </motion.h2>
          <motion.p 
            className="section-subtitle dark:text-gray-300"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Diagnósticos mais rápidos e mais precisos que aumentam sua produtividade e transformam problemas complexos em oportunidades de negócio.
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
              className="feature-card dark:bg-slate-800 dark:border-slate-700 dark:p-6 dark:rounded-xl"
              variants={itemVariants}
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-secondary dark:text-white mb-2">{feature.title}</h3>
              <p className="text-secondary/80 dark:text-gray-300">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
