import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Layout } from "./components/Layout";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ProjectDetailPage } from "./pages/ProjectDetailPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { ResumePage } from "./pages/ResumePage";

function PageFrame({ children }: { children: ReactNode }) {
  const reduced = usePrefersReducedMotion();
  if (reduced) return <>{children}</>;
  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      initial={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.28 }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <Layout>
      <AnimatePresence mode="wait">
        <Routes key={location.pathname} location={location}>
          <Route element={<PageFrame><HomePage /></PageFrame>} path="/" />
          <Route element={<PageFrame><AboutPage /></PageFrame>} path="/about" />
          <Route element={<PageFrame><ProjectsPage /></PageFrame>} path="/projects" />
          <Route element={<PageFrame><ProjectDetailPage /></PageFrame>} path="/projects/:slug" />
          <Route element={<PageFrame><ContactPage /></PageFrame>} path="/contact" />
          <Route element={<PageFrame><ResumePage /></PageFrame>} path="/resume" />
          <Route element={<PageFrame><NotFoundPage /></PageFrame>} path="*" />
        </Routes>
      </AnimatePresence>
    </Layout>
  );
}
