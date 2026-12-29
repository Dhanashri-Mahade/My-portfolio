import type { ReactNode } from "react";

export function PageIntro({ label, title, description }: { label: string; title: ReactNode; description: string }) {
  return (
    <section className="page-intro container">
      <span className="eyebrow">{label}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}
