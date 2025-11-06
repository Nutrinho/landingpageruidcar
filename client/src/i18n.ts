import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { detectUserLocation } from './lib/locationDetector';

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
        title: 'Diagnóstico de Ruídos Automotivos',
        subtitle: 'Precisão. Rapidez. Resultados.',
        cta: {
          demo: 'Solicitar Demonstração',
          calculator: 'Calcular ROI',
        },
        results: {
          title: 'Por que RuidCar?',
          diagnose: {
            label: 'Diagnóstico',
            value: '5-30 min',
            comparison: 'vs. 2h+ tradicional',
          },
          revenue: {
            label: 'Aumento',
            value: '200%',
            description: 'faturamento',
          },
          conversion: {
            label: 'Conversão',
            value: '90%',
            description: 'em serviços',
          },
        },
        watch_demo: 'Ver Demonstração',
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
        title: 'Diferenciais',
        subtitle: 'Tecnologia patenteada',
        items: {
          precision: {
            title: 'Precisão',
            description: 'Identifica origem exata',
          },
          speed: {
            title: 'Rapidez',
            description: '5-30 minutos',
          },
          easy: {
            title: 'Fácil de Usar',
            description: 'Interface intuitiva',
          },
          reliable: {
            title: 'Confiável',
            description: 'Resultados precisos',
          },
          warranty: {
            title: 'Garantia',
            description: '1 ano',
          },
          training: {
            title: 'Treinamento',
            description: 'Incluído',
          },
        },
      },
      
      // Seção de ROI
      roi: {
        title: 'ROI',
        description: 'Retorno rápido do investimento',
        benefits: {
          time: '<strong>5-30 min</strong> vs. 2h+',
          revenue: '<strong>+200%</strong> faturamento',
          conversion: '<strong>90%</strong> conversão',
        },
        cta: 'Calcular Retorno',
        recovery: {
          title: 'Retorno em:',
          time: '3-6',
          months: 'meses',
        },
        metrics: {
          service_value: 'Valor/diagnóstico',
          monthly_diagnosis: 'Diagnósticos/mês',
          additional_revenue: 'Receita adicional',
          disclaimer: 'Dados de oficinas parceiras',
        },
      },
      
      // Reconhecimentos e homologações
      recognition: {
        title: 'Reconhecimento',
        description: 'Homologado e aprovado',
        vw: {
          title: 'Volkswagen',
          description: 'Homologado',
        },
        experts: {
          title: 'Especialistas',
          description: 'Endossado',
        },
        cta: 'Falar com equipe',
        partners: {
          title: 'Parceiros',
          subtitle: 'Confiado por profissionais',
        },
      },
      
      // Calculadora ROI
      calculator: {
        title: 'Calculadora ROI',
        subtitle: 'Calcule seu potencial',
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
        title: 'Fale Conosco',
        subtitle: 'Solicite uma demonstração',
        requestInfo: 'Solicitar contato',
        form: {
          fullName: 'Nome completo',
          email: 'Email',
          whatsapp: 'WhatsApp',
          whatsappPlaceholder: 'Insira seu WhatsApp com DDD',
          searchCountry: 'Buscar país...',
          countryNotFound: 'País não encontrado',
          company: 'Empresa',
          businessType: 'Tipo de estabelecimento',
          businessTypePlaceholder: 'Tipo de estabelecimento',
          businessTypes: {
            workshop: 'Oficina Mecânica',
            armoringShop: 'Blindadora',
            autoCenter: 'Auto Center',
            other: 'Outro'
          },
          message: 'Mensagem',
          sending: 'Enviando...',
          submit: 'Enviar mensagem',
          success: 'Mensagem enviada com sucesso!',
          error: 'Erro ao enviar mensagem. Tente novamente.',
          address: 'Endereço',
        },
        contactInfo: 'Contato',
        callToAction: 'Falar com equipe',
        demoText: 'Agende uma visita',
        whatsappCTA: 'WhatsApp',
      },
      
      // Seção de personalização
      customization: {
        title: 'Personalização RuidCar',
        subtitle: 'Equipamentos personalizados para sua empresa em diversas cores',
        options: 'Opções de cores',
        description: 'O RuidCar pode ser personalizado na cor da sua empresa, criando identidade visual e tornando-o um diferencial em seu negócio.',
        continental: '* Modelos especiais como o "RuidCar Continental" estão disponíveis para parceiros selecionados.',
        benefits: 'Benefícios da personalização',
        benefit1: 'Identidade visual alinhada com sua marca',
        benefit2: 'Destaque do equipamento em sua oficina',
        benefit3: 'Acabamento de alta qualidade e resistência'
      },
      
      // Footer
      footer: {
        rights: 'Todos os direitos reservados.',
        product: 'RuidCar é um produto patenteado.',
        privacy: 'Política de Privacidade',
        terms: 'Termos de Uso',
      },
      
      // Blog
      blog: {
        title: 'Blog RuidCar',
        subtitle: 'Dicas, novidades e informações sobre ruídos automotivos',
        readMore: 'Leia mais',
        featured: 'Destaque',
        recentPosts: 'Posts recentes',
        searchPlaceholder: 'Buscar artigos...',
        noResults: 'Nenhum resultado encontrado',
        share: 'Compartilhar',
        tags: 'Tags',
        relatedPosts: 'Posts relacionados',
        minutesToRead: 'min de leitura',
        backToList: 'Voltar para lista',
        notFound: 'Post não encontrado',
      },
      
      // Página inicial
      landing: {
        title: 'Como podemos te ajudar hoje?',
        findWorkshop: 'Quero localizar uma oficina',
        findWorkshopDescription: 'Encontre a oficina credenciada mais próxima de você',
        moreInfo: 'Quero mais informações sobre o equipamento',
        moreInfoDescription: 'Saiba mais sobre as características e benefícios do RuidCar',
      },
      
      // Landing page premium
      premium: {
        title: 'RuidCar Diagnostic Pro',
        subtitle: 'A solução definitiva para diagnóstico automotivo que revoluciona sua oficina com precisão e tecnologia de ponta.',
        buy: 'Compre',
        locate: 'Localize'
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
        title: 'Automotive Noise Diagnostics',
        subtitle: 'Precision. Speed. Results.',
        cta: {
          demo: 'Request Demo',
          calculator: 'Calculate ROI',
        },
        results: {
          title: 'Why RuidCar?',
          diagnose: {
            label: 'Diagnosis',
            value: '5-30 min',
            comparison: 'vs. 2h+ traditional',
          },
          revenue: {
            label: 'Increase',
            value: '200%',
            description: 'revenue',
          },
          conversion: {
            label: 'Conversion',
            value: '90%',
            description: 'to services',
          },
        },
        watch_demo: 'Watch Demo',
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
        title: 'Differentials',
        subtitle: 'Patented technology',
        items: {
          precision: {
            title: 'Precision',
            description: 'Exact origin ID',
          },
          speed: {
            title: 'Speed',
            description: '5-30 minutes',
          },
          easy: {
            title: 'Easy to Use',
            description: 'Intuitive interface',
          },
          reliable: {
            title: 'Reliable',
            description: 'Accurate results',
          },
          warranty: {
            title: 'Warranty',
            description: '1 year',
          },
          training: {
            title: 'Training',
            description: 'Included',
          },
        },
      },
      
      // ROI section
      roi: {
        title: 'ROI',
        description: 'Fast return on investment',
        benefits: {
          time: '<strong>5-30 min</strong> vs. 2h+',
          revenue: '<strong>+200%</strong> revenue',
          conversion: '<strong>90%</strong> conversion',
        },
        cta: 'Calculate Return',
        recovery: {
          title: 'Return in:',
          time: '3-6',
          months: 'months',
        },
        metrics: {
          service_value: 'Value/diagnosis',
          monthly_diagnosis: 'Diagnostics/month',
          additional_revenue: 'Additional revenue',
          disclaimer: 'Partner data',
        },
      },
      
      // Recognition and approvals
      recognition: {
        title: 'Recognition',
        description: 'Approved and certified',
        vw: {
          title: 'Volkswagen',
          description: 'Approved',
        },
        experts: {
          title: 'Experts',
          description: 'Endorsed',
        },
        cta: 'Talk to team',
        partners: {
          title: 'Partners',
          subtitle: 'Trusted by professionals',
        },
      },
      
      // ROI Calculator
      calculator: {
        title: 'ROI Calculator',
        subtitle: 'Calculate your potential',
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
        subtitle: 'Request a demo',
        requestInfo: 'Request contact',
        form: {
          fullName: 'Full name',
          email: 'Email',
          whatsapp: 'WhatsApp',
          whatsappPlaceholder: 'Enter your WhatsApp number',
          searchCountry: 'Search country...',
          countryNotFound: 'Country not found',
          company: 'Company',
          businessType: 'Business type',
          businessTypePlaceholder: 'Select business type',
          businessTypes: {
            workshop: 'Auto Repair Shop',
            armoringShop: 'Armoring Shop',
            autoCenter: 'Auto Center',
            other: 'Other'
          },
          message: 'Message',
          sending: 'Sending...',
          submit: 'Send message',
          success: 'Message sent successfully!',
          error: 'Error sending message. Please try again.',
          address: 'Address',
        },
        contactInfo: 'Contact',
        callToAction: 'Talk to team',
        demoText: 'Schedule a visit',
        whatsappCTA: 'WhatsApp',
      },
      
      // Footer
      footer: {
        rights: 'All rights reserved.',
        product: 'RuidCar is a patented product.',
        privacy: 'Privacy Policy',
        terms: 'Terms of Use',
      },
      
      // Blog
      blog: {
        title: 'RuidCar Blog',
        subtitle: 'Tips, news and information about automotive noises',
        readMore: 'Read more',
        featured: 'Featured',
        recentPosts: 'Recent posts',
        searchPlaceholder: 'Search articles...',
        noResults: 'No results found',
        share: 'Share',
        tags: 'Tags',
        relatedPosts: 'Related posts',
        minutesToRead: 'min read',
        backToList: 'Back to list',
        notFound: 'Post not found',
      },
      
      // Landing page
      landing: {
        title: 'How can we help you today?',
        findWorkshop: 'I want to find a workshop',
        findWorkshopDescription: 'Find the nearest authorized workshop to you',
        moreInfo: 'I want more information about the equipment',
        moreInfoDescription: 'Learn more about RuidCar features and benefits',
      },
      
      // Premium landing page
      premium: {
        title: 'RuidCar Diagnostic Pro',
        subtitle: 'The ultimate automotive diagnostic solution that revolutionizes your workshop with precision and cutting-edge technology.',
        buy: 'Buy Now',
        locate: 'Find Nearby'
      },
      
      // Equipment customization
      customization: {
        title: 'RuidCar Customization',
        subtitle: 'Custom equipment for your business in various colors',
        options: 'Color options',
        description: 'RuidCar can be customized in your company color, creating a visual identity and making it a standout feature in your business.',
        benefits: 'Customization benefits',
        benefit1: 'Visual identity aligned with your brand',
        benefit2: 'Equipment stands out in your workshop',
        benefit3: 'High-quality and durable finish'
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
        subtitle: 'Diagnósticos más precisos y un nuevo servicio altamente rentable para su taller',
        cta: {
          demo: 'Quiero Ganar Más',
          calculator: 'Calcule su Potencial de Ingresos',
        },
        results: {
          title: 'Resultados comprobados:',
          diagnose: {
            label: 'Diagnósticos en',
            value: '5-30 minutos*',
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
      
      // Sección de características
      features: {
        title: 'Características Exclusivas',
        subtitle: 'Tecnología patentada para diagnóstico de ruidos automotrices',
        items: {
          precision: {
            title: 'Precisión Incomparable',
            description: 'Identifica con exactitud el origen de los ruidos, eliminando suposiciones',
          },
          speed: {
            title: 'Diagnósticos Rápidos',
            description: 'Finalice diagnósticos en 5-30 minutos* que normalmente tomarían horas',
          },
          easy: {
            title: 'Fácil de Usar',
            description: 'Interfaz intuitiva que no requiere conocimientos técnicos avanzados',
          },
          reliable: {
            title: 'Resultados Más Confiables',
            description: 'Mayor precisión en los diagnósticos comparado con métodos tradicionales',
          },
          warranty: {
            title: '1 Año de Garantía',
            description: 'Soporte técnico y garantía total en el equipo',
          },
          training: {
            title: 'Capacitación Incluida',
            description: 'Formación completa para que su equipo utilice el equipo',
          },
        },
      },
      
      // Formulario de contacto
      contact: {
        title: 'Transforme Su Taller Hoy',
        subtitle: 'Contáctenos para saber más sobre RuidCar y cómo puede revolucionar su negocio.',
        requestInfo: 'Solicite más información',
        form: {
          fullName: 'Nombre completo',
          email: 'Correo electrónico',
          whatsapp: 'WhatsApp',
          whatsappPlaceholder: 'Introduzca su número de WhatsApp',
          searchCountry: 'Buscar país...',
          countryNotFound: 'País no encontrado',
          company: 'Empresa',
          businessType: 'Tipo de establecimiento',
          businessTypePlaceholder: 'Seleccione tipo de establecimiento',
          businessTypes: {
            workshop: 'Taller Mecánico',
            armoringShop: 'Empresa de Blindaje',
            autoCenter: 'Auto Center',
            other: 'Otro'
          },
          message: 'Mensaje',
          sending: 'Enviando...',
          submit: 'Enviar mensaje',
          success: '¡Mensaje enviado con éxito!',
          error: 'Error al enviar el mensaje. Inténtelo de nuevo.',
          address: 'Dirección',
        },
        contactInfo: 'Información de contacto',
        callToAction: 'Hablar con nuestro equipo',
        demoText: 'Vea RuidCar en acción en su taller. Programe una visita técnica sin compromiso.',
        whatsappCTA: 'Chatear por WhatsApp',
      },
      
      // Footer
      footer: {
        rights: 'Todos los derechos reservados.',
        product: 'RuidCar es un producto patentado.',
        privacy: 'Política de Privacidad',
        terms: 'Términos de Uso',
      },
      
      // Blog
      blog: {
        title: 'Blog RuidCar',
        subtitle: 'Consejos, novedades e información sobre ruidos automotrices',
        readMore: 'Leer más',
        featured: 'Destacado',
        recentPosts: 'Posts recientes',
        searchPlaceholder: 'Buscar artículos...',
        noResults: 'No se encontraron resultados',
        share: 'Compartir',
        tags: 'Etiquetas',
        relatedPosts: 'Posts relacionados',
        minutesToRead: 'min de lectura',
        backToList: 'Volver a la lista',
        notFound: 'Post no encontrado',
      },
      
      // Página de inicio
      landing: {
        title: '¿Cómo podemos ayudarte hoy?',
        findWorkshop: 'Quiero encontrar un taller',
        findWorkshopDescription: 'Encuentra el taller autorizado más cercano a ti',
        moreInfo: 'Quiero más información sobre el equipo',
        moreInfoDescription: 'Conoce más sobre las características y beneficios de RuidCar',
      },
      
      // Página premium de aterrizaje 
      premium: {
        title: 'RuidCar Diagnostic Pro',
        subtitle: 'La solución definitiva para diagnóstico automotriz que revoluciona tu taller con precisión y tecnología de vanguardia.',
        buy: 'Comprar',
        locate: 'Localizar'
      },
      
      // Personalización del equipo
      customization: {
        title: 'Personalización RuidCar',
        subtitle: 'Equipos personalizados para su empresa en diversos colores',
        options: 'Opciones de colores',
        description: 'El RuidCar puede ser personalizado con el color de su empresa, creando identidad visual y destacándose en su negocio.',
        continental: '* Modelos especiales como el "RuidCar Continental" están disponibles para socios seleccionados.',
        benefits: 'Beneficios de la personalización',
        benefit1: 'Identidad visual alineada con su marca',
        benefit2: 'Destaque del equipo en su taller',
        benefit3: 'Acabado de alta calidad y resistencia'
      }
    },
  },
};

