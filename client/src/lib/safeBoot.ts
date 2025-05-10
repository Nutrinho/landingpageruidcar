/**
 * Módulo de inicialização segura para ambiente de produção
 * Este módulo garante que o aplicativo nunca quebre devido a erros 
 * em componentes não essenciais como detecção de país
 */

import { BRAZIL_WHATSAPP, INTERNATIONAL_WHATSAPP } from './ipGeoLocation';
import { detectLocationSafe } from './safeGeoLocation';

/**
 * Alterna o WhatsApp e visibilidade de email com base na localização
 * Método extremamente seguro que nunca quebrará o aplicativo
 */
export const safeBootApplication = () => {
  try {
    console.log('Iniciando boot seguro da aplicação...');
    
    // Tentar detectar país com método resiliente
    let isBrazil = true;
    try {
      const location = detectLocationSafe();
      isBrazil = location.isBrazil;
      console.log('Localização detectada (modo seguro):', location);
    } catch (err) {
      console.error('Erro na detecção de país, usando configuração padrão (Brasil):', err);
    }
    
    // Configurações de contato
    const contactInfo = isBrazil ? BRAZIL_WHATSAPP : INTERNATIONAL_WHATSAPP;
    
    // Função para atualização segura do DOM que será executada em múltiplos momentos
    const updateDOM = () => {
      try {
        console.log('Atualizando DOM com safeBoot...');
        
        // Atualizar links de WhatsApp
        const waLinks = document.querySelectorAll('a[href*="wa.me/"]');
        waLinks.forEach(link => {
          try {
            link.setAttribute('href', contactInfo.link);
          } catch (e) {
            // Ignora erros individuais
          }
        });
        
        // Atualizar textos de WhatsApp
        const wppTexts = document.querySelectorAll('.wpp-text');
        wppTexts.forEach(element => {
          try {
            element.innerHTML = `WhatsApp: <a id="wpp-link" href="${contactInfo.link}">${contactInfo.number}</a>`;
          } catch (e) {
            // Ignora erros individuais
          }
        });
        
        // Esconder ou mostrar emails baseado na localização
        const emailTabs = document.querySelectorAll('#email-tab');
        emailTabs.forEach(tab => {
          try {
            (tab as HTMLElement).style.display = isBrazil ? 'block' : 'none';
          } catch (e) {
            // Ignora erros individuais
          }
        });
      } catch (e) {
        console.error('Erro no safeBoot ao atualizar DOM:', e);
      }
    };
    
    // Configurar atualizações regulares para garantir que os elementos sejam atualizados
    // mesmo se carregados dinamicamente ou em momentos diferentes
    const setupIntervals = () => {
      // Atualização inicial
      updateDOM();
      
      // Mais atualizações em diferentes momentos para garantir que todos os elementos estejam prontos
      setTimeout(updateDOM, 500);
      setTimeout(updateDOM, 1500);
      setTimeout(updateDOM, 3000);
      
      // Para aplicações de página única (SPA), também atualiza quando a página muda
      if (typeof window !== 'undefined') {
        let lastUrl = window.location.href;
        
        setInterval(() => {
          // Verifica se a URL mudou (navegação de SPA)
          if (lastUrl !== window.location.href) {
            lastUrl = window.location.href;
            console.log('Detectada mudança de URL, atualizando DOM...');
            
            // Dá tempo para o DOM carregar depois da mudança de rota
            setTimeout(updateDOM, 200);
            setTimeout(updateDOM, 800);
          }
        }, 500);
      }
    };
    
    // Inicializa quando o DOM estiver pronto
    if (typeof document !== 'undefined') {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setupIntervals);
      } else {
        setupIntervals();
      }
    }
    
  } catch (error) {
    console.error('Erro geral no safeBoot:', error);
    // Mesmo com erro, o aplicativo continuará funcionando
  }
};