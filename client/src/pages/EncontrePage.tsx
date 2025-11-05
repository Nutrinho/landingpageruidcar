import { useTranslation } from 'react-i18next';
import { Link } from 'wouter';
import { ArrowLeft, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export default function EncontrePage() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header com botão de voltar */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <a 
                className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors"
                data-testid="link-back-home"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="font-medium">Voltar</span>
              </a>
            </Link>
            
            <div className="flex items-center gap-2">
              <MapPin className="w-6 h-6 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">
                Encontre Oficinas
              </h1>
            </div>
            
            <div className="w-24"></div> {/* Spacer para centralizar o título */}
          </div>
        </div>
      </header>

      {/* Conteúdo principal */}
      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-6xl mx-auto"
        >
          {/* Descrição */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Oficinas com RuidCar
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Encontre as oficinas mais próximas que já utilizam a tecnologia RuidCar 
              para diagnóstico automotivo de precisão.
            </p>
          </div>

          {/* Container do mapa */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
            <div className="relative w-full" style={{ paddingBottom: '75%' }}>
              <iframe 
                src="https://www.google.com/maps/d/embed?mid=1ToleaEmY5K-ccDkxsWb7N_U-H9HUDJI&ehbc=2E312F" 
                className="absolute top-0 left-0 w-full h-full"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa de Oficinas RuidCar"
                data-testid="map-iframe"
              />
            </div>
          </div>

          {/* Informações adicionais */}
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-blue-50 rounded-lg p-6 text-center"
            >
              <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Localização</h3>
              <p className="text-gray-600 text-sm">
                Use o mapa para encontrar a oficina mais próxima de você
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-green-50 rounded-lg p-6 text-center"
            >
              <div className="bg-green-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Qualidade</h3>
              <p className="text-gray-600 text-sm">
                Oficinas certificadas que utilizam tecnologia RuidCar
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-purple-50 rounded-lg p-6 text-center"
            >
              <div className="bg-purple-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Diagnóstico Rápido</h3>
              <p className="text-gray-600 text-sm">
                Serviço ágil e preciso com a tecnologia RuidCar
              </p>
            </motion.div>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-12 text-center"
          >
            <p className="text-gray-600 mb-4">
              Sua oficina ainda não está no mapa?
            </p>
            <Link href="/home#contact">
              <a 
                className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
                data-testid="button-contact"
              >
                Entre em Contato
              </a>
            </Link>
          </motion.div>
        </motion.div>
      </main>

      {/* Footer simplificado */}
      <footer className="bg-gray-900 text-white mt-16 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2025 RuidCar. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
