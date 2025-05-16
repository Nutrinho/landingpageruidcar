import { useEffect, useRef, useState } from 'react';
import '../styles/premium-landing.css';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

// Import the logo
import logoImage from '../assets/logo.png';

export default function PremiumLanding() {
  const { t } = useTranslation();
  const [isContentLoaded, setIsContentLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const youtubePlayerRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    // Check if device is mobile
    const checkMobile = () => {
      const userAgent = navigator.userAgent.toLowerCase();
      return /android|webos|iphone|ipad|ipod|blackberry|windows phone/i.test(userAgent);
    };
    
    setIsMobile(checkMobile());
    
    // Display content immediately
    setIsContentLoaded(true);
    
    // Load YouTube iframe API
    const loadYouTubeIframeAPI = () => {
      if (!window.YT) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
      }
    };
    
    loadYouTubeIframeAPI();
    
    // Add event listener to handle window resizing
    const handleResize = () => {
      setIsMobile(checkMobile());
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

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
      {/* YouTube background video com diferentes configurações para mobile e desktop */}
      <div className="youtube-background">
        {/* Usado o mesmo iframe para ambos dispositivos, mas com CSS específico 
        para móveis aplicado via media queries */}
        <iframe 
          ref={youtubePlayerRef}
          width="100%" 
          height="100%" 
          src="https://www.youtube.com/embed/NZKot1QLwDM?si=FHhsB_TWa3dDqNqO&controls=0&showinfo=0&rel=0&autoplay=1&mute=1&loop=1&playlist=NZKot1QLwDM&playsinline=1&enablejsapi=1&modestbranding=1" 
          title="Background Video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
      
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
          >
            {t('premium.buy', 'Compre')}
          </motion.a>
          
          <motion.a 
            href="https://www.google.com/maps/d/edit?mid=1ToleaEmY5K-ccDkxsWb7N_U-H9HUDJI&usp=sharing" 
            target="_blank" 
            rel="noopener noreferrer"
            className="premium-button button-locate"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            {t('premium.locate', 'Localize')}
          </motion.a>
        </motion.div>
      </motion.div>
    </div>
  );
}