import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import MaintenancePage from "@/pages/MaintenancePage";
import BlogPage from "@/pages/BlogPage";
import BlogPostPage from "@/pages/BlogPostPage";
import PremiumLanding from "@/pages/PremiumLanding";
import LandingPage from "@/pages/LandingPage";
import IcaraPage from "@/pages/IcaraPage";
import MapPage from "@/pages/MapPage";
import AgendarPage from "@/pages/AgendarPage";
import { useEffect } from "react";
import { safeBootApplication } from "@/lib/safeBoot";
import { initDirectGeoScript } from "@/lib/directGeoScript";

function Router() {
  return (
    <Switch>
      <Route path="/" component={PremiumLanding}/> {/* Changed to PremiumLanding */}
      <Route path="/home" component={MaintenancePage}/>
      <Route path="/landing" component={LandingPage}/> {/* Original landing page moved to /landing */}
      <Route path="/map" component={MapPage}/>
      <Route path="/blog" component={BlogPage}/>
      <Route path="/blog/:slug" component={BlogPostPage}/>
      <Route path="/icara" component={IcaraPage}/>
      <Route path="/agendar" component={AgendarPage}/>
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

      // Inicializa a implementação direta do geo.js original
      console.log("Inicializando implementação direta do geo.js original...");
      initDirectGeoScript();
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