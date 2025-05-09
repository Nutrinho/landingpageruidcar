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
  number: "(49) 9 9161-2478",
  link: "https://wa.me/5549991612478",
  displayEmail: false
};

/**
 * Detects the user's country based on their IP address using ipinfo.io
 * @returns Promise with country code (e.g., 'BR', 'US')
 */
export const detectCountryByIP = async (): Promise<string | null> => {
  try {
    const response = await axios.get<IPInfoResponse>('https://ipinfo.io?token=9473f46e9baeed');
    return response.data.country;
  } catch (error) {
    console.error('Error fetching country information from IP:', error);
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

  // Find all WhatsApp links and update them
  const whatsappLinks = document.querySelectorAll('a[href^="https://wa.me/"]');
  whatsappLinks.forEach(link => {
    link.setAttribute('href', whatsappInfo.link);
  });

  // Find all WhatsApp text elements
  const whatsappTexts = document.querySelectorAll('.wpp-text');
  whatsappTexts.forEach(element => {
    element.innerHTML = `WhatsApp: <a id="wpp-link" href="${whatsappInfo.link}">${whatsappInfo.number}</a>`;
  });

  // Find the email tab and toggle its visibility
  const emailTab = document.getElementById('email-tab');
  if (emailTab) {
    emailTab.style.display = whatsappInfo.displayEmail ? 'block' : 'none';
  }
};

/**
 * Initializes IP-based geolocation detection and updates WhatsApp contact information
 */
export const initIPGeoLocation = async (): Promise<void> => {
  try {
    const countryCode = await detectCountryByIP();
    console.log('Country detected by IP:', countryCode);
    
    const whatsappInfo = getWhatsAppInfoByCountry(countryCode);
    updateContactDOM(whatsappInfo);
  } catch (error) {
    console.error('Error initializing IP geolocation:', error);
  }
};