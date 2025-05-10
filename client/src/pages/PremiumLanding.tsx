import { useEffect, useRef, useState } from 'react';
import '../styles/premium-landing.css';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

// Import the logo
import logoImage from '../assets/logo.png';

export default function PremiumLanding() {
  const { t } = useTranslation();
  const [isContentLoaded, setIsContentLoaded] = useState(false);
  const youtubePlayerRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    // YouTube embed API
    const loadYouTubeIframeAPI = () => {
      // Display content immediately instead of waiting for video
      setIsContentLoaded(true);
      
      // Load YouTube iframe API
      if (!window.YT) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
      }
    };
    
    loadYouTubeIframeAPI();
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
      {/* YouTube background video */}
      <div className="youtube-background">
        <iframe 
          ref={youtubePlayerRef}
          width="100%" 
          height="100%" 
          src="https://www.youtube.com/embed/NZKot1QLwDM?si=FHhsB_TWa3dDqNqO&controls=0&showinfo=0&rel=0&autoplay=1&loop=1&playlist=NZKot1QLwDM&mute=1&playsinline=1&enablejsapi=1" 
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
        
        {/* Video embed */}
        <motion.div 
          className="video-container"
          variants={itemVariants}
        >
          <div className="premium-video-wrapper">
            <iframe 
              width="560" 
              height="315" 
              src="https://www.youtube.com/embed/NZKot1QLwDM?si=FHhsB_TWa3dDqNqO&controls=1" 
              title="YouTube video player" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              referrerPolicy="strict-origin-when-cross-origin" 
              allowFullScreen
            ></iframe>
          </div>
        </motion.div>
        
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
            href="https://localize.ruidcar.com.br" 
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