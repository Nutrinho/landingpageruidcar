import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Play, Award } from "lucide-react";
import DemoVideo from "@/components/DemoVideo";

// Importar a imagem do RuidCar
import ruidcarImg from "@assets/ruidcar_sec1.png";

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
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
    <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-br from-neutral-light to-white relative overflow-hidden">
      {/* Frase bíblica no topo */}
      <div className="w-full bg-gradient-to-r from-secondary/5 via-secondary/10 to-secondary/5 mb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-center">
            <p className="text-secondary/80 italic text-sm font-serif">
              "Clama a mim, e responder-te-ei e anunciar-te-ei coisas grandes e firmes, que não sabes."
            </p>
            <p className="text-primary font-medium text-xs">
              Jeremias 33:3
            </p>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1 
              className="text-4xl md:text-5xl font-bold text-secondary leading-tight"
              variants={itemVariants}
            >
              Transforme sua oficina com o <span className="text-primary">RuidCar</span>
            </motion.h1>
            
            <motion.h2 
              className="text-xl md:text-2xl text-secondary opacity-80"
              variants={itemVariants}
            >
              A tecnologia que já aumentou o faturamento de oficinas em mais de <span className="font-bold text-primary">200%</span>
            </motion.h2>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 pt-4"
              variants={itemVariants}
            >
              <Button size="lg" asChild>
                <a href="#calculator">
                  Calcule seu potencial de faturamento
                </a>
              </Button>
              
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white" asChild>
                <a href="#contact">
                  Solicite uma demonstração
                </a>
              </Button>
            </motion.div>
            
            <motion.div 
              className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-8"
              variants={itemVariants}
            >
              <div className="card-stats">
                <p className="text-sm text-secondary">Diagnósticos em</p>
                <p className="text-2xl font-bold text-primary">5 min</p>
              </div>
              
              <div className="card-stats">
                <p className="text-sm text-secondary">Aumento de</p>
                <p className="text-2xl font-bold text-primary">200%</p>
                <p className="text-xs text-secondary">no faturamento</p>
              </div>
              
              <div className="card-stats">
                <p className="text-sm text-secondary">Taxa de conversão</p>
                <p className="text-2xl font-bold text-primary">90%</p>
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="relative rounded-xl overflow-hidden shadow-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <img 
              src={ruidcarImg} 
              alt="Equipamento RuidCar em uso" 
              className="w-full h-auto rounded-xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end">
              <div className="p-6 flex flex-col space-y-3">
                {/* Badge para equipamento homologado */}
                <div className="bg-blue-50 text-blue-700 rounded-full py-1 px-3 text-sm inline-flex items-center self-start shadow-lg">
                  <Award className="w-4 h-4 mr-1 text-blue-500" />
                  Homologado pela Volkswagen
                </div>
                
                {/* Botão de demonstração que abre o popup */}
                <DemoVideo />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
