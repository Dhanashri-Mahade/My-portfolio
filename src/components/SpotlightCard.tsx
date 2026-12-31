import type { CSSProperties, MouseEvent, ReactNode } from "react";

export function SpotlightCard({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article";
}) {
  function onMove(event: MouseEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  }

  return (
    <Tag className={`spotlight ${className}`.trim()} onMouseMove={onMove} style={{ "--spot-x": "50%", "--spot-y": "50%" } as CSSProperties}>
      {children}
    </Tag>
  );
}
