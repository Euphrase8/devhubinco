import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import Team from "./pages/Team";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

// Individual Service Pages
import MobileDevelopmentPage from "./pages/services/MobileDevelopment";
import WebDevelopmentPage from "./pages/services/WebDevelopment";
import SystemDevelopmentPage from "./pages/services/SystemDevelopment";
import HostingPage from "./pages/services/HostingPage";
import DatabaseIssuesPage from "./pages/services/DatabaseIssuesPage";
import APIDevelopmentPage from "./pages/services/APIDevelopmentPage";

// Layout Components
import ScrollToTop from "@/components/layout/ScrollToTop";

// Legal Pages
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";

// Auth Pages
import LoginPage from "./pages/auth/LoginPage";
import DashboardPage from "./pages/Dashboard";
import ProfilePage from "./pages/Profile";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/mobile" element={<MobileDevelopmentPage />} />
            <Route path="/services/web" element={<WebDevelopmentPage />} />
            <Route path="/services/systems" element={<SystemDevelopmentPage />} />
            <Route path="/services/hosting" element={<HostingPage />} />
            <Route path="/services/database" element={<DatabaseIssuesPage />} />
            <Route path="/services/api" element={<APIDevelopmentPage />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/team" element={<Team />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
            {/* Auth Routes */}
            <Route path="/auth/login" element={<LoginPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
