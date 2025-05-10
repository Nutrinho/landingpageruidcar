/**
 * IP Geolocation Service
 * Uses the ipinfo.io API to detect the user's country based on their IP address
 */

import axios from 'axios';

interface IPInfoResponse {
  ip: string;
  city: string;
  region: string;
  country: string;
  loc: string;
  postal: string;
  timezone: string;
  org: string;
}

export const BRAZIL_WHATSAPP = {
  number: "(49) 9 9999-2055",
  link: "https://wa.me/554999992055",
  displayEmail: true
};

export const INTERNATIONAL_WHATSAPP = {
  number: "+55 (49) 98886-2954", // Número formatado exatamente como no geo.js
  link: "https://wa.me/5549988862954",
  displayEmail: false
};

/**
 * Verifica se o modo de teste internacional está ativado via parâmetro na URL
 * Para teste: adicionar ?country=international (ou ?country=int) na URL
 */
const isInternationalTestModeActive = (): boolean => {
  try {
    if (typeof window === 'undefined') return false;
    
    const urlParams = new URLSearchParams(window.location.search);
    const countryParam = urlParams.get('country');
    
    return countryParam === 'international' || 
           countryParam === 'int' || 
           countryParam === 'external';
  } catch (error) {
    console.error('Erro ao verificar modo de teste internacional:', error);
    return false;
  }
};

/**
 * Detects the user's country based on their IP address using ipinfo.io
 * @returns Promise with country code (e.g., 'BR', 'US')
 */
export const detectCountryByIP = async (): Promise<string | null> => {
  try {
    // Verifica se o modo de teste internacional está ativado
    if (isInternationalTestModeActive()) {
      console.log("🌎 Modo de teste internacional ativado via URL param - simulando país: US");
      return "US"; // Simula Estados Unidos
    }
    
    // Adicionamos um tempo limite maior para evitar problemas de rede
    const response = await axios.get<IPInfoResponse>('https://ipinfo.io?token=9473f46e9baeed', {
      timeout: 5000,
      headers: {
        'Accept': 'application/json',
        'Cache-Control': 'no-cache'
      }
    });
    
    // Verificamos se recebemos uma resposta válida com país
    if (response.data && response.data.country) {
      console.log("País detectado com sucesso via ipinfo.io:", response.data.country);
      return response.data.country;
    } else {
      console.warn("País não detectado na resposta da API ipinfo.io", response.data);
      return null;
    }
  } catch (error) {
    console.error('Error fetching country information from IP:', error);
    // Em caso de erro, retornamos null para usar o fallback
    return null;
  }
};

/**
 * Gets the appropriate WhatsApp contact information based on country
 * @param countryCode The 2-letter country code
 * @returns WhatsApp contact information
 */
export const getWhatsAppInfoByCountry = (countryCode: string | null): typeof BRAZIL_WHATSAPP | typeof INTERNATIONAL_WHATSAPP => {
  // If the country is Brazil or detection failed, use Brazil number
  if (!countryCode || countryCode === 'BR') {
    return BRAZIL_WHATSAPP;
  }
  
  // Otherwise use international number
  return INTERNATIONAL_WHATSAPP;
};

/**
 * Updates DOM elements with the appropriate WhatsApp contact information
 * @param whatsappInfo The WhatsApp contact information
 */
