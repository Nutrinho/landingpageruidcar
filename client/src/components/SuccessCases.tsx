import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { TrendingUp, User, Video, Play, Pause, Loader2, ArrowRight } from "lucide-react";
import { Testimonial } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";

interface TestimonialStat {
  label: string;
  value: string;
}

export default function SuccessCases() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const [activeMedia, setActiveMedia] = useState<string | null>(null);
  
  // Buscar depoimentos do banco de dados
  const { data: testimonialsData, isLoading, error } = useQuery<{ testimonials: Testimonial[] }>({
    queryKey: ['/api/testimonials/featured'],
    retry: 1,
  });
  
  // Caso não tenha dados ainda, usar dados padrão
  const fallbackCases = [
    {
      id: 1,
      name: "Maquinho JMX",
      location: "Rio de Janeiro, RJ",
      mediaType: "video",
      mediaUrl: "/assets/deposimento-maquinho.mp4",
      testimonial: "O equipamento RuidCar é revolucionário para nossa oficina. Conseguimos diagnosticar problemas complexos em minutos, o que antes levava horas de trabalho.",
      statsJson: JSON.stringify([
        { label: "Aumento de faturamento", value: "195%" },
        { label: "ROI alcançado em", value: "3 meses" }
      ])
    },
    {
      id: 2,
      name: "Juninho Concept",
      location: "São Paulo, SP",
      mediaType: "video",
      mediaUrl: "/assets/deposimento-juninho.mp4",
      testimonial: "O RuidCar se tornou indispensável no nosso dia a dia. Nos permitiu criar um serviço exclusivo de diagnóstico que os clientes valorizam muito.",
      statsJson: JSON.stringify([
        { label: "Valor por diagnóstico", value: "R$ 800,00" },
        { label: "ROI alcançado em", value: "1 mês" }
      ])
    },
    {
      id: 3,
      name: "Erasmo - Especialista em Suspensão",
      location: "Belo Horizonte, MG",
      mediaType: "audio",
      mediaUrl: "/assets/depoismento-erasmo.mp3",
      testimonial: "O RuidCar mudou completamente nossa forma de trabalhar. Diagnósticos mais rápidos, precisos e com menos retrabalho. Nossa oficina virou referência na região.",
      statsJson: JSON.stringify([
        { label: "Diagnósticos mensais", value: "30+" },
        { label: "Faturamento adicional", value: "R$ 9.000,00/mês" }
      ])
    }
  ];

  // Determinar os depoimentos a serem exibidos
  const testimonials = testimonialsData?.testimonials || fallbackCases;

  const toggleMedia = (mediaUrl: string) => {
    if (activeMedia === mediaUrl) {
      setActiveMedia(null);
    } else {
      setActiveMedia(mediaUrl);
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

  const renderTestimonialStats = (statsJson: string | null) => {
    if (!statsJson) return null;
    
    try {
      const stats = JSON.parse(statsJson) as TestimonialStat[];
      if (!Array.isArray(stats)) return null;
      
      return (
        <div className="mt-4 space-y-2">
          {stats.map((stat, statIndex) => (
            <div key={statIndex} className="flex items-center">
              <p className="text-sm font-medium text-secondary mr-2">{stat.label}:</p>
              <p className={`text-sm font-bold ${statIndex === 1 ? 'text-green-500' : 'text-primary'}`}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      );
    } catch (e) {
      return null;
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
          <h2 className="section-title">Casos de Sucesso</h2>
          <p className="section-subtitle">
            Resultados reais de clientes que utilizam o RuidCar.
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
              <h3 className="text-2xl font-bold text-secondary">Retorno sobre Investimento</h3>
              <p className="mt-2 max-w-2xl mx-auto text-gray-600">
                Nossos clientes recuperam o valor investido em média entre <span className="font-bold text-primary">3 a 6 meses</span>, com 
                aumento significativo no faturamento mensal através de diagnósticos especializados.
              </p>
            </div>
          </motion.div>
          
          {/* Estado de carregamento */}
          {isLoading && (
            <div className="flex flex-col items-center justify-center py-8">
              <Loader2 className="h-8 w-8 text-primary animate-spin mb-4" />
              <p className="text-secondary">Carregando depoimentos...</p>
            </div>
          )}

          {/* Estado de erro */}
          {error && (
            <div className="text-center py-8">
              <p className="text-red-500 mb-2">Erro ao carregar depoimentos</p>
              <Button onClick={() => window.location.reload()} variant="outline">
                Tentar novamente
              </Button>
            </div>
          )}
          
          {/* Testimonials */}
          {!isLoading && !error && (
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8"
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              {testimonials && testimonials.map((testimonial) => (
                <motion.div 
                  key={testimonial.id}
                  className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border border-gray-100"
                  variants={itemVariants}
                >
                  <div className="flex items-center mb-4">
                    <div className="bg-primary/10 rounded-full h-12 w-12 flex items-center justify-center mr-4">
                      {testimonial.mediaType === 'video' ? (
                        <Video className="h-6 w-6 text-primary" />
                      ) : testimonial.mediaType === 'audio' ? (
                        <Play className="h-6 w-6 text-primary" />
                      ) : (
                        <User className="h-6 w-6 text-primary" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-semibold text-secondary">{testimonial.name}</h4>
                      <p className="text-sm text-secondary/70">{testimonial.location}</p>
                    </div>
                  </div>
                  
                  {testimonial.mediaType === 'video' && testimonial.mediaUrl && (
                    <div className="mb-4 relative rounded-lg overflow-hidden bg-gray-100 aspect-video cursor-pointer" 
                         onClick={() => toggleMedia(testimonial.mediaUrl || '')}>
                      {activeMedia === testimonial.mediaUrl ? (
                        <video 
                          src={testimonial.mediaUrl} 
                          className="w-full h-full object-cover" 
                          controls 
                          autoPlay 
                        />
                      ) : (
                        <>
                          <div className="absolute inset-0 flex items-center justify-center z-10">
                            <div className="h-12 w-12 rounded-full bg-primary/90 flex items-center justify-center">
                              <Play className="h-6 w-6 text-white" />
                            </div>
                          </div>
                          <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                            <p className="text-white text-center p-4">Clique para ver o depoimento</p>
                          </div>
                        </>
                      )}
                    </div>
                  )}
                  
                  {testimonial.mediaType === 'audio' && testimonial.mediaUrl && (
                    <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                      {activeMedia === testimonial.mediaUrl ? (
                        <audio 
                          src={testimonial.mediaUrl} 
                          className="w-full" 
                          controls 
                          autoPlay
                        />
                      ) : (
                        <div className="flex items-center space-x-2">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="h-8 w-8 p-0 rounded-full"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleMedia(testimonial.mediaUrl || '');
                            }}
                          >
                            <Play className="h-4 w-4" />
                          </Button>
                          <span className="text-sm text-secondary/70">Ouvir depoimento em áudio</span>
                        </div>
                      )}
                    </div>
                  )}
                  
                  <p className="text-secondary/80 italic">
                    "{testimonial.testimonial}"
                  </p>
                  
                  {renderTestimonialStats(typeof testimonial.statsJson === 'string' ? testimonial.statsJson : null)}
                </motion.div>
              ))}
            </motion.div>
          )}
          
          <motion.div 
            className="mt-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <div className="bg-gray-50 rounded-xl py-6 px-8 shadow-sm border border-gray-100">
              <h3 className="text-xl font-semibold text-secondary mb-2">Reconhecimento & Homologações</h3>
              <p className="text-gray-600 mb-4">
                O RuidCar é reconhecido e homologado por grandes montadoras e especialistas no setor automotivo.
              </p>
              <div className="flex justify-center gap-4">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="gap-2"
                  asChild
                >
                  <a href="#contact">
                    <span>Fale com nossa equipe</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
