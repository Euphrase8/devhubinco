import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

// Public Pages
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import ServicePage from "./pages/ServicePage";
import Portfolio from "./pages/Portfolio";
import Team from "./pages/Team";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Docs from "./pages/Docs";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import NotFound from "./pages/NotFound";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminClients from "./pages/admin/AdminClients";
import AdminRequests from "./pages/admin/AdminRequests";
import AdminMessages from "./pages/admin/AdminMessages";
import CMSServices from "./pages/admin/CMSServices";

// Client Pages
import ClientDashboard from "./pages/client/ClientDashboard";
import ClientRequests from "./pages/client/ClientRequests";
import ClientMessages from "./pages/client/ClientMessages";
import NewRequest from "./pages/client/NewRequest";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000,   // 10 minutes (formerly cacheTime)
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* ── Public Routes ─────────────────────────────── */}
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServicePage />} />

            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/team" element={<Team />} />
            <Route path="/contact" element={<Contact />} />

            {/* Blog */}
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />

            {/* Docs */}
            <Route path="/docs" element={<Docs />} />
            <Route path="/docs/:section/:slug" element={<Docs />} />

            {/* Auth */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />

            {/* ── Admin Routes (role: admin) ─────────────────── */}
            <Route path="/admin" element={<ProtectedRoute requiredRole="admin"><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/analytics" element={<ProtectedRoute requiredRole="admin"><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/clients" element={<ProtectedRoute requiredRole="admin"><AdminClients /></ProtectedRoute>} />
            <Route path="/admin/requests" element={<ProtectedRoute requiredRole="admin"><AdminRequests /></ProtectedRoute>} />
            <Route path="/admin/messages" element={<ProtectedRoute requiredRole="admin"><AdminMessages /></ProtectedRoute>} />
            <Route path="/admin/notifications" element={<ProtectedRoute requiredRole="admin"><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/settings" element={<ProtectedRoute requiredRole="admin"><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/cms/services" element={<ProtectedRoute requiredRole="admin"><CMSServices /></ProtectedRoute>} />
            <Route path="/admin/cms/team" element={<ProtectedRoute requiredRole="admin"><CMSServices /></ProtectedRoute>} />
            <Route path="/admin/cms/portfolio" element={<ProtectedRoute requiredRole="admin"><CMSServices /></ProtectedRoute>} />
            <Route path="/admin/cms/location" element={<ProtectedRoute requiredRole="admin"><CMSServices /></ProtectedRoute>} />

            {/* ── Client Routes (role: client OR admin) ─────── */}
            <Route path="/dashboard" element={<ProtectedRoute requiredRole="any"><ClientDashboard /></ProtectedRoute>} />
            <Route path="/dashboard/requests" element={<ProtectedRoute requiredRole="any"><ClientRequests /></ProtectedRoute>} />
            <Route path="/dashboard/new-request" element={<ProtectedRoute requiredRole="any"><NewRequest /></ProtectedRoute>} />
            <Route path="/dashboard/messages" element={<ProtectedRoute requiredRole="any"><ClientMessages /></ProtectedRoute>} />
            <Route path="/dashboard/notifications" element={<ProtectedRoute requiredRole="any"><ClientDashboard /></ProtectedRoute>} />
            <Route path="/dashboard/profile" element={<ProtectedRoute requiredRole="any"><ClientDashboard /></ProtectedRoute>} />
            <Route path="/dashboard/support" element={<ProtectedRoute requiredRole="any"><ClientDashboard /></ProtectedRoute>} />
            <Route path="/dashboard/settings" element={<ProtectedRoute requiredRole="any"><ClientDashboard /></ProtectedRoute>} />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
