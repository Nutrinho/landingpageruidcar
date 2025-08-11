import { Router, Route, Switch } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import MaintenancePage from "@/pages/MaintenancePage";
import { Suspense, useEffect } from "react";
import { safeBootApplication } from "@/lib/safeBoot";
import "./i18n";
import { queryClient } from "./lib/queryClient";
import { TooltipProvider } from "@/components/ui/tooltip";

function App() {
  useEffect(() => {
    console.log('Inicializando sistema de boot seguro...');
    safeBootApplication();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router>
          <Suspense fallback={<div>Loading...</div>}>
            <Switch>
              <Route path="*" component={MaintenancePage} />
            </Switch>
          </Suspense>
        </Router>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;