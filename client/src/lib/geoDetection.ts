/**
 * Implementação exata da lógica do arquivo geo.js original
 * Para garantir o comportamento idêntico de detecção de localização e troca de contatos
 */
 
import axios from 'axios';

/**
 * Verifica se o modo de teste internacional está ativado via parâmetro na URL
 * Para teste: adicionar ?country=international (ou ?country=int) na URL
 */
export const isInternationalTestModeActive = (): boolean => {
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
 * Função que detecta o país e atualiza os elementos do DOM
 * Implementação exata da lógica do geo.js
 */
export const checkCountry = async (): Promise<void> => {
  try {
    // Simula país estrangeiro se o parâmetro URL estiver presente
    let country = 'BR'; // Padrão Brasil
    
    if (isInternationalTestModeActive()) {
      console.log('🌎 Modo de teste internacional ativado - simulando país estrangeiro');
      country = 'US'; // Simula Estados Unidos
    } else {
      // Faz chamada real para a API de localização
      try {
        const response = await axios.get('https://ipinfo.io?token=9473f46e9baeed', {
          timeout: 5000
        });
        country = response.data.country;
        console.log('País detectado via ipinfo.io:', country);
      } catch (err) {
        console.error('Erro na detecção de país via API, usando padrão Brasil:', err);
      }
    }

    // Obtém os elementos exatamente como no geo.js original
    const wppLink = document.getElementById('wpp-link');
    const whatsappText = document.querySelector('.wpp-text');
    const emailTab = document.getElementById('email-tab');

    console.log('Country:', country);

    // Lógica exata do geo.js original
    if (country !== 'BR') {
      console.log('Atualizando para visitantes internacionais');
      
      if (wppLink) {
        wppLink.setAttribute('href', 'https://wa.me/5549988862954');
        wppLink.textContent = '+55 (49) 98886-2954';
      }
      
      if (whatsappText) {
        whatsappText.innerHTML = 'WhatsApp: <a id="wpp-link" href="https://wa.me/5549988862954">+55 (49) 98886-2954</a>';
      }
      
      if (emailTab) {
        emailTab.style.display = 'none';
      }
    } else {
      console.log('Atualizando para visitantes do Brasil');
      
      if (wppLink) {
        wppLink.setAttribute('href', 'https://wa.me/554999992055');
        wppLink.textContent = '(49) 9 9999-2055';
      }
      
      if (whatsappText) {
        whatsappText.innerHTML = 'WhatsApp: <a id="wpp-link" href="https://wa.me/554999992055">(49) 9 9999-2055</a>';
      }
      
      if (emailTab) {
        emailTab.style.display = 'block';
      }
    }

    console.log('wppLink:', wppLink);
    console.log('whatsappText:', whatsappText);
    console.log('emailTab:', emailTab);
  } catch (error) {
    console.error('Erro na detecção de país:', error);
  }
};

/**
 * Inicializa o sistema de detecção geográfica
 * Executa e programa execuções adicionais para garantir que os elementos sejam atualizados
 */
export const initGeoDetection = (): void => {
  try {
    // Execução inicial
    checkCountry();
    
    // Execuções adicionais em diferentes momentos
    // para garantir que todos os elementos estejam carregados
    setTimeout(checkCountry, 500);
    setTimeout(checkCountry, 1500);
    setTimeout(checkCountry, 3000);
    
    // Detecta mudanças de navegação e executa novamente
    if (typeof window !== 'undefined') {
      let lastUrl = window.location.href;
      
      setInterval(() => {
        if (lastUrl !== window.location.href) {
          lastUrl = window.location.href;
          console.log('Mudança de URL detectada, executando detecção de país novamente');
          
          // Executa após a navegação com atrasos diferentes
          setTimeout(checkCountry, 200);
          setTimeout(checkCountry, 800);
        }
      }, 500);
    }
  } catch (error) {
    console.error('Erro na inicialização da detecção geográfica:', error);
  }
};