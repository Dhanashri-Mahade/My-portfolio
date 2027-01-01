import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { PageIntro } from "../components/PageIntro";
import { Seo } from "../components/Seo";
import { profile } from "../data";
import { whatsappUrl } from "../lib/resume";

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <button className="copy-button" onClick={copy} type="button">
      {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? "Copied" : label}
    </button>
  );
}

export function ContactPage() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const mobile = String(formData.get("mobile") || "").trim();
    const nextErrors: Record<string, string> = {};

    if (name.length < 2) nextErrors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Please enter a valid email.";
    if (subject.length < 3) nextErrors.subject = "Please add a short subject.";
    if (message.length < 12) nextErrors.message = "Please write a little more detail.";
    if (mobile && !/^[0-9+\-\s]{8,16}$/.test(mobile)) nextErrors.mobile = "Please enter a valid mobile number.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const body = `From: ${name} (${email})${mobile ? `\nMobile: ${mobile}` : ""}\n\n${message}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const socials: { label: string; description: string; href: string; icon: ReactNode }[] = [
    { label: "Work GitHub", description: "Professional repositories and activity.", href: profile.githubWork, icon: <Github size={18} /> },
    { label: "Personal GitHub", description: "Personal experiments and learning.", href: profile.githubPersonal, icon: <Github size={18} /> },
    { label: "LinkedIn", description: "Connect with my professional journey.", href: profile.linkedin, icon: <Linkedin size={18} /> },
    { label: "Instagram", description: profile.instagramHandle, href: profile.instagram, icon: <Instagram size={18} /> },
  ];

  return (
    <main>
      <Seo
        description={`Contact ${profile.name} by email, phone, WhatsApp, or the message form. She is based in ${profile.location}.`}
        path="/contact"
        title="Contact"
      />
      <PageIntro
        title={<>Let&apos;s make something<br /><span>meaningful.</span></>}
        description="Have a project idea, a collaboration opportunity, or just want to talk software? I’d be happy to hear from you."
      />
      <section className="section container contact-layout">
        <div className="contact-sidebar">
          <div className="contact-intro">
            <h2>Start a conversation.</h2>
            <p>Choose the way that works best for you. I usually reply within 24–48 hours.</p>
          </div>
          <div className="contact-info-card">
            <span className="contact-info-icon"><MapPin size={18} /></span>
            <div><span className="footer-label">LOCATION</span><p>{profile.location}</p></div>
          </div>
          <div className="contact-info-card">
            <span className="contact-info-icon"><Mail size={18} /></span>
            <div><span className="footer-label">EMAIL</span><p>{profile.email}</p></div>
            <div className="contact-actions">
              <CopyButton label="Copy" value={profile.email} />
              <a className="copy-button" href={`mailto:${profile.email}`}>Mail</a>
            </div>
          </div>
          <div className="contact-info-card">
            <span className="contact-info-icon"><Phone size={18} /></span>
            <div><span className="footer-label">MOBILE</span><p>{profile.mobileDisplay}</p></div>
            <div className="contact-actions">
              <CopyButton label="Copy" value={profile.mobile} />
              <a className="copy-button" href={`tel:+91${profile.mobile}`}>Call</a>
            </div>
          </div>
          <div className="contact-info-card">
            <span className="contact-info-icon"><MessageCircle size={18} /></span>
            <div><span className="footer-label">WHATSAPP</span><p>{profile.mobileDisplay}</p></div>
            <div className="contact-actions">
              <a className="copy-button" href={whatsappUrl()} rel="noreferrer" target="_blank">Chat</a>
            </div>
          </div>
          <Link className="contact-info-card" to="/resume">
            <span className="contact-info-icon"><ExternalLink size={18} /></span>
            <div><span className="footer-label">RESUME</span><p>View resume on this site</p></div>
            <ExternalLink className="contact-external" size={15} />
          </Link>
          <div className="availability-card"><span className="status-dot" /><div><strong>Open to good conversations</strong><p>Professional opportunities, collaborations, and technical discussions.</p></div></div>
          <div className="social-list">
            {socials.map((social) => (
              <a className="social-link" href={social.href} key={social.label} rel="noreferrer" target="_blank">
                {social.icon}
                <span><strong>{social.label}</strong><small>{social.description}</small></span>
                <ExternalLink size={15} />
              </a>
            ))}
          </div>
        </div>
        <form className="contact-form" noValidate onSubmit={handleSubmit}>
          <h2>What’s on your mind?</h2>
          {sent ? <div className="form-success-icon"><Check size={20} /></div> : null}
          <div className="form-row">
            <label>Full name<input autoComplete="name" name="name" placeholder="Your name" required />{errors.name ? <span className="field-error">{errors.name}</span> : null}</label>
            <label>Email address<input autoComplete="email" name="email" placeholder="you@example.com" required type="email" />{errors.email ? <span className="field-error">{errors.email}</span> : null}</label>
          </div>
          <label><span>Mobile number <span style={{ color: "var(--faint)", fontWeight: 400 }}>(optional)</span></span><input autoComplete="tel" name="mobile" placeholder="Optional" />{errors.mobile ? <span className="field-error">{errors.mobile}</span> : null}</label>
          <label>Subject<input name="subject" placeholder="What would you like to discuss?" required />{errors.subject ? <span className="field-error">{errors.subject}</span> : null}</label>
          <label>Message<textarea name="message" placeholder="A little context goes a long way..." required rows={6} />{errors.message ? <span className="field-error">{errors.message}</span> : null}</label>
          <button className="button button-primary form-submit" type="submit">Prepare message <Send size={15} /></button>
          {sent ? <p aria-live="polite" className="form-message">Your email app should open with your message ready to send.</p> : <p className="form-note">Your message opens in your email app so you can review it before sending.</p>}
        </form>
      </section>
    </main>
  );
}
