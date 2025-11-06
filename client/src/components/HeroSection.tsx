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
    <section className="pt-6 pb-16 md:pt-6 md:pb-24 bg-background relative overflow-hidden">
      {/* Frase bíblica no topo */}
      <div className="w-full bg-muted mb-8">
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
            className="text-4xl md:text-5xl font-bold text-foreground leading-tight mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {t('hero.title')}
          </motion.h1>

          <motion.h2 
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto"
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
                <div className="bg-accent text-accent-foreground/90 rounded-full py-1 px-3 text-sm inline-flex items-center shadow-sm">
                  <Award className="w-4 h-4 mr-1 text-primary" />
                  {t('vsl.badges.volkswagen')}
                </div>

                <div className="bg-accent text-accent-foreground/90 rounded-full py-1 px-3 text-sm inline-flex items-center shadow-sm">
                  <CheckCircle className="w-4 h-4 mr-1 text-primary" />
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
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <StarBorder 
                    as="a" 
                    href="/home#contact"
                    className="w-full text-lg font-bold py-4 shadow-2xl hover:shadow-primary/50"
                    variant="premium"
                    data-testid="button-cta-demo"
                  >
                    {t('hero.cta.demo')}
                  </StarBorder>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>

          {/* Benefícios e métricas */}
          <div className="lg:col-span-4">
            <motion.div 
              className="space-y-6 bg-card rounded-xl p-6 shadow-sm border border-border"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.h3 
                className="text-lg font-bold text-card-foreground mb-4"
                variants={itemVariants}
              >
                {t('hero.results.title')}
              </motion.h3>

              <motion.div 
                className="space-y-4"
                variants={itemVariants}
              >
                <div className="border-l-4 border-primary pl-4 py-1">
                  <p className="text-sm text-muted-foreground">{t('hero.results.diagnose.label')}</p>
                  <p className="text-3xl font-bold text-primary">{t('hero.results.diagnose.value')}</p>
                  <p className="text-xs text-muted-foreground">{t('hero.results.diagnose.comparison')}</p>
                </div>

                <div className="border-l-4 border-primary pl-4 py-1">
                  <p className="text-sm text-muted-foreground">{t('hero.results.revenue.label')}</p>
                  <p className="text-3xl font-bold text-primary">{t('hero.results.revenue.value')}</p>
                  <p className="text-xs text-muted-foreground">{t('hero.results.revenue.description')}</p>
                </div>

                <div className="border-l-4 border-primary pl-4 py-1">
                  <p className="text-sm text-muted-foreground">{t('hero.results.conversion.label')}</p>
                  <p className="text-3xl font-bold text-primary">{t('hero.results.conversion.value')}</p>
                  <p className="text-xs text-muted-foreground">{t('hero.results.conversion.description')}</p>
                </div>

                <div className="text-xs text-muted-foreground/80 mt-2 italic">
                  * Este é apenas um tempo estimado com base em atendimentos anteriores e pode variar conforme o caso.
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <StarBorder 
                    as="a" 
                    href="#calculator"
                    className="w-full text-base font-bold"
                    variant="golden"
                    data-testid="button-roi-calculator"
                  >
                    {t('hero.cta.calculator')}
                  </StarBorder>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Botão de demonstração técnica */}
            <div className="mt-4">
              <DemoVideo buttonVariant="compact" />
            </div>
          </div>
        </div>
      </div>
      
      <div className="video-background">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="w-full h-full object-cover"
            style={{ objectFit: 'cover', width: '100%', height: '100%' }}
          >
            <source 
              src="/assets/videos/ruidcar-bg.mp4" 
              type="video/mp4"
            />
          </video>
        </div>
    </section>
  );
}