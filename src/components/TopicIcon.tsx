import { Activity, AppWindow, Boxes, Database, Server, Terminal, Wrench, type LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  backend: Server,
  architecture: Boxes,
  devops: Terminal,
  frontend: AppWindow,
  database: Database,
  monitoring: Activity,
  tools: Wrench,
};

/** Data stores icon names (not components) so it can come from an API later. */
export function TopicIcon({ name, size = 20 }: { name: string; size?: number }) {
  const Icon = ICONS[name] ?? Boxes;
  return <Icon aria-hidden="true" size={size} strokeWidth={1.6} />;
}
