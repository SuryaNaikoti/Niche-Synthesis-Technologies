/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/navigation/Navbar';
import { Footer } from './components/footer/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ProjectCaseStudyPage } from './pages/ProjectCaseStudyPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { LivePreviewModal } from './components/previews/LivePreviewModal';
import { FloatingWhatsApp } from './components/ui/FloatingWhatsApp';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import type { Project } from './types/project';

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

export default function App() {
  const [previewProject, setPreviewProject] = useState<Project | null>(null);

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <ScrollManager />
          <div className="min-h-screen bg-[#08090B] text-[#F5F6F8]">
            <Navbar />
            <Routes>
              <Route path="/" element={<HomePage onOpenPreview={setPreviewProject} />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/:slug" element={<ServiceDetailPage />} />
              <Route
                path="/projects/:slug"
                element={<ProjectCaseStudyPage onOpenPreview={setPreviewProject} />}
              />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy" element={<LegalPage type="privacy" />} />
              <Route path="/terms" element={<LegalPage type="terms" />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            <Footer />
            <FloatingWhatsApp />
            <LivePreviewModal
              project={previewProject}
              onClose={() => setPreviewProject(null)}
            />
          </div>
        </BrowserRouter>
      </MotionConfig>
    </ErrorBoundary>
  );
}
