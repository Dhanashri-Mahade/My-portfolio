const TECH = ["FastAPI", "Spring Boot", "Python", "Java", "React", "MySQL", "Docker", "Linux", "GitHub Actions", "Caddy"];

export function TechMarquee() {
  return (
    <section aria-label="Technologies I work with" className="marquee">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul aria-hidden={copy === 1 ? true : undefined} key={copy}>
            {TECH.map((name) => <li key={name}>{name}</li>)}
          </ul>
        ))}
      </div>
    </section>
  );
}
