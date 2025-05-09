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
    try {
      // Inicia a detecção de país por IP de forma mais segura
      setTimeout(() => {
        if (typeof window !== 'undefined') {
          initIPGeoLocation().catch(err => {
            console.error("Erro ao inicializar geolocalização IP:", err);
          });
        }
      }, 1500); // Damos um tempo maior para o DOM carregar completamente
    } catch (error) {
      console.error("Erro no useEffect de geolocalização:", error);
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
