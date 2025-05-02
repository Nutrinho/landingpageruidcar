import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Play, Award, CheckCircle } from "lucide-react";
import DemoVideo from "@/components/DemoVideo";
import VideoSalesLetter from "@/components/VideoSalesLetter";
import { useTranslation } from "react-i18next";

// Importar a imagem do RuidCar
import ruidcarImg from "@assets/ruidcar_sec1.png";

export default function HeroSection() {
  const { t } = useTranslation();
  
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
    <section className="pt-6 pb-16 md:pt-6 md:pb-24 bg-gradient-to-br from-neutral-light to-white relative overflow-hidden">
      {/* Frase bíblica no topo */}
      <div className="w-full bg-gradient-to-r from-secondary/5 via-secondary/10 to-secondary/5 mb-8">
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
        {/* Cabeçalho principal */}
        <div className="text-center mb-10">
          <motion.h1 
            className="text-4xl md:text-5xl font-bold text-secondary leading-tight mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-orange-500">RUIDCAR:</span> {t('hero.title').split(':')[1]}
          </motion.h1>
          
          <motion.h2 
            className="text-xl md:text-2xl text-secondary/80 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {t('hero.subtitle')}
          </motion.h2>
        </div>
        
        {/* VSL e benefícios */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Vídeo Principal (VSL) */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <VideoSalesLetter 
                title={t('vsl.title')}
              />
              
              {/* Badge "Homologado" */}
              <div className="mt-3 flex items-center justify-start gap-4">
                <div className="bg-blue-50 text-blue-700 rounded-full py-1 px-3 text-sm inline-flex items-center shadow-sm">
                  <Award className="w-4 h-4 mr-1 text-blue-500" />
                  {t('vsl.badges.volkswagen')}
                </div>
                
                <div className="bg-green-50 text-green-700 rounded-full py-1 px-3 text-sm inline-flex items-center shadow-sm">
                  <CheckCircle className="w-4 h-4 mr-1 text-green-500" />
                  {t('vsl.badges.workshops')}
                </div>
              </div>
              
              {/* CTA Principal */}
              <motion.div 
                className="mt-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <Button 
                  size="lg" 
                  className="w-full py-6 text-lg bg-primary hover:bg-primary/90 group relative overflow-hidden"
                  asChild
                >
                  <a href="#contact">
                    <span className="relative z-10">{t('hero.cta.demo')}</span>
                    <span className="absolute bottom-0 left-0 w-full h-1 bg-white/30 group-hover:h-full transition-all duration-300 opacity-30"></span>
                  </a>
                </Button>
              </motion.div>
            </motion.div>
          </div>
          
          {/* Benefícios e métricas */}
          <div className="lg:col-span-4">
            <motion.div 
              className="space-y-6 bg-white rounded-xl p-6 shadow-sm border border-gray-100"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.h3 
                className="text-xl font-bold text-secondary mb-4"
                variants={itemVariants}
              >
                {t('hero.results.title')}
              </motion.h3>
              
              <motion.div 
                className="space-y-4"
                variants={itemVariants}
              >
                <div className="border-l-4 border-primary pl-4 py-1">
                  <p className="text-sm text-secondary">{t('hero.results.diagnose.label')}</p>
                  <p className="text-3xl font-bold text-primary">{t('hero.results.diagnose.value')}</p>
                  <p className="text-xs text-secondary/70">{t('hero.results.diagnose.comparison')}</p>
                </div>
                
                <div className="border-l-4 border-primary pl-4 py-1">
                  <p className="text-sm text-secondary">{t('hero.results.revenue.label')}</p>
                  <p className="text-3xl font-bold text-primary">{t('hero.results.revenue.value')}</p>
                  <p className="text-xs text-secondary/70">{t('hero.results.revenue.description')}</p>
                </div>
                
                <div className="border-l-4 border-primary pl-4 py-1">
                  <p className="text-sm text-secondary">{t('hero.results.conversion.label')}</p>
                  <p className="text-3xl font-bold text-primary">{t('hero.results.conversion.value')}</p>
                  <p className="text-xs text-secondary/70">{t('hero.results.conversion.description')}</p>
                </div>
              </motion.div>
              
              <motion.div
                variants={itemVariants}
              >
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="w-full mt-2 border-primary text-primary hover:bg-primary/10"
                  asChild
                >
                  <a href="#calculator">
                    {t('hero.cta.calculator')}
                  </a>
                </Button>
              </motion.div>
            </motion.div>
            
            {/* Botão de demonstração técnica */}
            <div className="mt-4">
              <DemoVideo buttonVariant="compact" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
