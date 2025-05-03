import { useState, useEffect } from 'react';
import { Play, X } from 'lucide-react';
import { motion } from "framer-motion";
import { useTranslation } from 'react-i18next';

interface VideoSalesLetterProps {
  videoId?: string;
  thumbnailUrl?: string;
  title?: string;
}

export default function VideoSalesLetter({ 
  videoId = "gMwNsjspTVU", // ID do vídeo do YouTube
  thumbnailUrl = "https://i.ytimg.com/vi/gMwNsjspTVU/maxresdefault.jpg", // Thumbnail do YouTube
  title = "Descubra como o RuidCar pode transformar sua oficina"
}: VideoSalesLetterProps) {
  const { t } = useTranslation();
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Desativar scroll quando o vídeo estiver reproduzindo
  useEffect(() => {
    if (isPlaying) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    
    return () => {
      document.body.style.overflow = '';
    };
  }, [isPlaying]);
  
  const toggleVideo = () => {
    setIsPlaying(!isPlaying);
  };
  
  // Parâmetros mais completos para o iframe do YouTube
  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&controls=1&cc_load_policy=0&disablekb=0&fs=1&iv_load_policy=3&loop=0&playlist=${videoId}&color=white&playsinline=1&vq=hd1080&enablejsapi=1&origin=${window.location.origin}&widget_referrer=${window.location.origin}&showinfo=0&annotation=0&mute=0&start=0&autohide=1`;
  
  return (
    <div className="w-full rounded-xl overflow-hidden shadow-lg relative bg-secondary/5">
      <div className="relative aspect-video">
        {isPlaying ? (
          <div className="relative w-full h-full">
            <div className="absolute top-3 right-3 z-10">
              <button 
                onClick={toggleVideo}
                className="bg-gray-900/70 hover:bg-gray-900 text-white rounded-full p-1.5 transition-colors"
                aria-label="Fechar vídeo"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <iframe 
              src={embedUrl}
              title={title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                border: 'none'
              }}
            ></iframe>
          </div>
        ) : (
          <div 
            className="w-full h-full cursor-pointer"
            onClick={toggleVideo}
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center z-10 bg-black/40">
              <h3 className="text-white text-xl md:text-2xl font-bold text-center mb-6 px-6">
                {title}
              </h3>
              <motion.div
                className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary flex items-center justify-center shadow-lg"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Play className="h-8 w-8 md:h-10 md:w-10 text-white ml-1" />
              </motion.div>
              <p className="text-white text-sm mt-4">{t('vsl.watch')}</p>
            </div>
            <img 
              src={thumbnailUrl}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </div>
    </div>
  );
}