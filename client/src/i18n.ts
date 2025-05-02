import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Recursos de tradução
const resources = {
  // Português do Brasil
  'pt-BR': {
    translation: {
      // Componentes de navegação
      nav: {
        home: 'Início',
        about: 'Sobre',
        features: 'Funcionalidades',
        roi: 'Retorno',
        specs: 'Especificações',
        testimonials: 'Depoimentos',
        contact: 'Contato',
      },
      
      // Seção Hero
      hero: {
        title: 'RuidCar: A Tecnologia Patenteada que Dobra o Faturamento da Sua Oficina',
        subtitle: 'Diagnósticos precisos em 5 minutos e um novo serviço altamente lucrativo para sua oficina',
        cta: {
          demo: 'Agende sua Demonstração Gratuita Agora!',
          calculator: 'Calcule seu Potencial de Faturamento',
        },
        results: {
          title: 'Resultados comprovados:',
          diagnose: {
            label: 'Diagnósticos em apenas',
            value: '5 minutos',
            comparison: 'contra 2+ horas no método tradicional',
          },
          revenue: {
            label: 'Aumento médio de',
            value: '200%',
            description: 'no faturamento mensal das oficinas',
          },
          conversion: {
            label: 'Taxa de conversão',
            value: '90%',
            description: 'dos diagnósticos viram serviços',
          },
        },
        watch_demo: 'Demonstração técnica do RuidCar',
      },
      
      // Demonstração de vídeo
      demo: {
        watch: 'Assista à Demonstração',
        approved_by: 'Homologado pela',
        title: 'RuidCar - Tecnologia Homologada',
        description: 'Assista à demonstração do RuidCar, o único equipamento de diagnóstico de ruídos automotivos com tecnologia patenteada e homologado pela Volkswagen.',
      },

      // VSL (Video Sales Letter)
      vsl: {
        title: 'Descubra como o RuidCar revoluciona diagnósticos automotivos',
        watch: 'Assista ao vídeo de apresentação',
        badges: {
          volkswagen: 'Homologado pela Volkswagen',
          workshops: '+200 oficinas atendidas',
        },
      },
      
      // Seção de funcionalidades
      features: {
        title: 'Funcionalidades Exclusivas',
        subtitle: 'Tecnologia patenteada para diagnóstico de ruídos automotivos',
        items: {
          precision: {
            title: 'Precisão Incomparável',
            description: 'Identifica com exatidão a origem dos ruídos, eliminando as suposições',
          },
          speed: {
            title: 'Diagnósticos Rápidos',
            description: 'Finalize diagnósticos em 5 minutos que normalmente levariam horas',
          },
          easy: {
            title: 'Fácil de Usar',
            description: 'Interface intuitiva que não exige conhecimentos técnicos avançados',
          },
          reliable: {
            title: 'Resultados Confiáveis',
            description: '99% de precisão nos diagnósticos realizados',
          },
          warranty: {
            title: '1 Ano de Garantia',
            description: 'Suporte técnico e garantia total no equipamento',
          },
          training: {
            title: 'Treinamento Incluído',
            description: 'Capacitação completa para sua equipe utilizar o equipamento',
          },
        },
      },
      
      // Seção de ROI
      roi: {
        title: 'Retorno sobre Investimento',
        description: 'Nossas oficinas parceiras recuperam o investimento rapidamente e expandem seus negócios com um serviço exclusivo de diagnóstico de ruídos.',
        benefits: {
          time: 'Diagnósticos em <strong>5 minutos</strong> vs. 2+ horas no método tradicional',
          revenue: 'Aumento médio de <strong>200%</strong> no faturamento de diagnósticos',
          conversion: 'Taxa de conversão de <strong>90%</strong> para serviços adicionais',
        },
        cta: 'Calcule seu Potencial de Retorno',
        recovery: {
          title: 'Nossos clientes recuperam o valor investido em:',
          time: '3-6',
          months: 'meses',
        },
        metrics: {
          service_value: 'Valor médio por diagnóstico',
          monthly_diagnosis: 'Diagnósticos mensais',
          additional_revenue: 'Faturamento adicional',
          disclaimer: 'Baseado em dados reais de oficinas parceiras',
        },
      },
      
      // Reconhecimentos e homologações
      recognition: {
        title: 'Reconhecimento & Homologações',
        description: 'O RuidCar é reconhecido e homologado por grandes montadoras e recebeu a aprovação dos principais influenciadores do setor automotivo.',
        vw: {
          title: 'Homologado pela Volkswagen',
          description: 'Aprovado pelos padrões de qualidade da montadora',
        },
        experts: {
          title: 'Endossado por Especialistas',
          description: 'Influenciadores com milhões de seguidores recomendam',
        },
        cta: 'Fale com nossa equipe',
        partners: {
          title: 'Nossos Parceiros e Apoiadores',
          subtitle: 'Confiado por profissionais e empresas referência do setor',
        },
      },
      
      // Calculadora ROI
      calculator: {
        title: 'Calculadora de Retorno sobre Investimento',
        subtitle: 'Calcule quanto sua oficina pode faturar com o RuidCar',
        form: {
          services: {
            label: 'Serviços mensais',
            help: 'Quantos serviços sua oficina realiza por mês?',
          },
          ticket: {
            label: 'Ticket médio',
            help: 'Qual é o valor médio de um serviço?',
          },
          noise: {
            label: 'Problemas de ruído (%)',
            help: 'Porcentagem de clientes com problemas de ruído',
          },
          diagnosis: {
            label: 'Valor do diagnóstico',
            help: 'Quanto cobrar pelo diagnóstico de ruído',
          },
          calculate: 'Calcular Potencial',
        },
        results: {
          title: 'Seu Potencial de Faturamento Adicional',
          diagnosis: {
            title: 'Diagnósticos/mês',
            description: 'Diagnósticos de ruído realizados',
          },
          revenue: {
            title: 'Receita com diagnósticos',
            description: 'Valor arrecadado com diagnósticos',
          },
          services: {
            title: 'Serviços adicionais',
            description: 'Valor de serviços resultantes',
          },
          total: {
            title: 'Receita adicional total',
            description: 'Faturamento adicional mensal',
          },
          roi: {
            title: 'ROI estimado',
            description: 'Retorno sobre investimento',
          },
        },
      },
      
      // Formulário de contato
      contact: {
        title: 'Entre em Contato',
        subtitle: 'Estamos prontos para atender sua oficina',
        form: {
          name: 'Nome completo',
          email: 'E-mail',
          phone: 'Telefone',
          company: 'Nome da empresa',
          city: 'Cidade',
          state: 'Estado',
          message: 'Mensagem',
          interest: {
            label: 'Tenho interesse em:',
            options: {
              info: 'Receber mais informações',
              demo: 'Agendar uma demonstração',
              purchase: 'Adquirir o RuidCar',
              other: 'Outro',
            },
          },
          submit: 'Enviar mensagem',
          success: 'Mensagem enviada com sucesso!',
          error: 'Erro ao enviar mensagem. Tente novamente.',
        },
      },
      
      // Footer
      footer: {
        rights: 'Todos os direitos reservados.',
        product: 'RuidCar é um produto patenteado.',
        privacy: 'Política de Privacidade',
        terms: 'Termos de Uso',
      },
    },
  },
  
  // Inglês (EUA)
  'en-US': {
    translation: {
      // Navigation components
      nav: {
        home: 'Home',
        about: 'About',
        features: 'Features',
        roi: 'ROI',
        specs: 'Specs',
        testimonials: 'Testimonials',
        contact: 'Contact',
      },
      
      // Hero section
      hero: {
        title: 'RuidCar: The Patented Technology that Doubles Your Workshop Revenue',
        subtitle: 'Precise diagnostics in 5 minutes and a new highly profitable service for your workshop',
        cta: {
          demo: 'Schedule Your Free Demo Now!',
          calculator: 'Calculate Your Revenue Potential',
        },
        results: {
          title: 'Proven results:',
          diagnose: {
            label: 'Diagnostics in just',
            value: '5 minutes',
            comparison: 'vs. 2+ hours with traditional methods',
          },
          revenue: {
            label: 'Average increase of',
            value: '200%',
            description: 'in monthly workshop revenue',
          },
          conversion: {
            label: 'Conversion rate',
            value: '90%',
            description: 'of diagnostics become services',
          },
        },
        watch_demo: 'RuidCar Technical Demonstration',
      },
      
      // Video demonstration
      demo: {
        watch: 'Watch the Demo',
        approved_by: 'Approved by',
        title: 'RuidCar - Approved Technology',
        description: 'Watch the RuidCar demonstration, the only automotive noise diagnostic equipment with patented technology approved by Volkswagen.',
      },

      // VSL (Video Sales Letter)
      vsl: {
        title: 'Discover how RuidCar revolutionizes automotive diagnostics',
        watch: 'Watch the presentation video',
        badges: {
          volkswagen: 'Approved by Volkswagen',
          workshops: '200+ workshops served',
        },
      },
      
      // Features section
      features: {
        title: 'Exclusive Features',
        subtitle: 'Patented technology for automotive noise diagnostics',
        items: {
          precision: {
            title: 'Unmatched Precision',
            description: 'Accurately identifies the source of noises, eliminating guesswork',
          },
          speed: {
            title: 'Quick Diagnostics',
            description: 'Complete diagnostics in 5 minutes that would normally take hours',
          },
          easy: {
            title: 'User-Friendly',
            description: 'Intuitive interface that doesn\'t require advanced technical knowledge',
          },
          reliable: {
            title: 'Reliable Results',
            description: '99% accuracy in performed diagnostics',
          },
          warranty: {
            title: '1 Year Warranty',
            description: 'Technical support and full equipment warranty',
          },
          training: {
            title: 'Training Included',
            description: 'Complete training for your team to use the equipment',
          },
        },
      },
      
      // ROI section
      roi: {
        title: 'Return on Investment',
        description: 'Our partner workshops recover their investment quickly and expand their business with an exclusive noise diagnostic service.',
        benefits: {
          time: 'Diagnostics in <strong>5 minutes</strong> vs. 2+ hours with traditional methods',
          revenue: 'Average increase of <strong>200%</strong> in diagnostic revenue',
          conversion: 'Conversion rate of <strong>90%</strong> for additional services',
        },
        cta: 'Calculate Your Return Potential',
        recovery: {
          title: 'Our customers recover their investment in:',
          time: '3-6',
          months: 'months',
        },
        metrics: {
          service_value: 'Average value per diagnosis',
          monthly_diagnosis: 'Monthly diagnostics',
          additional_revenue: 'Additional revenue',
          disclaimer: 'Based on real data from partner workshops',
        },
      },
      
      // Recognition and approvals
      recognition: {
        title: 'Recognition & Approvals',
        description: 'RuidCar is recognized and approved by major automakers and has received endorsement from leading influencers in the automotive sector.',
        vw: {
          title: 'Approved by Volkswagen',
          description: 'Meets the manufacturer\'s quality standards',
        },
        experts: {
          title: 'Endorsed by Experts',
          description: 'Influencers with millions of followers recommend it',
        },
        cta: 'Talk to our team',
        partners: {
          title: 'Our Partners and Supporters',
          subtitle: 'Trusted by professionals and leading companies in the industry',
        },
      },
      
      // ROI Calculator
      calculator: {
        title: 'Return on Investment Calculator',
        subtitle: 'Calculate how much your workshop can earn with RuidCar',
        form: {
          services: {
            label: 'Monthly services',
            help: 'How many services does your workshop perform monthly?',
          },
          ticket: {
            label: 'Average ticket',
            help: 'What is the average value of a service?',
          },
          noise: {
            label: 'Noise problems (%)',
            help: 'Percentage of customers with noise problems',
          },
          diagnosis: {
            label: 'Diagnosis value',
            help: 'How much to charge for noise diagnosis',
          },
          calculate: 'Calculate Potential',
        },
        results: {
          title: 'Your Additional Revenue Potential',
          diagnosis: {
            title: 'Diagnostics/month',
            description: 'Noise diagnostics performed',
          },
          revenue: {
            title: 'Diagnosis revenue',
            description: 'Revenue from diagnostics',
          },
          services: {
            title: 'Additional services',
            description: 'Value of resulting services',
          },
          total: {
            title: 'Total additional revenue',
            description: 'Additional monthly revenue',
          },
          roi: {
            title: 'Estimated ROI',
            description: 'Return on investment',
          },
        },
      },
      
      // Contact form
      contact: {
        title: 'Contact Us',
        subtitle: 'We are ready to serve your workshop',
        form: {
          name: 'Full name',
          email: 'Email',
          phone: 'Phone',
          company: 'Company name',
          city: 'City',
          state: 'State',
          message: 'Message',
          interest: {
            label: 'I am interested in:',
            options: {
              info: 'Receiving more information',
              demo: 'Scheduling a demonstration',
              purchase: 'Purchasing RuidCar',
              other: 'Other',
            },
          },
          submit: 'Send message',
          success: 'Message sent successfully!',
          error: 'Error sending message. Please try again.',
        },
      },
      
      // Footer
      footer: {
        rights: 'All rights reserved.',
        product: 'RuidCar is a patented product.',
        privacy: 'Privacy Policy',
        terms: 'Terms of Use',
      },
    },
  },
  
  // Espanhol
  'es': {
    translation: {
      // Componentes de navegación
      nav: {
        home: 'Inicio',
        about: 'Acerca',
        features: 'Características',
        roi: 'Retorno',
        specs: 'Especificaciones',
        testimonials: 'Testimonios',
        contact: 'Contacto',
      },
      
      // Sección Hero
      hero: {
        title: 'RuidCar: La Tecnología Patentada que Duplica los Ingresos de su Taller',
        subtitle: 'Diagnósticos precisos en 5 minutos y un nuevo servicio altamente rentable para su taller',
        cta: {
          demo: '¡Programe su Demostración Gratuita Ahora!',
          calculator: 'Calcule su Potencial de Ingresos',
        },
        results: {
          title: 'Resultados comprobados:',
          diagnose: {
            label: 'Diagnósticos en solo',
            value: '5 minutos',
            comparison: 'vs. 2+ horas con métodos tradicionales',
          },
          revenue: {
            label: 'Aumento promedio de',
            value: '200%',
            description: 'en ingresos mensuales del taller',
          },
          conversion: {
            label: 'Tasa de conversión',
            value: '90%',
            description: 'de diagnósticos a servicios',
          },
        },
        watch_demo: 'Demostración Técnica de RuidCar',
      },
      
      // Demostración de video
      demo: {
        watch: 'Ver la Demostración',
        approved_by: 'Aprobado por',
        title: 'RuidCar - Tecnología Aprobada',
        description: 'Vea la demostración de RuidCar, el único equipo de diagnóstico de ruidos automotrices con tecnología patentada y aprobado por Volkswagen.',
      },

      // VSL (Video Sales Letter)
      vsl: {
        title: 'Descubra cómo RuidCar revoluciona los diagnósticos automotrices',
        watch: 'Vea el video de presentación',
        badges: {
          volkswagen: 'Aprobado por Volkswagen',
          workshops: '+200 talleres atendidos',
        },
      },
      
      // Otras secciones - el resto de las traducciones en español seguirían aquí
    },
  },
};