// Função auxiliar para determinar o idioma baseado na localização
const determineLanguage = () => {
  // Verifica se está rodando em um ambiente com navigator disponível
  if (typeof window !== 'undefined' && window.navigator) {
    // Primeiro verifica se já tem idioma no localStorage
    const storedLang = localStorage.getItem('i18nextLng');
    if (storedLang) {
      console.log('Usando idioma salvo do localStorage:', storedLang);
      return storedLang;
    }

    // Usa nossa biblioteca avançada de detecção de localização
    const locationInfo = detectUserLocation();
    console.log('Detecção avançada de localização:', locationInfo);

    // Determina o idioma com base nas informações detectadas
    if (locationInfo.fromBrazil) {
      console.log('Usuário detectado como brasileiro - definindo idioma pt-BR');
      return 'pt-BR';
    } else if (locationInfo.fromSpanishSpeaking) {
      console.log('Usuário detectado como falante de espanhol - definindo idioma es');
      return 'es';
    } else {
      console.log('Nenhuma localização específica detectada - usando inglês como padrão');
      return 'en-US';
    }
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
    lng: determineLanguage(), // Define o idioma inicial baseado na nossa função avançada
    fallbackLng: 'en-US', // Fallback para inglês se o idioma não for suportado
    debug: process.env.NODE_ENV === 'development',
    
    interpolation: {
      escapeValue: false, // não é necessário para o React
    },
    
    detection: {
      // Ordem de detecção de idioma (prioridade)
      order: ['localStorage', 'querystring', 'navigator', 'htmlTag'],
      // Persistir idioma selecionado
      caches: ['localStorage'],
      // Lookup query parameter
      lookupQuerystring: 'lng',
      // Configuração para detecção via Navigator
      lookupFromNavigatorLanguage: true,
      lookupFromPathIndex: 0,
      // Configurações especiais para melhorar a detecção
      checkWhitelist: false,
      // Tempo para guardar o valor no localStorage (30 dias)
      cookieExpirationDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    },
  });

export default i18n;