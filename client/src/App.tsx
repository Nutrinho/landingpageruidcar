import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import GeoTestHelper from "@/components/GeoTestHelper";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import MapPage from "@/pages/MapPage";
import LandingPage from "@/pages/LandingPage";
import BlogPage from "@/pages/BlogPage";
import BlogPostPage from "@/pages/BlogPostPage";
import PremiumLanding from "@/pages/PremiumLanding";
import { useEffect } from "react";
import { safeBootApplication } from "@/lib/safeBoot";
import { initGeoDetection } from "@/lib/geoDetection";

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
  // Inicializa o boot seguro da aplicação
  useEffect(() => {
    try {
      // Nosso novo método de boot seguro que funcionará em qualquer ambiente
      console.log("Inicializando sistema de boot seguro...");
      safeBootApplication();
      
      // Inicializa também o sistema baseado na implementação do geo.js
      console.log("Inicializando sistema de geo.js...");
      initGeoDetection();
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
        <GeoTestHelper />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
