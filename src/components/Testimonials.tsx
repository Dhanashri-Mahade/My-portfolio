import { testimonials, type TestimonialKind } from "../data";
import { Reveal } from "./Reveal";

const LABELS: Record<TestimonialKind, string> = {
  coworker: "Coworker",
  client: "Client",
};

export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <div className="testimonial-grid">
      {testimonials.map((item, index) => (
        <Reveal delay={index * 0.05} key={`${item.kind}-${item.name}`}>
          <figure className="testimonial-card">
            <span className={`testimonial-kind is-${item.kind}`}>{LABELS[item.kind]}</span>
            <blockquote>{item.quote}</blockquote>
            <figcaption>
              <strong>{item.name}</strong>
              <span>{item.role} · {item.context}</span>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
