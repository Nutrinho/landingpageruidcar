import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Globe } from 'lucide-react';

// Interface dos idiomas suportados
interface Language {
  code: string;
  name: string;
  flag: string;
  active: boolean;
}

// Função auxiliar para determinar o idioma baseado na localização
const determineLanguageFromNavigator = (): string => {
  // Verifica se está rodando em um ambiente com navigator disponível
  if (typeof window !== 'undefined' && window.navigator) {
    const userLang = navigator.language || (navigator.languages && navigator.languages[0]) || '';
    
    if (userLang.startsWith('pt') || userLang.includes('BR')) {
      return 'pt-BR';
    } else if (userLang.startsWith('es')) {
      return 'es';
    } else {
      return 'en-US';
    }
  }
  
  // Default para inglês se não for possível detectar
  return 'en-US';
};

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState(i18n.language || determineLanguageFromNavigator());

  // Efeito para definir o idioma inicialmente baseado na localização
  useEffect(() => {
    // Se não tiver idioma ainda, determina baseado no navegador
    if (!i18n.language) {
      const detectedLanguage = determineLanguageFromNavigator();
      i18n.changeLanguage(detectedLanguage);
    }
    setCurrentLanguage(i18n.language || determineLanguageFromNavigator());
  }, [i18n]);
  
  // Atualiza o estado local quando o idioma do i18n mudar
  useEffect(() => {
    setCurrentLanguage(i18n.language);
  }, [i18n.language]);
  
  // Lista de idiomas suportados
  const languages: Language[] = [
    {
      code: 'pt-BR',
      name: 'Português',
      flag: '🇧🇷',
      active: currentLanguage === 'pt-BR',
    },
    {
      code: 'en-US',
      name: 'English',
      flag: '🇺🇸',
      active: currentLanguage === 'en-US',
    },
    {
      code: 'es',
      name: 'Español',
      flag: '🇪🇸',
      active: currentLanguage === 'es',
    },
  ];
  
  // Altera o idioma da aplicação
  const changeLanguage = (code: string) => {
    i18n.changeLanguage(code);
    setOpen(false);
  };
  
  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-8 w-8 px-0"
          aria-label="Alterar idioma"
        >
          <Globe className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[150px]">
        {languages.map((language) => (
          <DropdownMenuItem
            key={language.code}
            className={`flex items-center gap-2 cursor-pointer ${
              language.active ? 'bg-primary/10 font-medium' : ''
            }`}
            onClick={() => changeLanguage(language.code)}
          >
            <span className="text-base">{language.flag}</span>
            <span>{language.name}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}