export const updateContactDOM = (whatsappInfo: typeof BRAZIL_WHATSAPP | typeof INTERNATIONAL_WHATSAPP): void => {
  if (typeof document === 'undefined') return;

  try {
    console.log('Atualizando elementos DOM com informações de WhatsApp:', whatsappInfo);
    
    // Find WhatsApp links by multiple selectors for better compatibility
    const updateWhatsAppLinks = () => {
      // Links que começam com wa.me
      const waLinks = document.querySelectorAll('a[href*="wa.me/"]');
      console.log(`Encontrados ${waLinks.length} links de WhatsApp com wa.me`);
      
      waLinks.forEach(link => {
        try {
          link.setAttribute('href', whatsappInfo.link);
          console.log('WhatsApp link atualizado:', link);
        } catch (err) {
          console.error('Erro ao atualizar link de WhatsApp:', err);
        }
      });
      
      // Links específicos com id wpp-link
      const wppLinks = document.querySelectorAll('#wpp-link');
      console.log(`Encontrados ${wppLinks.length} links com id wpp-link`);
      
      wppLinks.forEach(link => {
        try {
          if (link instanceof HTMLAnchorElement) {
            link.href = whatsappInfo.link;
            link.textContent = whatsappInfo.number;
            console.log('Link #wpp-link atualizado:', link);
          }
        } catch (err) {
          console.error('Erro ao atualizar #wpp-link:', err);
        }
      });
    };
    
    // Update WhatsApp text containers
    const updateWhatsAppTexts = () => {
      const wppTexts = document.querySelectorAll('.wpp-text');
      console.log(`Encontrados ${wppTexts.length} elementos com classe wpp-text`);
      
      wppTexts.forEach(element => {
        try {
          element.innerHTML = `WhatsApp: <a id="wpp-link" href="${whatsappInfo.link}">${whatsappInfo.number}</a>`;
          console.log('Texto de WhatsApp atualizado');
        } catch (err) {
          console.error('Erro ao atualizar texto de WhatsApp:', err);
        }
      });
    };
    
    // Toggle email tab visibility
    const updateEmailVisibility = () => {
      const emailTabs = document.querySelectorAll('#email-tab');
      console.log(`Encontrados ${emailTabs.length} elementos com id email-tab`);
      
      emailTabs.forEach(tab => {
        try {
          (tab as HTMLElement).style.display = whatsappInfo.displayEmail ? 'block' : 'none';
          console.log('Visibilidade do email atualizada para:', whatsappInfo.displayEmail ? 'block' : 'none');
        } catch (err) {
          console.error('Erro ao atualizar visibilidade do email:', err);
        }
      });
    };
    
    // Execute all updates with a small delay to ensure DOM is ready
    setTimeout(() => {
      updateWhatsAppLinks();
      updateWhatsAppTexts();
      updateEmailVisibility();
    }, 500);
    
  } catch (error) {
    console.error('Erro geral ao atualizar DOM com informações de contato:', error);
  }
};

/**
 * Initializes IP-based geolocation detection and updates WhatsApp contact information
 */
export const initIPGeoLocation = async (retryCount = 0): Promise<void> => {
  try {
    // Detecta o país por IP
    const countryCode = await detectCountryByIP();
    console.log('Country detected by IP:', countryCode);
    
    // Pega as informações de WhatsApp baseadas no país
    const whatsappInfo = getWhatsAppInfoByCountry(countryCode);
    
    // Atualiza o DOM em 2 momentos para garantir que os elementos estejam disponíveis
    updateContactDOM(whatsappInfo);
    
    // Configura uma segunda atualização após um tempo maior
    // Isso é crucial para casos onde o DOM pode levar mais tempo para ser renderizado
    setTimeout(() => {
      updateContactDOM(whatsappInfo);
      
      // Terceira tentativa após um tempo ainda maior
      setTimeout(() => {
        updateContactDOM(whatsappInfo);
      }, 3000);
    }, 1500);
    
  } catch (error) {
    console.error('Error initializing IP geolocation:', error);
    
    // Tenta novamente se ainda não atingiu o número máximo de tentativas
    if (retryCount < 2) {
      console.log(`Tentando novamente geolocalização (${retryCount + 1}/2) em 2 segundos...`);
      setTimeout(() => {
        initIPGeoLocation(retryCount + 1);
      }, 2000);
    } else {
      console.warn('Falha na detecção de país após múltiplas tentativas, usando configuração padrão para Brasil');
      // Usa configuração padrão para Brasil como fallback final
      updateContactDOM(BRAZIL_WHATSAPP);
    }
  }
};