import { Github, Heart, Instagram, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { navItems, profile } from "../data";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>Building reliable software with clean architecture and thoughtful engineering.</p>
        </div>
        <div className="footer-links">
          <span className="footer-label">NAVIGATION</span>
          {navItems.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
          <Link to="/resume">Resume</Link>
        </div>
        <div className="footer-links">
          <span className="footer-label">ELSEWHERE</span>
          <a href={profile.githubWork} rel="noreferrer" target="_blank"><Github size={14} /> GitHub work</a>
          <a href={profile.githubPersonal} rel="noreferrer" target="_blank"><Github size={14} /> GitHub personal</a>
          <a href={profile.linkedin} rel="noreferrer" target="_blank"><Linkedin size={14} /> LinkedIn</a>
          <a href={profile.instagram} rel="noreferrer" target="_blank"><Instagram size={14} /> Instagram</a>
          <a href={`mailto:${profile.email}`}><Mail size={14} /> Email</a>
        </div>
      </div>
      <div aria-hidden="true" className="container footer-wordmark">{profile.name}</div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Dhanashri Mahade. All rights reserved.</span>
        <span>Designed with care <Heart aria-label="love" className="footer-heart" size={13} /></span>
      </div>
    </footer>
  );
}
