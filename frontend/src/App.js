import React, { useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "sonner";

import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import StickyCallBar from "@/components/site/StickyCallBar";
import ExitIntentPopup from "@/components/site/ExitIntentPopup";
import { LeadModalProvider } from "@/components/site/LeadModal";
import { captureUtm } from "@/lib/analytics";

import HomePage from "@/pages/HomePage";
import LandingPage from "@/pages/LandingPage";
import ServicePage from "@/pages/ServicePage";
import CalculatorPage from "@/pages/CalculatorPage";
import ContactsPage from "@/pages/ContactsPage";
import ObjectsPage from "@/pages/ObjectsPage";
import ProjectPage from "@/pages/ProjectPage";
import BlogPage from "@/pages/BlogPage";
import BlogPostPage from "@/pages/BlogPostPage";
import LegalPage from "@/pages/LegalPage";
import NotFoundPage from "@/pages/NotFoundPage";

import { LANDINGS } from "@/data/landings";
import { SERVICES } from "@/data/services";
import { LEGAL } from "@/data/legal";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Layout({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <StickyCallBar />
      <ExitIntentPopup />
    </>
  );
}

function App() {
  useEffect(() => {
    captureUtm();
  }, []);

  return (
    <div className="App">
      <Toaster position="top-center" richColors />
      <BrowserRouter>
        <ScrollToTop />
        <LeadModalProvider>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />

              {/* Посадочные страницы под Яндекс.Директ */}
              {Object.entries(LANDINGS).map(([slug, data]) => (
                <Route key={slug} path={`/${slug}`} element={<LandingPage slug={slug} data={data} />} />
              ))}

              {/* Сервисные страницы */}
              {Object.entries(SERVICES).map(([slug, data]) => (
                <Route key={slug} path={`/${slug}`} element={<ServicePage slug={slug} data={data} />} />
              ))}

              <Route path="/raschet-stoimosti" element={<CalculatorPage />} />
              <Route path="/kontakty" element={<ContactsPage />} />
              <Route path="/obekty" element={<ObjectsPage />} />
              <Route path="/obekty/:id" element={<ProjectPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogPostPage />} />

              {/* Юридические страницы */}
              <Route path="/politika-konfidencialnosti" element={<LegalPage doc={LEGAL.privacy} path="/politika-konfidencialnosti/" />} />
              <Route path="/soglasie" element={<LegalPage doc={LEGAL.consent} path="/soglasie/" />} />
              <Route path="/polzovatelskoe-soglashenie" element={<LegalPage doc={LEGAL.terms} path="/polzovatelskoe-soglashenie/" />} />

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Layout>
        </LeadModalProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
