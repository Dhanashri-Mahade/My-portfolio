import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";

export function NotFoundPage() {
  return (
    <main className="not-found container">
      <Seo description="This page does not exist on Dhanashri Mahade's portfolio." path="/404" title="Page not found" />
      <span className="eyebrow">404 — NOT FOUND</span>
      <h1>This page wandered off.</h1>
      <p>Let’s get you back to somewhere useful.</p>
      <Link className="button button-primary" to="/">Back home <ArrowRight size={16} /></Link>
    </main>
  );
}
