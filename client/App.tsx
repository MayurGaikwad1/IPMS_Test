import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { DataProvider } from "./contexts/DataContext";
import Login from "./pages/Login";
import LoginWithOTP from "./pages/LoginWithOTP";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import BusinessPMODashboard from "./pages/BusinessPMODashboard";
import TLDashboard from "./pages/TLDashboard";
import CreateIdea from "./pages/CreateIdea";
import EditIdea from "./pages/EditIdea";
import IdeaDetails from "./pages/IdeaDetails";
import JiraTracking from "./pages/JiraTracking";
import Profile from "./pages/Profile";
import ApprovalsPending from "./pages/ApprovalsPending";
import AdminDashboard from "./pages/AdminDashboard";
import SystemAdminDashboard from "./pages/SystemAdminDashboard";
import MyIdeas from "./pages/MyIdeas";
import ApproachNotes from "./pages/ApproachNotes";
import Placeholder from "./pages/Placeholder";
import NotFound from "./pages/NotFound";
import ErrorBoundary from "./components/ErrorBoundary";
import LoadingSpinner from "./components/LoadingSpinner";

const queryClient = new QueryClient();

const AppRoutes = () => {
  const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({
    children,
  }) => {
    const { user, isLoading } = useAuth();

    if (isLoading) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50">
          <LoadingSpinner size="lg" text="Loading IPMS..." />
        </div>
      );
    }

    return user ? <>{children}</> : <Navigate to="/login" replace />;
  };

  const RootRedirect: React.FC = () => {
    const { user } = useAuth();
    return user ? (
      <Navigate to="/dashboard" replace />
    ) : (
      <Navigate to="/login" replace />
    );
  };

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/login-otp" element={<LoginWithOTP />} />
      <Route path="/" element={<RootRedirect />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
  <Route path="dashboard" element={<Dashboard />} />
  <Route path="business-pmo-dashboard" element={<BusinessPMODashboard />} />
  <Route path="tl-dashboard" element={<TLDashboard />} />
        <Route path="ideas/create" element={<CreateIdea />} />
        <Route path="ideas/edit/:ideaId" element={<EditIdea />} />
        <Route path="ideas" element={<MyIdeas />} />
        <Route path="my-ideas" element={<MyIdeas />} />
        <Route path="ideas/:id" element={<IdeaDetails />} />
        <Route path="jira" element={<JiraTracking />} />
        <Route path="approvals" element={<ApprovalsPending />} />
        <Route path="approach-notes" element={<ApproachNotes />} />
        <Route path="profile" element={<Profile />} />
        <Route path="admin/dashboard" element={<SystemAdminDashboard />} />
        <Route
          path="admin/users"
          element={
            <Placeholder
              title="User Management"
              description="Manage user accounts and system access."
            />
          }
        />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App = () => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider key="auth-provider">
            <DataProvider key="data-provider">
              <AppRoutes />
            </DataProvider>
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ErrorBoundary>
);

const container = document.getElementById("root")!;

// Check if root already exists to prevent React 18 createRoot warning
let root: any;
if (!(container as any)._reactRoot) {
  root = createRoot(container);
  (container as any)._reactRoot = root;
} else {
  root = (container as any)._reactRoot;
}

root.render(<App />);
