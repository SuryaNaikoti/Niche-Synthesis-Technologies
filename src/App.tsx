/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { PrismaPageNav } from './components/prisma/PrismaPageNav';
import { PrismaFooter } from './components/prisma/PrismaFooter';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { WorkPage } from './pages/WorkPage';
import { ProjectCaseStudyPage } from './pages/ProjectCaseStudyPage';
import { ExpertisePage } from './pages/ExpertisePage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { FloatingWhatsApp } from './components/ui/FloatingWhatsApp';
import { ErrorBoundary } from './components/ui/ErrorBoundary';

// Route-level code splitting: keeps @supabase/supabase-js & CMS out of the initial marketing bundle
const AdminAuthProvider = lazy(() =>
  import('./components/admin/AdminAuthContext').then((m) => ({ default: m.AdminAuthProvider })),
);
const AdminRouteGuard = lazy(() =>
  import('./components/admin/AdminRouteGuard').then((m) => ({ default: m.AdminRouteGuard })),
);
const AdminLoginPage = lazy(() =>
  import('./pages/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage })),
);
const AdminDashboardPage = lazy(() =>
  import('./pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage })),
);
const BlogPage = lazy(() =>
  import('./pages/BlogPage').then((m) => ({ default: m.BlogPage })),
);
const BlogArticlePage = lazy(() =>
  import('./pages/BlogArticlePage').then((m) => ({ default: m.BlogArticlePage })),
);

function RouteLoadingFallback() {
  return (
    <div
      className="min-h-screen bg-[#000000] text-[#DEDBC8] flex items-center justify-center p-6"
      role="status"
      aria-live="polite"
    >
      <span className="text-xs uppercase tracking-[0.2em] text-[#7D7B72]">Loading…</span>
    </div>
  );
}

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function AppShell() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const isAdmin = pathname === '/admin' || pathname.startsWith('/admin/');

  if (isAdmin) {
    return (
      <Suspense fallback={<RouteLoadingFallback />}>
        <AdminAuthProvider>
          <div className="min-h-screen bg-[#000000] text-[#DEDBC8]">
            <Routes>
              <Route path="/admin" element={<AdminLoginPage />} />
              <Route
                path="/admin/dashboard"
                element={
                  <AdminRouteGuard>
                    <AdminDashboardPage />
                  </AdminRouteGuard>
                }
              />
              <Route path="/admin/*" element={<Navigate to="/admin" replace />} />
            </Routes>
          </div>
        </AdminAuthProvider>
      </Suspense>
    );
  }

  if (isHome) {
    return (
      <div className="min-h-screen bg-[#000000] text-[#DEDBC8]">
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#000000] text-[#DEDBC8]">
      <PrismaPageNav />
      <Suspense fallback={<RouteLoadingFallback />}>
        <Routes>
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/projects/:slug" element={<ProjectCaseStudyPage />} />
          <Route path="/expertise" element={<ExpertisePage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/category/:slug" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogArticlePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<LegalPage type="privacy" />} />
          <Route path="/terms" element={<LegalPage type="terms" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <PrismaFooter />
      <FloatingWhatsApp />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <ScrollManager />
          <AppShell />
        </BrowserRouter>
      </MotionConfig>
    </ErrorBoundary>
  );
}
