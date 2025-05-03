import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { MapPin, Info } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';

export default function LandingPage() {
  const { t } = useTranslation();
  const isMobile = useIsMobile();
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-white to-neutral-50 p-4 sm:p-6 md:p-8">
      <div className="max-w-3xl w-full bg-white rounded-xl shadow-lg overflow-hidden p-6 sm:p-8 md:p-10">
        <motion.div 
          className="flex flex-col items-center text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isImageLoaded ? 1 : 0, y: isImageLoaded ? 0 : 20 }}
          transition={{ duration: 0.5 }}
        >
          {/* Logo */}
          <div className="w-full max-w-[280px] md:max-w-[320px] mb-8">
            <img 
              src="/assets/logo.png" 
              alt="RuidCar Logo" 
              className="w-full h-auto"
              onLoad={() => setIsImageLoaded(true)}
            />
          </div>
          
          {/* Title */}
          <h1 className="text-2xl md:text-3xl font-bold text-secondary mb-10">
            {t('landing.title', 'Como podemos te ajudar hoje?')}
          </h1>
          
          {/* Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
            {/* Find Workshop Option */}
            <a 
              href="https://localize.ruidcar.com.br" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <div className={cn(
                "h-auto p-6 flex flex-col items-center text-center border-2 border-primary",
                "hover:bg-primary/5 transition-all duration-300 rounded-md cursor-pointer",
                "bg-white shadow-sm hover:shadow"
              )}>
                <div className="text-4xl mb-3">🔧</div>
                <div className="flex items-center justify-center mb-2">
                  <MapPin className="w-5 h-5 mr-2 text-primary" />
                  <span className="font-semibold text-lg">
                    {t('landing.findWorkshop', 'Quero localizar uma oficina')}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {t('landing.findWorkshopDescription', 'Encontre a oficina credenciada mais próxima de você')}
                </p>
              </div>
            </a>
            
            {/* More Info Option */}
            <Link href="/home">
              <div className={cn(
                "h-auto p-6 flex flex-col items-center text-center border-2 border-primary",
                "hover:bg-primary/5 transition-all duration-300 rounded-md cursor-pointer",
                "bg-white shadow-sm hover:shadow"
              )}>
                <div className="text-4xl mb-3">ℹ️</div>
                <div className="flex items-center justify-center mb-2">
                  <Info className="w-5 h-5 mr-2 text-primary" />
                  <span className="font-semibold text-lg">
                    {t('landing.moreInfo', 'Quero mais informações sobre o equipamento')}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {t('landing.moreInfoDescription', 'Saiba mais sobre as características e benefícios do RuidCar')}
                </p>
              </div>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}