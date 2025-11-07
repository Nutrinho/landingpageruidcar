import { useState, useEffect } from 'react';
import { detectCountryByIP, getWhatsAppInfoByCountry, BRAZIL_WHATSAPP } from '@/lib/ipGeoLocation';

export function useWhatsApp() {
  const [whatsappInfo, setWhatsappInfo] = useState(BRAZIL_WHATSAPP);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initWhatsApp = async () => {
      try {
        const countryCode = await detectCountryByIP();
        const info = getWhatsAppInfoByCountry(countryCode);
        setWhatsappInfo(info);
      } catch (error) {
        console.error('Error detecting country for WhatsApp:', error);
        // Fallback para Brasil
        setWhatsappInfo(BRAZIL_WHATSAPP);
      } finally {
        setIsLoading(false);
      }
    };

    initWhatsApp();
  }, []);

  return { whatsappInfo, isLoading };
}
