import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { TrendingUp, User, Video, Play, Pause, Loader2, ArrowRight, Award } from "lucide-react";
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
          <h2 className="section-title"></h2>
          <p className="section-subtitle">
          </p>
        </motion.div>

        <div className="relative pb-12">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary/20"></div>

          <motion.div 
            className="relative mb-20"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1 }}
          >
            {/* Título da seção com efeito de destaque */}
            <div className="text-center mb-10">
              <div className="inline-block">
                <h3 className="text-3xl md:text-4xl font-bold text-secondary">
                  <span className="relative inline-block">
                    Retorno sobre Investimento
                    <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary/30 via-primary to-primary/30"></span>
                  </span>
                </h3>
              </div>
            </div>
            
            {/* Card de ROI totalmente redesenhado */}
            <div className="max-w-4xl mx-auto">
              <div className="relative bg-gradient-to-br from-white to-neutral-50 rounded-2xl overflow-hidden shadow-lg border border-gray-100">
                {/* Detalhe visual superior */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/40 via-primary to-primary/40"></div>
                
                {/* Ícone destacado */}
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary text-white rounded-full h-16 w-16 flex items-center justify-center shadow-lg border-4 border-white">
                    <TrendingUp className="h-7 w-7" />
                  </div>
                </div>
                
                {/* Conteúdo principal */}
                <div className="pt-12 p-6 md:p-8">
                  <motion.div 
                    className="text-center mb-10"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                  >
                    <p className="text-xl text-gray-700 mb-6">
                      Nossos clientes recuperam o valor investido em apenas:
                    </p>
                    
                    <div className="inline-block bg-white px-8 py-4 rounded-full shadow-md border border-gray-100 mx-auto">
                      <span className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-orange-500">
                        3 a 6 meses
                      </span>
                    </div>
                  </motion.div>
                  
                  {/* Grid de benefícios */}
                  <motion.div 
                    className="grid md:grid-cols-3 gap-6 mt-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                  >
                    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center">
                      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-50 text-green-600 mb-3">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <h4 className="text-lg font-semibold text-secondary mb-1">Novo Serviço</h4>
                      <p className="text-gray-600 text-sm">Diagnóstico especializado com alto valor agregado</p>
                    </div>
                    
                    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center">
                      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-50 text-blue-600 mb-3">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
                        </svg>
                      </div>
                      <h4 className="text-lg font-semibold text-secondary mb-1">Alta Precisão</h4>
                      <p className="text-gray-600 text-sm">Diagnósticos precisos em apenas 5 minutos</p>
                    </div>
                    
                    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 text-center">
                      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-orange-50 text-orange-600 mb-3">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
                        </svg>
                      </div>
                      <h4 className="text-lg font-semibold text-secondary mb-1">Aumento de Receita</h4>
                      <p className="text-gray-600 text-sm">Crescimento significativo no faturamento mensal</p>
                    </div>
                  </motion.div>
                  
                  {/* CTA */}
                  <motion.div 
                    className="mt-10 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: 0.7 }}
                  >
                    <Button 
                      size="lg" 
                      className="bg-primary hover:bg-primary/90 text-white px-8"
                      asChild
                    >
                      <a href="#calculator">
                        Calcule seu Potencial de Retorno
                      </a>
                    </Button>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Estado de carregamento */}
          {isLoading && (
            <div className="flex flex-col items-center justify-center py-8">
              <Loader2 className="h-8 w-8 text-primary animate-spin mb-4" />
              <p className="text-secondary">Carregando depoimentos...</p>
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
            className="relative mt-20"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1 }}
          >
            {/* Título da seção com efeito de destaque */}
            <div className="text-center mb-10">
              <div className="inline-block">
                <h3 className="text-3xl md:text-4xl font-bold text-secondary">
                  <span className="relative inline-block">
                    Reconhecimento & Homologações
                    <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400/30 via-blue-500 to-blue-400/30"></span>
                  </span>
                </h3>
              </div>
            </div>
            
            {/* Novo design para seção de reconhecimentos */}
            <div className="max-w-4xl mx-auto">
              <div className="relative bg-gradient-to-br from-white to-blue-50 rounded-2xl overflow-hidden shadow-lg border border-gray-100">
                {/* Detalhe visual superior */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400/40 via-blue-500 to-blue-400/40"></div>
                
                {/* Ícone destacado */}
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
                  <div className="bg-blue-500 text-white rounded-full h-16 w-16 flex items-center justify-center shadow-lg border-4 border-white">
                    <Award className="h-7 w-7" />
                  </div>
                </div>
                
                {/* Conteúdo principal */}
                <div className="pt-12 p-6 md:p-8">
                  <motion.div 
                    className="text-center mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                  >
                    <p className="text-xl text-gray-700">
                      O RuidCar é reconhecido e homologado por grandes montadoras e especialistas no setor automotivo.
                    </p>
                  </motion.div>
                  
                  {/* Grid de logos/badges */}
                  <motion.div 
                    className="grid grid-cols-2 md:grid-cols-4 gap-6 my-12"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                  >
                    <div className="flex flex-col items-center">
                      <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-shadow">
                        <svg className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                        </svg>
                      </div>
                      <p className="mt-3 font-semibold text-center">Volkswagen</p>
                      <p className="text-xs text-gray-500 text-center">Homologado</p>
                    </div>
                    
                    <div className="flex flex-col items-center">
                      <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-shadow">
                        <svg className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M19.77 7.23l.01-.01-3.72-3.72L15 4.56l2.11 2.11c-.94.36-1.61 1.26-1.61 2.33 0 1.38 1.12 2.5 2.5 2.5.36 0 .69-.08 1-.21v7.21c0 .55-.45 1-1 1s-1-.45-1-1V14c0-1.1-.9-2-2-2h-1V5c0-1.1-.9-2-2-2H6c-1.1 0-2 .9-2 2v16h10v-7.5h1.5v5c0 1.38 1.12 2.5 2.5 2.5s2.5-1.12 2.5-2.5V9c0-.69-.28-1.32-.73-1.77zM18 10c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zM8 18v-4.5H6L10 6v5h2l-4 7z" />
                        </svg>
                      </div>
                      <p className="mt-3 font-semibold text-center">Auto Esporte</p>
                      <p className="text-xs text-gray-500 text-center">Mídia Especializada</p>
                    </div>
                    
                    <div className="flex flex-col items-center">
                      <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-shadow">
                        <svg className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M13.5 13.48l-4-4L2 16.99l1.5 1.5 6-6.01 4 4L22 6.92l-1.41-1.41z" />
                        </svg>
                      </div>
                      <p className="mt-3 font-semibold text-center">High Torque</p>
                      <p className="text-xs text-gray-500 text-center">+1.3M inscritos</p>
                    </div>
                    
                    <div className="flex flex-col items-center">
                      <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-shadow">
                        <svg className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M9 11.75c-.69 0-1.25.56-1.25 1.25s.56 1.25 1.25 1.25 1.25-.56 1.25-1.25-.56-1.25-1.25-1.25zm6 0c-.69 0-1.25.56-1.25 1.25s.56 1.25 1.25 1.25 1.25-.56 1.25-1.25-.56-1.25-1.25-1.25zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8 0-.29.02-.58.05-.86 2.36-1.05 4.23-2.98 5.21-5.37C11.07 8.33 14.05 10 17.42 10c.78 0 1.53-.09 2.25-.26.21.71.33 1.47.33 2.26 0 4.41-3.59 8-8 8z" />
                        </svg>
                      </div>
                      <p className="mt-3 font-semibold text-center">Tonimek</p>
                      <p className="text-xs text-gray-500 text-center">+650k inscritos</p>
                    </div>
                  </motion.div>
                  
                  {/* CTA */}
                  <motion.div 
                    className="mt-10 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: 0.7 }}
                  >
                    <Button 
                      size="lg" 
                      className="bg-blue-600 hover:bg-blue-700 text-white px-8 group"
                      asChild
                    >
                      <a href="#contact">
                        <span>Fale com nossa equipe</span>
                        <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
                      </a>
                    </Button>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}