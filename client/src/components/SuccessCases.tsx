import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { TrendingUp, User, Video, Play, Pause } from "lucide-react";

export default function SuccessCases() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  
  const successCases = [
    {
      name: "Maquinho JMX",
      location: "Rio de Janeiro, RJ",
      type: "video",
      videoId: "maquinho",
      thumbnailUrl: "/assets/maquinho-thumbnail.jpg",
      testimonial: "O equipamento RuidCar é revolucionário para nossa oficina. Conseguimos diagnosticar problemas complexos em minutos, o que antes levava horas de trabalho.",
      stats: [
        { label: "Aumento de faturamento", value: "195%" },
        { label: "ROI alcançado em", value: "3 meses" }
      ]
    },
    {
      name: "Juninho Concept",
      location: "São Paulo, SP",
      type: "video",
      videoId: "juninho",
      thumbnailUrl: "/assets/juninho-thumbnail.jpg",
      testimonial: "O RuidCar se tornou indispensável no nosso dia a dia. Nos permitiu criar um serviço exclusivo de diagnóstico que os clientes valorizam muito.",
      stats: [
        { label: "Valor por diagnóstico", value: "R$ 800,00" },
        { label: "ROI alcançado em", value: "1 mês" }
      ]
    },
    {
      name: "Erasmo - Especialista em Suspensão",
      location: "Belo Horizonte, MG",
      type: "audio",
      audioId: "erasmo",
      testimonial: "O RuidCar mudou completamente nossa forma de trabalhar. Diagnósticos mais rápidos, precisos e com menos retrabalho. Nossa oficina virou referência na região.",
      stats: [
        { label: "Diagnósticos mensais", value: "30+" },
        { label: "Faturamento adicional", value: "R$ 9.000,00/mês" }
      ]
    }
  ];

  const playVideo = (videoId: string) => {
    if (activeVideo === videoId) {
      setActiveVideo(null);
    } else {
      setActiveVideo(videoId);
    }
  };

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
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="success" className="py-16 bg-gradient-to-br from-gray-50 to-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Depoimentos Reais</h2>
          <p className="section-subtitle">
            Conheça histórias reais de profissionais que transformaram seu negócio com o RuidCar.
          </p>
        </motion.div>
        
        <div className="relative pb-12">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary/20"></div>
          
          <motion.div 
            className="relative mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-center justify-center">
              <div className="bg-primary text-white font-bold rounded-full h-12 w-12 flex items-center justify-center z-10">
                <TrendingUp className="h-6 w-6" />
              </div>
            </div>
            <div className="mt-6 text-center">
              <h3 className="text-2xl font-bold text-secondary">Faturamento transformado</h3>
              <p className="text-xl text-primary font-bold mt-2">
                Clientes no Brasil faturam mais de R$ 40.000,00 mensais apenas com diagnósticos
              </p>
            </div>
          </motion.div>
          
          {/* Testimonials */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {successCases.map((testimonial, index) => (
              <motion.div 
                key={index}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border border-gray-100"
                variants={itemVariants}
              >
                <div className="flex items-center mb-4">
                  <div className="bg-primary/10 rounded-full h-12 w-12 flex items-center justify-center mr-4">
                    {testimonial.type === 'video' ? (
                      <Video className="h-6 w-6 text-primary" />
                    ) : (
                      <User className="h-6 w-6 text-primary" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-semibold text-secondary">{testimonial.name}</h4>
                    <p className="text-sm text-secondary/70">{testimonial.location}</p>
                  </div>
                </div>
                
                {testimonial.type === 'video' && (
                  <div className="mb-4 relative rounded-lg overflow-hidden bg-gray-100 aspect-video cursor-pointer" 
                       onClick={() => testimonial.videoId && playVideo(testimonial.videoId)}>
                    {activeVideo === testimonial.videoId ? (
                      <div className="absolute inset-0 bg-black flex items-center justify-center">
                        <Pause className="h-12 w-12 text-white opacity-70 hover:opacity-100 transition-opacity" />
                      </div>
                    ) : (
                      <>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="h-12 w-12 rounded-full bg-primary/90 flex items-center justify-center">
                            <Play className="h-6 w-6 text-white" />
                          </div>
                        </div>
                        <div className="w-full h-full bg-gray-800">
                          <p className="text-white text-center p-4">Clique para ver o depoimento</p>
                        </div>
                      </>
                    )}
                  </div>
                )}
                
                {testimonial.type === 'audio' && (
                  <div className="mb-4 p-3 bg-gray-50 rounded-lg flex items-center space-x-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="h-8 w-8 p-0 rounded-full"
                      onClick={() => testimonial.audioId && playVideo(testimonial.audioId)}
                    >
                      {activeVideo === testimonial.audioId ? (
                        <Pause className="h-4 w-4" />
                      ) : (
                        <Play className="h-4 w-4" />
                      )}
                    </Button>
                    <span className="text-sm text-secondary/70">Depoimento em áudio</span>
                  </div>
                )}
                
                <p className="text-secondary/80 italic">
                  "{testimonial.testimonial}"
                </p>
                <div className="mt-4 space-y-2">
                  {testimonial.stats.map((stat, statIndex) => (
                    <div key={statIndex} className="flex items-center">
                      <p className="text-sm font-medium text-secondary mr-2">{stat.label}:</p>
                      <p className={`text-sm font-bold ${statIndex === 1 ? 'text-green-500' : 'text-primary'}`}>
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
          
          <motion.div 
            className="mt-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <Button size="lg" asChild>
              <a href="#contact">
                Seja o próximo caso de sucesso
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
