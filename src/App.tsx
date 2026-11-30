import { BrowserRouter, Navigate, Routes, Route, useLocation } from "react-router-dom";
import PortfolioNavigation from "./components/redesign/PortfolioNavigation";
import SiteFooter from "./components/redesign/SiteFooter";
import { SCHOOL_ENABLED } from "./lib/features";
import { AuthProvider } from "./hooks/useAuth";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { SUPABASE_CONFIG_ERROR } from "./lib/supabase";
import HomePage from "./pages/HomePage";
import PortfolioPage from "./pages/PortfolioPage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import ContactPage from "./pages/ContactPage";
import AdminPage from "./pages/AdminPage";
import LoginPage from "./pages/LoginPage";
import LearnPage from "./pages/learn/LearnPage";
import LearnLoginPage from "./pages/learn/LearnLoginPage";
import LessonModulePage from "./pages/learn/LessonModulePage";
import CommunityPage from "./pages/learn/CommunityPage";
import AdminLessonsPage from "./pages/admin/AdminLessonsPage";
import AdminLessonEditorPage from "./pages/admin/AdminLessonEditorPage";
import AdminCommunityPage from "./pages/admin/AdminCommunityPage";
import AdminSubmissionsPage from "./pages/admin/AdminSubmissionsPage";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";

function AppContent() {
  const { pathname } = useLocation();
  // Pages already moved to the redesign; the rest keep the original chrome until they are redesigned.
  const redesigned =
    pathname === "/" || pathname === "/contact" || pathname === "/portfolio" || pathname.startsWith("/portfolio/");
  return (
    <div className={redesigned ? "redesign min-h-screen" : "min-h-screen bg-gray-900 text-white"}>
      {redesigned ? <PortfolioNavigation /> : <NavBar />}
      <main id="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/portfolio/:slug" element={<ProjectDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
          {SCHOOL_ENABLED ? (
            <>
              <Route path="/learn" element={<LearnPage />} />
              <Route path="/learn/login" element={<LearnLoginPage />} />
              <Route path="/learn/community" element={<CommunityPage />} />
              <Route path="/learn/module/:slug" element={<LessonModulePage />} />
            </>
          ) : (
            <Route path="/learn/*" element={<Navigate to="/" replace />} />
          )}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/lessons"
            element={
              <ProtectedRoute>
                <AdminLessonsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/lessons/new"
            element={
              <ProtectedRoute>
                <AdminLessonEditorPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/lessons/:id/edit"
            element={
              <ProtectedRoute>
                <AdminLessonEditorPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/submissions"
            element={
              <ProtectedRoute>
                <AdminSubmissionsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/community"
            element={
              <ProtectedRoute>
                <AdminCommunityPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
      {redesigned ? <SiteFooter /> : <Footer />}
    </div>
  );
}

export default function App() {
  if (SUPABASE_CONFIG_ERROR) {
    return (
      <div className="min-h-screen bg-gray-950 px-6 py-24 text-white">
        <div className="mx-auto max-w-2xl rounded-2xl border border-red-500/30 bg-red-950/30 p-8">
          <p className="text-sm uppercase tracking-[0.3em] text-red-300">Configuration Error</p>
          <h1 className="mt-4 text-3xl font-bold">Supabase environment variables are missing</h1>
          <p className="mt-4 text-lg text-gray-200">
            Set <code>VITE_SUPABASE_URL</code> and either <code>VITE_SUPABASE_ANON_KEY</code>
            {" "}or <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY</code> in the
            deployment environment, then redeploy.
          </p>
          <p className="mt-3 text-sm text-gray-300">{SUPABASE_CONFIG_ERROR}</p>
        </div>
      </div>
    );
  }

  return (
    <AuthProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AuthProvider>
  );
}
