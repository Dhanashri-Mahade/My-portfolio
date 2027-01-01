import { Command, Moon, Search, Sun } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { profile, skillAnchor, skillGroups } from "../data";
import type { Theme } from "../hooks/useTheme";

type CommandItem = {
  id: string;
  label: string;
  hint?: string;
  action: () => void;
};

export function CommandMenu({
  open,
  onClose,
  theme,
  onToggleTheme,
}: {
  open: boolean;
  onClose: () => void;
  theme: Theme;
  onToggleTheme: () => void;
}) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const items = useMemo<CommandItem[]>(() => {
    const go = (path: string) => () => {
      navigate(path);
      onClose();
    };
    const openUrl = (url: string) => () => {
      window.open(url, "_blank", "noopener,noreferrer");
      onClose();
    };

    return [
      { id: "home", label: "Go to Home", action: go("/") },
      { id: "about", label: "Go to About", action: go("/about") },
      { id: "projects", label: "Go to Projects", action: go("/projects") },
      { id: "contact", label: "Go to Contact", action: go("/contact") },
      { id: "skills", label: "Go to Skills section", hint: "About", action: go("/about#skills") },
      ...skillGroups.map((group) => ({
        id: skillAnchor(group.title),
        label: `Skills: ${group.title}`,
        hint: group.skills.join(", "),
        action: go(`/about#${skillAnchor(group.title)}`),
      })),
      { id: "theme", label: `Switch to ${theme === "dark" ? "light" : "dark"} mode`, action: () => { onToggleTheme(); onClose(); } },
      { id: "resume", label: "Open resume", action: go("/resume") },
      { id: "github-work", label: "Open work GitHub", hint: profile.githubWorkUser, action: openUrl(profile.githubWork) },
      { id: "github-personal", label: "Open personal GitHub", hint: profile.githubPersonalUser, action: openUrl(profile.githubPersonal) },
      { id: "linkedin", label: "Open LinkedIn", action: openUrl(profile.linkedin) },
      { id: "instagram", label: "Open Instagram", hint: profile.instagramHandle, action: openUrl(profile.instagram) },
      { id: "email", label: "Copy email", hint: profile.email, action: () => { void navigator.clipboard.writeText(profile.email); onClose(); } },
    ];
  }, [navigate, onClose, onToggleTheme, theme]);

  const filtered = items.filter((item) => item.label.toLowerCase().includes(query.toLowerCase()) || item.hint?.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    if (!open) {
      setQuery("");
      setActive(0);
    }
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActive((current) => Math.min(filtered.length - 1, current + 1));
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        setActive((current) => Math.max(0, current - 1));
      }
      if (event.key === "Enter" && filtered[active]) {
        event.preventDefault();
        filtered[active].action();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, filtered, onClose, open]);

  if (!open) return null;

  return (
    <div className="command-overlay" onClick={onClose} role="presentation">
      <div aria-label="Command menu" className="command-panel" onClick={(event) => event.stopPropagation()} role="dialog">
        <div style={{ display: "flex", alignItems: "center", paddingLeft: 16 }}>
          <Search size={16} />
          <input
            autoFocus
            className="command-input"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Jump to a page, skill, or action..."
            value={query}
          />
        </div>
        <div className="command-list">
          {filtered.length === 0 ? <p className="command-empty">No matching commands.</p> : null}
          {filtered.map((item, index) => (
            <button
              className={`command-item ${index === active ? "is-active" : ""}`}
              key={item.id}
              onClick={item.action}
              type="button"
            >
              <span>{item.label}</span>
              <small>{item.hint ?? (item.id === "theme" ? (theme === "dark" ? <Sun size={14} /> : <Moon size={14} />) : <Command size={14} />)}</small>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
