import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { navItems } from "../data";
import type { Theme } from "../hooks/useTheme";
import { CommandMenu } from "./CommandMenu";
import { Logo } from "./Logo";

export function Header({ theme, onToggleTheme }: { theme: Theme; onToggleTheme: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMenuOpen(false);
    if (!location.hash) window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.hash, location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen(true);
        setMenuOpen(false);
      }
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    function onPointer(event: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) setMenuOpen(false);
    }
    document.addEventListener("mousedown", onPointer);
    return () => document.removeEventListener("mousedown", onPointer);
  }, [menuOpen]);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`} ref={headerRef}>
      <div className="container header-inner">
        <Logo />
        <div className="header-mobile-actions">
          <button aria-label="Open command menu" className="icon-button" onClick={() => setCommandOpen(true)} type="button">
            <Search size={18} />
          </button>
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className="icon-button mobile-menu-button"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
        <nav aria-label="Main navigation" className={`main-nav ${menuOpen ? "is-open" : ""}`}>
          <div className="nav-links">
            {navItems.map((item) => (
              <NavLink className="nav-link" end={item.to === "/"} key={item.to} to={item.to}>
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive ? <motion.span className="nav-underline" layoutId="nav-underline" /> : null}
                  </>
                )}
              </NavLink>
            ))}
          </div>
          <div className="header-desktop-actions">
            <button className="command-trigger" onClick={() => setCommandOpen(true)} type="button">
              <Search size={15} />
              <span>Search</span>
              <kbd>Ctrl K</kbd>
            </button>
            <button
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="icon-button theme-button"
              onClick={onToggleTheme}
              type="button"
            >
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </div>
          <div className="nav-mobile-actions">
            <button
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="icon-button theme-button"
              onClick={onToggleTheme}
              type="button"
            >
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </div>
        </nav>
      </div>
      <CommandMenu onClose={() => setCommandOpen(false)} onToggleTheme={onToggleTheme} open={commandOpen} theme={theme} />
    </header>
  );
}
