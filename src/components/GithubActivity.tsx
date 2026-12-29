import { ExternalLink } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { profile } from "../data";
import {
  activityStats,
  combineContributions,
  useGithubContributions,
  type ContributionDay,
} from "../hooks/useGithubContributions";

type Tab = "work" | "personal" | "combined";

function toWeeks(days: ContributionDay[]) {
  if (days.length === 0) return [];
  const first = new Date(`${days[0].date}T00:00:00`);
  const pad = first.getDay();
  const cells: Array<ContributionDay | null> = [...Array.from({ length: pad }, () => null), ...days];
  const weeks: Array<Array<ContributionDay | null>> = [];
  for (let index = 0; index < cells.length; index += 7) weeks.push(cells.slice(index, index + 7));
  return weeks;
}

function formatDate(value: string) {
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export function GithubActivity() {
  const { status, personal, work } = useGithubContributions();
  const [tab, setTab] = useState<Tab>("work");
  const [tooltip, setTooltip] = useState<{ x: number; y: number; text: string } | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const days = useMemo(() => {
    if (!personal || !work) return [];
    if (tab === "personal") return personal.contributions;
    if (tab === "work") return work.contributions;
    return combineContributions(personal.contributions, work.contributions);
  }, [personal, tab, work]);

  const weeks = useMemo(() => toWeeks(days), [days]);
  const stats = useMemo(() => activityStats(days), [days]);

  useEffect(() => {
    const node = scrollRef.current;
    if (node) node.scrollLeft = node.scrollWidth;
  }, [tab, weeks.length]);

  const title = tab === "work" ? "Work GitHub" : tab === "personal" ? "Personal GitHub" : "Combined activity";
  const subtitle =
    tab === "work"
      ? `@${profile.githubWorkUser}`
      : tab === "personal"
        ? `@${profile.githubPersonalUser}`
        : "Both accounts, last 12 months";

  return (
    <div className="github-panel">
      <div className="github-tabs" role="tablist" aria-label="GitHub accounts">
        {([
          ["work", "Work"],
          ["personal", "Personal"],
          ["combined", "Combined"],
        ] as const).map(([id, label]) => (
          <button
            aria-selected={tab === id}
            className={`github-tab ${tab === id ? "active" : ""}`}
            key={id}
            onClick={() => setTab(id)}
            role="tab"
            type="button"
          >
            {label}
          </button>
        ))}
      </div>

      <div className="github-meta">
        <div>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>
        <div className="github-links">
          <a className="text-link" href={profile.githubWork} rel="noreferrer" target="_blank">Work profile <ExternalLink size={14} /></a>
          <a className="text-link" href={profile.githubPersonal} rel="noreferrer" target="_blank">Personal profile <ExternalLink size={14} /></a>
        </div>
      </div>

      {status === "loading" ? <div className="skeleton" aria-label="Loading GitHub activity" /> : null}

      {status === "error" ? (
        <div className="github-fallback">
          <p>The live contribution graphs could not be loaded right now. You can still open both GitHub profiles.</p>
        </div>
      ) : null}

      {status === "ready" ? (
        <>
          <div className="heatmap-scroll" ref={scrollRef}>
            <div aria-label={`${title} contribution graph`} className="heatmap" role="img">
              {weeks.map((week, weekIndex) =>
                week.map((day, dayIndex) => (
                  <button
                    aria-label={day ? `${day.count} contributions on ${formatDate(day.date)}` : "No day"}
                    className={`heatmap-cell ${day ? `level-${day.level}` : "is-empty"}`}
                    key={`${weekIndex}-${dayIndex}`}
                    onBlur={() => setTooltip(null)}
                    onClick={(event) => {
                      if (!day) return;
                      setTooltip({
                        x: event.clientX + 12,
                        y: event.clientY + 12,
                        text: `${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDate(day.date)}`,
                      });
                    }}
                    onFocus={(event) => {
                      if (!day) return;
                      const rect = event.currentTarget.getBoundingClientRect();
                      setTooltip({
                        x: rect.left,
                        y: rect.bottom + 8,
                        text: `${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDate(day.date)}`,
                      });
                    }}
                    onMouseEnter={(event) => {
                      if (!day) return;
                      setTooltip({
                        x: event.clientX + 12,
                        y: event.clientY + 12,
                        text: `${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDate(day.date)}`,
                      });
                    }}
                    onMouseLeave={() => setTooltip(null)}
                    type="button"
                  />
                )),
              )}
            </div>
          </div>
          <div className="heatmap-legend">
            <span>Less</span>
            <i className="heatmap-cell level-0" />
            <i className="heatmap-cell level-1" />
            <i className="heatmap-cell level-2" />
            <i className="heatmap-cell level-3" />
            <i className="heatmap-cell level-4" />
            <span>More</span>
          </div>
          <div className="github-stats">
            <div className="github-stat"><strong>{stats.total.toLocaleString("en-IN")}</strong><span>Contributions</span></div>
            <div className="github-stat"><strong>{stats.activeDays}</strong><span>Active days</span></div>
            <div className="github-stat"><strong>{stats.longestStreak}</strong><span>Longest streak</span></div>
            <div className="github-stat"><strong>{stats.bestDay ? stats.bestDay.count : 0}</strong><span>Best day</span></div>
          </div>
        </>
      ) : null}

      {tooltip ? <div className="heatmap-tooltip" style={{ left: tooltip.x, top: tooltip.y }}>{tooltip.text}</div> : null}
    </div>
  );
}
