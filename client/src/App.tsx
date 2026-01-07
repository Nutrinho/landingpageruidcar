import { Router, Route, Switch, Redirect } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import Home from "@/pages/Home";
import HomeLanding from "@/pages/HomeLanding";
import LandingPage from "@/pages/LandingPage";
import PremiumLanding from "@/pages/PremiumLanding";
import BlogPage from "@/pages/BlogPage";
import BlogPostPage from "@/pages/BlogPostPage";
import MapPage from "@/pages/MapPage";
import AgendarPage from "@/pages/AgendarPage";
import IcaraPage from "@/pages/IcaraPage";
import EncontrePage from "@/pages/EncontrePage";
import MaintenancePage from "@/pages/MaintenancePage";
import NotFound from "@/pages/not-found";
import { Suspense, useEffect } from "react";
import "./i18n";
import { queryClient } from "./lib/queryClient";
import { TooltipProvider } from "@/components/ui/tooltip";
import { initIPGeoLocation } from './lib/ipGeoLocation';

function App() {
  useEffect(() => {
    console.log('🎯 Inicializando aplicação...');

    // Usa apenas o sistema de IP geolocalização melhorado
    initIPGeoLocation();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router>
          <Suspense fallback={<div>Loading...</div>}>
            <Switch>
              <Route path="/" component={PremiumLanding} />
              <Route path="/home" component={HomeLanding} />
              <Route path="/landing" component={LandingPage} />
              <Route path="/blog" component={BlogPage} />
              <Route path="/blog/:slug" component={BlogPostPage} />
              <Route path="/mapa">{() => <Redirect to="/encontre" />}</Route>
              <Route path="/agendar" component={AgendarPage} />
              <Route path="/icara" component={IcaraPage} />
              <Route path="/encontre" component={EncontrePage} />
              <Route component={NotFound} />
            </Switch>
          </Suspense>
        </Router>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;