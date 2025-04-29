import { useState } from 'react';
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

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  
  // Lista de idiomas suportados
  const languages: Language[] = [
    {
      code: 'pt-BR',
      name: 'Português',
      flag: '🇧🇷',
      active: i18n.language === 'pt-BR',
    },
    {
      code: 'en-US',
      name: 'English',
      flag: '🇺🇸',
      active: i18n.language === 'en-US',
    },
    {
      code: 'es',
      name: 'Español',
      flag: '🇪🇸',
      active: i18n.language === 'es',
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