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
import { useEffect } from "react";
import { initIPGeoLocation } from "@/lib/ipGeoLocation";

function Router() {
  return (
    <Switch>
      <Route path="/" component={PremiumLanding}/> {/* Changed to PremiumLanding */}
      <Route path="/home" component={Home}/>
      <Route path="/landing" component={LandingPage}/> {/* Original landing page moved to /landing */}
      <Route path="/map" component={MapPage}/>
      <Route path="/blog" component={BlogPage}/>
      <Route path="/blog/:slug" component={BlogPostPage}/>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  // Inicializa a detecção de país por IP quando o app é carregado
  useEffect(() => {
    // Inicia a detecção de país por IP
    initIPGeoLocation();
    
    // Adiciona um listener para quando o DOM for completamente carregado
    window.addEventListener('load', () => {
      // Reaplica a detecção de país após o carregamento completo
      // Isso garante que todos os elementos do DOM estão disponíveis
      setTimeout(() => {
        initIPGeoLocation();
      }, 1000); // Espera 1 segundo para garantir que tudo esteja renderizado
    });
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
