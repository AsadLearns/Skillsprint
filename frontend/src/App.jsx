import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Toaster } from "sonner";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import ErrorBoundary from "./components/ErrorBoundary";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import FeaturesPage from "./pages/FeaturesPage";
import ProcessPage from "./pages/ProcessPage";
import FaqPage from "./pages/FaqPage";
import Dashboard from "./pages/Dashboard";
import Roadmap from "./pages/Roadmap";
import Quiz from "./pages/Quiz";
import Profile from "./pages/Profile";
import PromptBuilderPage from "./pages/PromptBuilderPage";
import Skills from "./pages/Skills";

import ScrollReveal from "./components/ScrollReveal";
import CardTilt from "./components/CardTilt";
import Cursor3DManager from "./components/Cursor3DManager";
import LiveAuroraCanvas from "./components/LiveAuroraCanvas";
import CookieConsent from "./components/CookieConsent";
import ComplianceModal from "./components/ComplianceModal";
import CommandPalette from "./components/CommandPalette";
import FocusTimer from "./components/FocusTimer";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    try {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    } catch {
      window.scrollTo(0, 0);
    }
  }, [pathname]);
  return null;
}

function App() {
  const [isComplianceOpen, setIsComplianceOpen] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  useEffect(() => {
    const handler = () => setIsComplianceOpen(true);
    const paletteHandler = () => setIsPaletteOpen(true);
    const keyHandler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener("skillsprint:open-compliance", handler);
    window.addEventListener("skillsprint:open-command-palette", paletteHandler);
    window.addEventListener("keydown", keyHandler);
    return () => {
      window.removeEventListener("skillsprint:open-compliance", handler);
      window.removeEventListener("skillsprint:open-command-palette", paletteHandler);
      window.removeEventListener("keydown", keyHandler);
    };
  }, []);

  return (
    <ErrorBoundary>
      <AuthProvider>
        {/* Cross-browser fixed Purple BAPE Camo background layer */}
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 pointer-events-none bape-camo-bg"
          style={{
            backgroundImage: "url('/bape-purple-camo.jpg')",
            backgroundPosition: "center center",
            backgroundRepeat: "repeat",
            backgroundSize: "640px auto",
          }}
        />
        <LiveAuroraCanvas />
        <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none bg-[#1c0836]/20"></div>
        <ScrollToTop />
        <ScrollReveal />
        <CardTilt />
        <Cursor3DManager />
        
        <div className="relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/builder" element={<PromptBuilderPage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/how-it-works" element={<ProcessPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/roadmap" element={<ProtectedRoute><Roadmap /></ProtectedRoute>} />
            <Route path="/quiz" element={<ProtectedRoute><Quiz /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/skills" element={<Skills />} />
            {/* Catch-all redirect to prevent blank page on unrecognized paths */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>

        {/* Global Privacy/Cookie Banner, Compliance Modal, Command Palette, Focus Timer & Toasts */}
        <Toaster position="top-right" richColors closeButton />
        <CookieConsent onOpenCompliance={() => setIsComplianceOpen(true)} />
        <ComplianceModal isOpen={isComplianceOpen} onClose={() => setIsComplianceOpen(false)} />
        <CommandPalette
          isOpen={isPaletteOpen}
          onClose={() => setIsPaletteOpen(false)}
          onOpenCompliance={() => setIsComplianceOpen(true)}
        />
        <FocusTimer />
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;