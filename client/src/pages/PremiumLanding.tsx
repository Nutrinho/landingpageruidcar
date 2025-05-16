import { useEffect, useState } from 'react';
import '../styles/premium-landing.css'; // Estilos específicos para a página premium
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

// Import assets
import logoImage from '../assets/logo.png';
import backgroundVideo from '../assets/videos/ruidcar-bg.mp4';

export default function PremiumLanding() {
  const { t } = useTranslation();
  const [isContentLoaded, setIsContentLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [videoElement, setVideoElement] = useState<HTMLVideoElement | null>(null);
  const [videoStarted, setVideoStarted] = useState(false);

  // Effect para controle do dispositivo móvel
  useEffect(() => {
    // Check if device is mobile
    const checkMobile = () => {
      const userAgent = navigator.userAgent.toLowerCase();
      return /android|webos|iphone|ipad|ipod|blackberry|windows phone/i.test(userAgent);
    };
    
    setIsMobile(checkMobile());
    
    // Display content immediately
    setIsContentLoaded(true);
    
    // Add event listener to handle window resizing
    const handleResize = () => {
      setIsMobile(checkMobile());
    };
    
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  
  // Função para iniciar o vídeo manualmente
  const handleStartVideo = () => {
    if (videoElement) {
      videoElement.play()
        .then(() => {
          console.log('Vídeo iniciado manualmente com sucesso');
          setVideoStarted(true);
        })
        .catch(e => {
          console.log('Falha ao iniciar vídeo manualmente:', e);
          // Se falhar, pelo menos escondemos a camada de clique
          setVideoStarted(true);
        });
    } else {
      // Mesmo sem vídeo, permitimos o acesso ao conteúdo
      setVideoStarted(true);
    }
  };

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
      <div className="video-background">
        <video
          ref={el => setVideoElement(el)}
          autoPlay={false}
          muted={true}
          loop={true}
          playsInline={true}
          preload="auto"
          src={backgroundVideo}
          className="w-full h-full object-cover"
          style={{ objectFit: 'cover', width: '100%', height: '100%' }}
        ></video>
        
        {/* Overlay com botão de play para dispositivos móveis */}
        {!videoStarted && (
          <div 
            className="video-start-overlay"
            onClick={handleStartVideo}
          >
            <div className="video-start-button">
              <svg viewBox="0 0 24 24" width="64" height="64" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polygon points="10 8 16 12 10 16 10 8"></polygon>
              </svg>
              <p className="video-start-text">Toque para prosseguir →</p>
            </div>
          </div>
        )}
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