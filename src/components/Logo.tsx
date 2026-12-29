import { Link } from "react-router-dom";

export function Logo() {
  return (
    <Link aria-label="Dhanashri Mahade home" className="brand" to="/">
      <span aria-hidden="true" className="brand-accent">&gt;</span>
      <span className="brand-name">DM</span>
      <span aria-hidden="true" className="brand-cursor">_</span>
    </Link>
  );
}
