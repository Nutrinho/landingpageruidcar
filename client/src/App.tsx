import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import MapPage from "@/pages/MapPage";
import LandingPage from "@/pages/LandingPage";
import BlogPage from "@/pages/BlogPage";
import BlogPostPage from "@/pages/BlogPostPage";
import PremiumLanding from "@/pages/PremiumLanding";
import SimplePage from "@/pages/SimplePage";
import { useEffect, useState } from "react";
import { safeBootApplication } from "@/lib/safeBoot";

function Router() {
  // Estado para controlar se devemos usar a versão simplificada ou completa
  const [useSimplePage, setUseSimplePage] = useState(false);
  
  // Verifica se estamos em produção ou desenvolvimento
  useEffect(() => {
    try {
      // Tentamos detectar se estamos em ambiente de produção
      const isProduction = window.location.hostname.includes('replit.app') || 
                         window.location.hostname.includes('replit.dev') || 
                         window.location.hostname === 'ruidcar.com.br';
      
      // Em produção, usamos a página simplificada que funciona garantidamente
      setUseSimplePage(isProduction);
      console.log('Ambiente detectado:', isProduction ? 'produção' : 'desenvolvimento');
      
      // Se estamos em produção, deixamos uma mensagem no console
      if (isProduction) {
        console.log('Usando versão simplificada da página para garantir funcionamento');
      }
    } catch (error) {
      // Se houver qualquer erro, usamos a versão simplificada por segurança
      setUseSimplePage(true);
      console.error('Erro ao detectar ambiente:', error);
    }
  }, []);
  
  // Se estamos usando a versão simplificada, mostramos apenas as rotas essenciais
  if (useSimplePage) {
    return (
      <Switch>
        <Route path="/" component={SimplePage} />
        <Route path="*" component={SimplePage} />
      </Switch>
    );
  }
  
  // Versão completa para desenvolvimento
  return (
    <Switch>
      <Route path="/" component={PremiumLanding}/> 
      <Route path="/home" component={Home}/>
      <Route path="/landing" component={LandingPage}/>
      <Route path="/map" component={MapPage}/>
      <Route path="/blog" component={BlogPage}/>
      <Route path="/blog/:slug" component={BlogPostPage}/>
      <Route path="/simple" component={SimplePage}/>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  // Inicializa o boot seguro da aplicação
  useEffect(() => {
    try {
      // Nosso novo método de boot seguro que funcionará em qualquer ambiente
      console.log("Inicializando sistema de boot seguro...");
      safeBootApplication();
    } catch (error) {
      // Este erro nunca deve acontecer, mas por segurança tratamos aqui
      console.error("Erro no sistema de boot seguro:", error);
      // Mesmo com erro, a aplicação continuará funcionando
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
