import { Button } from "@/components/ui/button";
import { StarBorder } from "@/components/ui/star-border";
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
    <section className="pt-20 pb-20 bg-background relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Título e subtítulo simples */}
        <div className="text-center mb-12">
          <motion.h1 
            className="text-5xl md:text-6xl font-bold text-foreground mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {t('hero.title')}
          </motion.h1>
          <motion.p 
            className="text-xl text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {t('hero.subtitle')}
          </motion.p>
        </div>

        {/* Grid simples - Vídeo + Métricas */}
        <div className="grid md:grid-cols-2 gap-8 mb-10">
          {/* Vídeo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <VideoSalesLetter title="" />
          </motion.div>

          {/* Métricas simples */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold">{t('hero.results.title')}</h3>
            
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-card rounded-lg">
                <p className="text-3xl font-bold text-primary">{t('hero.results.diagnose.value')}</p>
                <p className="text-sm text-muted-foreground mt-1">{t('hero.results.diagnose.label')}</p>
              </div>
              
              <div className="text-center p-4 bg-card rounded-lg">
                <p className="text-3xl font-bold text-primary">{t('hero.results.revenue.value')}</p>
                <p className="text-sm text-muted-foreground mt-1">{t('hero.results.revenue.label')}</p>
              </div>
              
              <div className="text-center p-4 bg-card rounded-lg">
                <p className="text-3xl font-bold text-primary">{t('hero.results.conversion.value')}</p>
                <p className="text-sm text-muted-foreground mt-1">{t('hero.results.conversion.label')}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <Button 
                asChild
                size="lg"
                className="flex-1 text-lg font-bold"
                data-testid="button-cta-demo"
              >
                <a href="/home#contact">{t('hero.cta.demo')}</a>
              </Button>
              
              <Button 
                asChild
                variant="outline"
                size="lg"
                className="flex-1 font-semibold"
                data-testid="button-roi-calculator"
              >
                <a href="#calculator">{t('hero.cta.calculator')}</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}