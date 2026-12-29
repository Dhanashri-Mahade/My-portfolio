import { useEffect, useMemo, useState, type MouseEvent } from "react";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const LINES = [
  { number: "01", text: 'const developer = {', html: <><span className="syntax-purple">const</span> <span className="syntax-blue">developer</span> = {"{"}</> },
  { number: "02", text: '  name: "Dhanashri Mahade",', html: <span className="code-indent"><span className="syntax-green">name</span>: <span className="syntax-yellow">"Dhanashri Mahade"</span>,</span> },
  { number: "03", text: '  role: "Software Developer",', html: <span className="code-indent"><span className="syntax-green">role</span>: <span className="syntax-yellow">"Software Developer"</span>,</span> },
  { number: "04", text: "  focus: [", html: <span className="code-indent"><span className="syntax-green">focus</span>: [</span> },
  { number: "05", text: '    "Backend systems",', html: <span className="code-indent code-indent-two"><span className="syntax-yellow">"Backend systems"</span>,</span> },
  { number: "06", text: '    "Thoughtful software"', html: <span className="code-indent code-indent-two"><span className="syntax-yellow">"Thoughtful software"</span></span> },
  { number: "07", text: "  ],", html: <span className="code-indent">],</span> },
  { number: "08", text: "  alwaysLearning: true", html: <span className="code-indent"><span className="syntax-green">alwaysLearning</span>: <span className="syntax-orange">true</span></span> },
  { number: "09", text: "};", html: <>{"};"}</> },
];

export function CodePreview() {
  const reduced = usePrefersReducedMotion();
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const fullText = useMemo(() => LINES.map((line) => line.text).join("\n"), []);
  const [typed, setTyped] = useState(reduced ? fullText.length : 0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (reduced) {
      setTyped(fullText.length);
      return;
    }
    setTyped(0);
    const timer = window.setInterval(() => {
      setTyped((current) => {
        if (current >= fullText.length) {
          window.clearInterval(timer);
          return current;
        }
        return current + 1;
      });
    }, 28);
    return () => window.clearInterval(timer);
  }, [fullText.length, reduced]);

  const visible = fullText.slice(0, typed).split("\n");
  const activeLine = Math.min(visible.length, LINES.length);

  function onMove(event: MouseEvent<HTMLDivElement>) {
    if (!finePointer || reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientY - rect.top) / rect.height - 0.5) * -8;
    const y = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
    setTilt({ x, y });
  }

  return (
    <div className="code-stage">
      <div aria-hidden="true" className="code-orbit code-orbit-one" />
      <div aria-hidden="true" className="code-orbit code-orbit-two" />
      <div
        aria-label="Code editor illustration"
        className="code-window"
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        onMouseMove={onMove}
        style={{ transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      >
        <div className="window-top">
          <span className="window-dots"><i /><i /><i /></span>
          <span>developer.ts</span>
          <span className="window-top-spacer" />
        </div>
        <div className="code-body">
          {LINES.map((line, index) => {
            if (index > visible.length - 1) return null;
            const isCurrent = index === visible.length - 1 && typed < fullText.length;
            return (
              <div className={`code-line ${index === activeLine - 1 ? "is-active" : ""}`} key={line.number}>
                <span className="code-number">{line.number}</span>
                <span>
                  {isCurrent ? visible[index] : line.html}
                  {isCurrent || (typed >= fullText.length && index === LINES.length - 1) ? <span className="code-caret">_</span> : null}
                </span>
              </div>
            );
          })}
        </div>
        <div className="code-status">
          <span><span className="status-dot" /> Available for good ideas</span>
          <span>TypeScript · UTF-8</span>
        </div>
      </div>
      <span className="float-chip chip-backend">Backend</span>
      <span className="float-chip chip-code">Full stack</span>
    </div>
  );
}
