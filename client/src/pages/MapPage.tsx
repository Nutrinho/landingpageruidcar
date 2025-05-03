import { useTranslation } from 'react-i18next';
import { Link } from 'wouter';
import { ArrowLeft } from 'lucide-react';

export default function MapPage() {
  const { t } = useTranslation();
  
  return (
    <div className="min-h-screen flex flex-col bg-white p-4 sm:p-6">
      <header className="w-full max-w-7xl mx-auto mb-8">
        <Link href="/" className="flex items-center text-primary hover:underline mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          <span>Voltar</span>
        </Link>
        
        <h1 className="text-3xl font-bold text-center mb-2">
          Encontre oficinas credenciadas RuidCar
        </h1>
        <p className="text-center text-muted-foreground mb-8">
          Mapa em desenvolvimento. Aqui serão exibidas as oficinas credenciadas mais próximas de você.
        </p>
      </header>
      
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center p-8 rounded-lg border-2 border-dashed border-gray-300 bg-gray-50">
          <div className="text-6xl mb-4">🗺️</div>
          <h2 className="text-xl font-medium mb-2">Mapa de oficinas</h2>
          <p className="text-muted-foreground mb-4">
            O mapa interativo com oficinas credenciadas estará disponível em breve.
          </p>
          <Link href="/home" className="text-primary hover:underline">
            Ver informações sobre o RuidCar
          </Link>
        </div>
      </div>
    </div>
  );
}