// Função auxiliar para determinar o idioma baseado na língua do navegador
const determineLanguage = () => {
  // Verifica se está rodando em um ambiente com navigator disponível
  if (typeof window !== 'undefined' && window.navigator) {
    const userLang = navigator.language || (navigator.languages && navigator.languages[0]) || '';
    
    // Se o idioma começa com 'pt' ou contém 'BR', use português
    if (userLang.startsWith('pt') || userLang.includes('BR')) {
      return 'pt-BR';
    }
    
    // Se o idioma começa com 'es', use espanhol
    if (userLang.startsWith('es')) {
      return 'es';
    }
    
    // Para qualquer outro idioma, use inglês
    return 'en-US';
  }
  
  // Default para inglês se não for possível detectar
  return 'en-US';
};

i18n
  // Passe a instância do i18n para react-i18next
  .use(initReactI18next)
  // Detecte o idioma do usuário
  .use(LanguageDetector)
  // Inicialize i18next
  .init({
    resources,
    lng: determineLanguage(), // Define o idioma inicial baseado na função
    fallbackLng: 'en-US', // Fallback para inglês se o idioma não for suportado
    debug: process.env.NODE_ENV === 'development',
    
    interpolation: {
      escapeValue: false, // não é necessário para o React
    },
    
    detection: {
      // Ordem de detecção de idioma (prioridade)
      order: ['navigator', 'querystring', 'localStorage', 'htmlTag'],
      // Persistir idioma selecionado
      caches: ['localStorage'],
      // Lookup query parameter
      lookupQuerystring: 'lng',
    },
  });

export default i18n;