import { useEffect, useState } from 'react';
import '../styles/premium-landing.css'; // Estilos específicos para a página premium
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useWhatsApp } from '@/hooks/use-whatsapp';
import { MessageCircle } from 'lucide-react';

// Import assets
import logoImage from '../assets/logo.png';
import backgroundMobileImage from '../assets/images/ruidcar-background-mobile.jpg';

export default function PremiumLanding() {
  const { t } = useTranslation();
  const { whatsappInfo } = useWhatsApp();
  const [isContentLoaded, setIsContentLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Effect para controle do dispositivo móvel e detecção de tamanho de tela
  useEffect(() => {
    // Verifica se é um dispositivo móvel
    const checkMobile = () => {
      const userAgent = navigator.userAgent.toLowerCase();
      const isMobileDevice = /android|webos|iphone|ipad|ipod|blackberry|windows phone/i.test(userAgent);
      const isSmallScreen = window.innerWidth < 768;
      
      // Considerar como mobile se for um dispositivo móvel OU se a tela for pequena
      return isMobileDevice || isSmallScreen;
    };
    
    setIsMobile(checkMobile());
    
    // Display content immediately
    setIsContentLoaded(true);
    
    // Listener para redimensionamento de janela
    const handleResize = () => {
      setIsMobile(checkMobile());
    };
    
    // Inicializar detecção e configurar listener
    window.addEventListener('resize', handleResize);
    
    // Cleanup listener
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  
  // A função de iniciar o vídeo manualmente foi removida
  // pois agora estamos usando YouTube para desktop e imagem para mobile

  // Staggered animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.3
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  return (
    <div className="premium-container">
      {/* Video background para melhor compatibilidade com dispositivos móveis */}
      {/* Background para desktop (vídeo YouTube) */}
      {!isMobile && (
        <div className="youtube-background">
          <iframe 
            width="100%" 
            height="100%" 
            src="https://www.youtube.com/embed/NZKot1QLwDM?si=FHhsB_TWa3dDqNqO&controls=0&showinfo=0&rel=0&autoplay=1&mute=1&loop=1&playlist=NZKot1QLwDM&playsinline=1&enablejsapi=1&modestbranding=1" 
            title="Background Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      )}
      
      {/* Background para mobile (imagem estática) */}
      {isMobile && (
        <div className="image-background">
          <img 
            src={backgroundMobileImage}
            alt="RuidCar Equipment"
            className="w-full h-full object-cover"
            style={{ objectFit: 'cover', width: '100%', height: '100%' }}
          />
        </div>
      )}
      
      {/* Overlay to enhance text visibility */}
      <div className="gradient-overlay"></div>
      
      {/* Content overlay */}
      <motion.div 
        className="content-overlay"
        variants={containerVariants}
        initial="hidden"
        animate={isContentLoaded ? "visible" : "hidden"}
      >
        <motion.p 
          className="bible-quote text-lg"
          variants={itemVariants}
        >
          "Clama a mim, e responder-te-ei e anunciar-te-ei coisas grandes e firmes, que não sabes."
        </motion.p>
        
        <motion.p 
          className="bible-reference"
          variants={itemVariants}
        >
          Jeremias 33:3
        </motion.p>
        
        <motion.div 
          className="logo-container"
          variants={itemVariants}
        >
          <img 
            src={logoImage} 
            alt="RuidCar" 
            className="premium-logo" 
          />
        </motion.div>
        
        <motion.p 
          className="premium-subtitle"
          variants={itemVariants}
        >
          {t('premium.subtitle', 'A solução definitiva para diagnóstico automotivo que revoluciona sua oficina com precisão e tecnologia de ponta.')}
        </motion.p>
        
        <motion.div 
          className="buttons-container"
          variants={itemVariants}
        >
          <motion.a 
            href="/home" 
            className="premium-button button-buy"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            data-testid="button-buy"
          >
            {t('premium.buy', 'Quero Investir')}
          </motion.a>
          
          <motion.a 
            href={whatsappInfo.link}
            target="_blank"
            rel="noopener noreferrer"
            className="premium-button button-whatsapp"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            data-testid="button-whatsapp"
          >
            <MessageCircle className="inline-block w-5 h-5 mr-2" />
            Falar no WhatsApp
          </motion.a>
          
          <motion.a 
            href="/encontre"
            className="premium-button button-locate"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            data-testid="button-encontre"
          >
            Localizar oficinas
          </motion.a>
        </motion.div>
      </motion.div>
    </div>
  );
}