import { ArrowUp } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { useTheme } from "../hooks/useTheme";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function Layout({ children }: { children: ReactNode }) {
  const { theme, toggleTheme } = useTheme();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <motion.div className="scroll-progress" style={{ scaleX, width: "100%" }} />
      <Header onToggleTheme={toggleTheme} theme={theme} />
      <div id="main-content">{children}</div>
      <Footer />
      <button
        aria-label="Back to top"
        className={`icon-button back-to-top ${showTop ? "is-visible" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        type="button"
      >
        <ArrowUp size={18} />
      </button>
    </>
  );
}
