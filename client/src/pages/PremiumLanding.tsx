import { useEffect, useRef, useState } from 'react';
import '../styles/premium-landing.css';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

// Import the video and logo
import backgroundVideo from '../assets/videos/BELCAR SEM AUDIO.mp4';
import logoImage from '../assets/logo.png';

export default function PremiumLanding() {
  const { t } = useTranslation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  useEffect(() => {
    const videoElement = videoRef.current;
    
    if (videoElement) {
      // Set up video properties when the component mounts
      videoElement.muted = true;
      videoElement.autoplay = true;
      videoElement.loop = true;
      videoElement.playsInline = true;
      
      // Handle video load event
      const handleVideoLoad = () => {
        setIsVideoLoaded(true);
      };
      
      videoElement.addEventListener('loadeddata', handleVideoLoad);
      
      // Force play the video to handle autoplay restrictions
      const playVideo = async () => {
        try {
          await videoElement.play();
        } catch (error) {
          console.error('Error playing video:', error);
        }
      };
      
      playVideo();
      
      return () => {
        videoElement.removeEventListener('loadeddata', handleVideoLoad);
      };
    }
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
      {/* Background video */}
      <video 
        ref={videoRef}
        className="video-background"
        playsInline
        muted
        loop
        autoPlay
      >
        <source src={backgroundVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* Overlay to enhance text visibility */}
      <div className="gradient-overlay"></div>
      
      {/* Content overlay */}
      <motion.div 
        className="content-overlay"
        variants={containerVariants}
        initial="hidden"
        animate={isVideoLoaded ? "visible" : "hidden"}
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