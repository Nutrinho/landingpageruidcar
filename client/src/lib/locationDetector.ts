/**
 * Serviço para detecção de país e idioma
 * Este módulo fornece funções para ajudar a determinar a localização do usuário
 * e o idioma correspondente.
 */

interface LocationInfo {
  country?: string;
  language: string;
  countryCode?: string;
  fromBrazil: boolean;
  fromSpanishSpeaking: boolean;
}

const SPANISH_COUNTRIES = [
  'es', 'ar', 'bo', 'cl', 'co', 'cr', 'cu', 'do', 'ec', 
  'sv', 'gt', 'hn', 'mx', 'ni', 'pa', 'py', 'pe', 'pr', 
  'uy', 've'
];

/**
 * Verifica se o idioma ou código de país corresponde a um país falante de espanhol
 */
export const isSpanishSpeaking = (code: string): boolean => {
  code = code.toLowerCase();
  
  // Verifica pelo código do país
  if (SPANISH_COUNTRIES.includes(code)) {
    return true;
  }
  
  // Verifica pelo início do código de idioma
  if (code.startsWith('es')) {
    return true;
  }
  
  return false;
};

/**
 * Verifica se o idioma ou código de país corresponde ao Brasil
 */
export const isBrazilian = (code: string): boolean => {
  code = code.toLowerCase();
  
  // Verifica pelo código do país
  if (code === 'br') {
    return true;
  }
  
  // Verifica pelo início do código de idioma
  if (code.startsWith('pt-br') || code.startsWith('pt') && code.includes('br')) {
    return true;
  }
  
  return false;
};

/**
 * Detecta a localização do usuário baseado em várias pistas do navegador
 */
export const detectUserLocation = (): LocationInfo => {
  if (typeof window === 'undefined' || !window.navigator) {
    // Fallback para ambiente não-browser
    return {
      language: 'en-US',
      fromBrazil: false,
      fromSpanishSpeaking: false
    };
  }
  
  let detectedLanguages: string[] = [];
  let fromBrazil = false;
  let fromSpanishSpeaking = false;
  let language = 'en-US';
  let countryCode = '';
  
  // Coleta todas as possíveis referências de idioma
  if (navigator.languages && navigator.languages.length) {
    detectedLanguages = [...navigator.languages];
  }
  
  if (navigator.language) {
    detectedLanguages.push(navigator.language);
  }
  
  if ((navigator as any).userLanguage) {
    detectedLanguages.push((navigator as any).userLanguage);
  }
  
  if ((navigator as any).browserLanguage) {
    detectedLanguages.push((navigator as any).browserLanguage);
  }
  
  // Loga os idiomas detectados para debug
  console.log('Tentando detectar localização. Idiomas:', detectedLanguages);
  
  // Converte todos para lowercase para facilitar a comparação
  const lowerCaseLanguages = detectedLanguages.map(lang => lang.toLowerCase());
  
  // Tenta descobrir o país a partir dos idiomas detectados
  let detectedCountryCode = '';
  
  // Verifica se é do Brasil
  if (lowerCaseLanguages.some(lang => lang.startsWith('pt') || lang.includes('br'))) {
    fromBrazil = true;
    language = 'pt-BR';
    detectedCountryCode = 'BR';
    console.log('Brasil detectado pelo idioma');
  } 
  // Verifica se é de um país hispânico
  else if (lowerCaseLanguages.some(lang => {
    const parts = lang.split('-');
    const langCode = parts[0];
    const countryPart = parts.length > 1 ? parts[1] : '';
    
    return langCode === 'es' || SPANISH_COUNTRIES.includes(countryPart.toLowerCase());
  })) {
    fromSpanishSpeaking = true;
    language = 'es';
    // Tentar extrair o código do país
    for (const lang of lowerCaseLanguages) {
      const parts = lang.split('-');
      if (parts.length > 1 && SPANISH_COUNTRIES.includes(parts[1].toLowerCase())) {
        detectedCountryCode = parts[1].toUpperCase();
        break;
      }
    }
    console.log('País hispânico detectado pelo idioma');
  }
  
  // Se ainda não detectou, tenta usar o user agent
  if (!fromBrazil && !fromSpanishSpeaking && navigator.userAgent) {
    const ua = navigator.userAgent.toLowerCase();
    
    if (ua.includes('brazil') || ua.includes('brasil')) {
      fromBrazil = true;
      language = 'pt-BR';
      detectedCountryCode = 'BR';
      console.log('Brasil detectado via user agent');
    } else if (
      ua.includes('spain') || ua.includes('españa') || ua.includes('espana') || 
      ua.includes('mexico') || ua.includes('méxico') || ua.includes('argentina') || 
      ua.includes('colombia') || ua.includes('chile')
    ) {
      fromSpanishSpeaking = true;
      language = 'es';
      console.log('País hispânico detectado via user agent');
    }
  }
  
  // Se detectou o país, atualiza o código do país
  if (detectedCountryCode) {
    countryCode = detectedCountryCode;
  }
  
  // Retorna as informações coletadas
  return {
    language,
    countryCode,
    fromBrazil,
    fromSpanishSpeaking,
    country: countryCode ? countryCode : undefined
  };
};

/**
 * Retorna as informações de contato adequadas baseadas na localização
 */
export const getContactInfoForLocation = (fromBrazil: boolean) => {
  const contactInfo = {
    brazil: {
      whatsapp: "(49) 9 9999-2055",
      whatsappLink: "https://wa.me/554999992055",
      email: "comercial@ruidcar.com.br",
      address: "Lebón Régis, SC - Brasil"
    },
    international: {
      whatsapp: "+55 49 8886-2954",
      whatsappLink: "https://wa.me/5549988862954",
      email: "vendas@ruidcar.com.br",
      address: "Lebón Régis, SC - Brasil"
    }
  };
  
  return fromBrazil ? contactInfo.brazil : contactInfo.international;
};