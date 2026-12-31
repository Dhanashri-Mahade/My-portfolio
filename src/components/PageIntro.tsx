import type { ReactNode } from "react";

export function PageIntro({ title, description }: { title: ReactNode; description: string }) {
  return (
    <section className="page-intro container">
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}
