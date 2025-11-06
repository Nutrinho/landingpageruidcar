import { motion } from "framer-motion";
import { Target, Zap, Smile, CheckCircle, Shield, GraduationCap } from "lucide-react";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { useTranslation } from "react-i18next";

export default function FeaturesSection() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  
  const features = [
    {
      icon: <Target className="h-10 w-10" />,
      key: "precision"
    },
    {
      icon: <Zap className="h-10 w-10" />,
      key: "speed"
    },
    {
      icon: <Smile className="h-10 w-10" />,
      key: "easy"
    },
    {
      icon: <CheckCircle className="h-10 w-10" />,
      key: "reliable"
    },
    {
      icon: <Shield className="h-10 w-10" />,
      key: "warranty"
    },
    {
      icon: <GraduationCap className="h-10 w-10" />,
      key: "training"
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
    <section className="py-12 bg-muted/30" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <motion.h2 
            className="text-3xl font-bold"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
          >
            {t('features.title')}
          </motion.h2>
        </div>
        
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {features.map((feature) => (
            <motion.div 
              key={feature.key} 
              className="text-center p-4 bg-card rounded-lg hover:shadow-md transition-shadow"
              variants={itemVariants}
            >
              <div className="text-primary mb-3 flex justify-center">
                {feature.icon}
              </div>
              <h3 className="text-sm font-bold mb-1">{t(`features.items.${feature.key}.title`)}</h3>
              <p className="text-xs text-muted-foreground">
                {t(`features.items.${feature.key}.description`)}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
