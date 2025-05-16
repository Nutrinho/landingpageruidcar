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
  
  // Effect específico para controle de vídeo
  useEffect(() => {
    if (!videoElement) return;
    
    // Forçar play no vídeo
    const playVideo = () => {
      if (videoElement) {
        const playPromise = videoElement.play();
        
        if (playPromise !== undefined) {
          playPromise.then(() => {
            console.log('Vídeo iniciado com sucesso');
          }).catch(error => {
            console.log('Reprodução automática impedida:', error);
            
            // Adicionar evento para iniciar o vídeo ao toque na tela
            const playVideoOnInteraction = () => {
              videoElement.play()
                .then(() => console.log('Vídeo iniciado por interação'))
                .catch(e => console.log('Falha ao iniciar vídeo:', e));
              
              // Remover ouvintes após a primeira interação
              document.removeEventListener('touchstart', playVideoOnInteraction);
              document.removeEventListener('click', playVideoOnInteraction);
            };
            
            document.addEventListener('touchstart', playVideoOnInteraction);
            document.addEventListener('click', playVideoOnInteraction);
          });
        }
      }
    };
    
    // Tentar reproduzir várias vezes para garantir a execução
    playVideo();
    const timer1 = setTimeout(playVideo, 500);
    const timer2 = setTimeout(playVideo, 1000);
    const timer3 = setTimeout(playVideo, 2000);
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [videoElement]);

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
          autoPlay={true}
          muted={true}
          loop={true}
          playsInline={true}
          preload="auto"
          src={backgroundVideo}
          className="w-full h-full object-cover"
          style={{ objectFit: 'cover', width: '100%', height: '100%' }}
          x-webkit-airplay="allow"
          x5-playsinline="true"
          webkit-playsinline="true"
          data-wf-ignore="true"
        ></video>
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