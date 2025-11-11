import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import HomePage from "@/pages/HomePage";
import CatalogPage from "@/pages/CatalogPage";
import LoginPage from "@/pages/LoginPage";
import PlayerPage from "@/pages/PlayerPage";
import AccountPage from "@/pages/AccountPage";
import AdminPage from "@/pages/AdminPage";
import OwnerLoginPage from "@/pages/OwnerLoginPage";
import OwnerDashboardPage from "@/pages/OwnerDashboardPage";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/catalogo" component={CatalogPage} />
      <Route path="/login" component={LoginPage} />
      <Route path="/player/:id" component={PlayerPage} />
      <Route path="/conta" component={AccountPage} />
      <Route path="/admin" component={AdminPage} />
      <Route path="/proprietario" component={OwnerLoginPage} />
      <Route path="/painel-proprietario" component={OwnerDashboardPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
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
