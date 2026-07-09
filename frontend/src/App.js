import React, { Suspense, lazy, useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "sonner";

import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import StickyCallBar from "@/components/site/StickyCallBar";
import ExitIntentPopup from "@/components/site/ExitIntentPopup";
import { LeadModalProvider } from "@/components/site/LeadModal";
import { captureUtm } from "@/lib/analytics";
import { NAV, LEGAL_PAGES } from "@/data/company";

// Главная загружается сразу (основная точка входа), остальные страницы —
// отдельными чанками: контент посадочных/услуг/блога/юртекстов не попадает
// в основной бандл и не тормозит первый экран.
import HomePage from "@/pages/HomePage";
const LandingPage = lazy(() => import("@/pages/LandingPage"));
const ServicePage = lazy(() => import("@/pages/ServicePage"));
const CalculatorPage = lazy(() => import("@/pages/CalculatorPage"));
const ContactsPage = lazy(() => import("@/pages/ContactsPage"));
const ObjectsPage = lazy(() => import("@/pages/ObjectsPage"));
const ProjectPage = lazy(() => import("@/pages/ProjectPage"));
const BlogPage = lazy(() => import("@/pages/BlogPage"));
const BlogPostPage = lazy(() => import("@/pages/BlogPostPage"));
const LegalPage = lazy(() => import("@/pages/LegalPage"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));

const LANDING_SLUGS = NAV.buildings.map((b) => b.slug);
const SERVICE_SLUGS = [...NAV.services.map((s) => s.slug), "o-kompanii"];

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageFallback() {
  return (
    <div className="section container-site">
      <div className="h-40 flex items-center justify-center text-muted-foreground text-sm">Загрузка…</div>
    </div>
  );
}

function Layout({ children }) {
  return (
    <>
      <Header />
      <main>
        <Suspense fallback={<PageFallback />}>{children}</Suspense>
      </main>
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

              {/* Посадочные страницы под Яндекс.Директ. key сбрасывает состояние
                  форм при переходе между посадочными одного шаблона. */}
              {LANDING_SLUGS.map((slug) => (
                <Route key={slug} path={`/${slug}`} element={<LandingPage key={slug} slug={slug} />} />
              ))}

              {/* Сервисные страницы */}
              {SERVICE_SLUGS.map((slug) => (
                <Route key={slug} path={`/${slug}`} element={<ServicePage key={slug} slug={slug} />} />
              ))}

              <Route path="/raschet-stoimosti" element={<CalculatorPage />} />
              <Route path="/kontakty" element={<ContactsPage />} />
              <Route path="/obekty" element={<ObjectsPage />} />
              <Route path="/obekty/:id" element={<ProjectPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogPostPage />} />

              {/* Юридические страницы — пути и заголовки из company.js */}
              {LEGAL_PAGES.map((p) => (
                <Route key={p.key} path={p.path} element={<LegalPage key={p.key} docKey={p.key} path={p.path} />} />
              ))}

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Layout>
        </LeadModalProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
