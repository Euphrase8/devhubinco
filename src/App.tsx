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
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminClients from "./pages/admin/AdminClients";
import AdminRequests from "./pages/admin/AdminRequests";
import AdminMessages from "./pages/admin/AdminMessages";
import CMSServices from "./pages/admin/CMSServices";
import ClientDashboard from "./pages/client/ClientDashboard";
import ClientRequests from "./pages/client/ClientRequests";
import ClientMessages from "./pages/client/ClientMessages";
import NewRequest from "./pages/client/NewRequest";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/team" element={<Team />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
            
            {/* Admin Routes */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/analytics" element={<AdminDashboard />} />
            <Route path="/admin/clients" element={<AdminClients />} />
            <Route path="/admin/requests" element={<AdminRequests />} />
            <Route path="/admin/messages" element={<AdminMessages />} />
            <Route path="/admin/cms/services" element={<CMSServices />} />
            <Route path="/admin/cms/team" element={<CMSServices />} />
            <Route path="/admin/cms/portfolio" element={<CMSServices />} />
            <Route path="/admin/cms/location" element={<CMSServices />} />
            <Route path="/admin/notifications" element={<AdminDashboard />} />
            <Route path="/admin/settings" element={<AdminDashboard />} />
            
            {/* Client Routes */}
            <Route path="/dashboard" element={<ClientDashboard />} />
            <Route path="/dashboard/requests" element={<ClientRequests />} />
            <Route path="/dashboard/new-request" element={<NewRequest />} />
            <Route path="/dashboard/messages" element={<ClientMessages />} />
            <Route path="/dashboard/notifications" element={<ClientDashboard />} />
            <Route path="/dashboard/profile" element={<ClientDashboard />} />
            <Route path="/dashboard/support" element={<ClientDashboard />} />
            <Route path="/dashboard/settings" element={<ClientDashboard />} />
            
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
