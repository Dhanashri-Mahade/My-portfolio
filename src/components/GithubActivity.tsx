import { ExternalLink } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { profile } from "../data";
import {
  activityStats,
  combineContributions,
  toWeeks,
  useGithubContributions,
  type ContributionDay,
} from "../hooks/useGithubContributions";

type Tab = "work" | "personal" | "combined";

function formatDate(value: string) {
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function describe(day: ContributionDay) {
  return `${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDate(day.date)}`;
}

/** One label per month, placed on the first week that starts in that month. */
function monthLabels(weeks: Array<Array<ContributionDay | null>>) {
  const labels: { column: number; text: string }[] = [];
  let previous = "";
  weeks.forEach((week, index) => {
    const day = week.find((item) => item !== null);
    if (!day) return;
    const month = day.date.slice(0, 7);
    if (month === previous) return;
    previous = month;
    const text = new Date(`${day.date}T00:00:00`).toLocaleDateString("en-US", { month: "short" });
    const last = labels[labels.length - 1];
    if (last && index + 1 - last.column < 3) labels.pop();
    if (index < weeks.length - 2) labels.push({ column: index + 1, text });
  });
  return labels;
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
  const months = useMemo(() => monthLabels(weeks), [weeks]);
  const stats = useMemo(() => activityStats(days), [days]);

  function showTooltip(event: MouseEvent<HTMLDivElement>) {
    const text = (event.target as HTMLElement).dataset.text;
    if (!text) {
      setTooltip(null);
      return;
    }
    setTooltip({ x: Math.min(event.clientX + 12, window.innerWidth - 236), y: event.clientY + 14, text });
  }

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
      <div className="github-tabs" role="group" aria-label="GitHub accounts">
        {([
          ["work", "Work"],
          ["personal", "Personal"],
          ["combined", "Combined"],
        ] as const).map(([id, label]) => (
          <button
            aria-pressed={tab === id}
            className={`github-tab ${tab === id ? "active" : ""}`}
            key={id}
            onClick={() => setTab(id)}
            type="button"
          >
            {tab === id ? <motion.span className="tab-pill" layoutId="github-tab-pill" /> : null}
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
            <div aria-hidden="true" className="heatmap-months">
              {months.map((month) => <span key={month.column} style={{ gridColumnStart: month.column }}>{month.text}</span>)}
            </div>
            <div
              aria-label={`${title}: ${stats.total} contributions across ${stats.activeDays} active days in the last 12 months`}
              className="heatmap"
              onClick={showTooltip}
              onMouseLeave={() => setTooltip(null)}
              onMouseOver={showTooltip}
              role="img"
            >
              {weeks.map((week, weekIndex) =>
                week.map((day, dayIndex) => (
                  <i
                    className={`heatmap-cell ${day ? `level-${day.level}` : "is-empty"}`}
                    data-text={day ? describe(day) : undefined}
                    key={`${weekIndex}-${dayIndex}`}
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
