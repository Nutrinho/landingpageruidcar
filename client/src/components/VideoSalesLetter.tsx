import { useState, useRef } from 'react';
import { Play, Volume2, VolumeX } from 'lucide-react';
import { motion } from "framer-motion";
import { useTranslation } from 'react-i18next';

interface VideoSalesLetterProps {
  videoUrl?: string;
  thumbnailUrl?: string;
  title?: string;
}

export default function VideoSalesLetter({ 
  videoUrl = "https://samples.com/video/placeholder-video.mp4", // Substitua por URL real
  thumbnailUrl = "/assets/ruidcar_sec1.png", // Substitua por thumbnail real
  title = "Descubra como o RuidCar pode transformar sua oficina"
}: VideoSalesLetterProps) {
  const { t } = useTranslation();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  const handlePlayClick = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };
  
  const handleMuteToggle = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };
  
  return (
    <div className="w-full rounded-xl overflow-hidden shadow-lg relative bg-secondary/5">
      <div className="relative aspect-video">
        {!isPlaying && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10 bg-black/40">
            <h3 className="text-white text-xl md:text-2xl font-bold text-center mb-6 px-6">
              {title}
            </h3>
            <motion.button
              onClick={handlePlayClick}
              className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary flex items-center justify-center shadow-lg"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Play className="h-8 w-8 md:h-10 md:w-10 text-white ml-1" />
            </motion.button>
            <p className="text-white text-sm mt-4">{t('vsl.watch')}</p>
          </div>
        )}
        
        <video 
          ref={videoRef}
          src={videoUrl}
          poster={thumbnailUrl}
          className="w-full h-full object-cover"
          playsInline
          muted={isMuted}
          onEnded={() => setIsPlaying(false)}
        />
        
        {isPlaying && (
          <div className="absolute bottom-4 right-4 flex space-x-3">
            <button 
              onClick={handlePlayClick}
              className="w-10 h-10 rounded-full bg-black/60 flex items-center justify-center text-white"
            >
              {isPlaying ? (
                <span className="h-4 w-4 border-l-2 border-r-2 border-white mx-auto"></span>
              ) : (
                <Play className="h-5 w-5 ml-0.5" />
              )}
            </button>
            
            <button 
              onClick={handleMuteToggle}
              className="w-10 h-10 rounded-full bg-black/60 flex items-center justify-center text-white"
            >
              {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
            </button>
          </div>
        )}
      </div>
      
      {isPlaying && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-700">
          <div 
            className="h-full bg-primary" 
            style={{ 
              width: videoRef.current 
                ? `${(videoRef.current.currentTime / videoRef.current.duration) * 100}%` 
                : '0%' 
            }}
          />
        </div>
      )}
    </div>
  );
}