import { ArrowUpRight } from "lucide-react";
import { useInView } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { currently, profile, technologyCount, yearsOfExperience } from "../data";
import { useCountUp } from "../hooks/useCountUp";
import { combineContributions, toWeeks, useGithubContributions } from "../hooks/useGithubContributions";
import { Reveal } from "./Reveal";

const WEEKS_SHOWN = 26;

function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true });
  const count = useCountUp(value, inView);
  return <strong className="tile-number" ref={ref}>{count.toLocaleString("en-IN")}{suffix}</strong>;
}

function LocalTime() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const time = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });
  return <strong className="tile-number tile-time">{time}</strong>;
}

function GithubTile() {
  const { status, personal, work } = useGithubContributions();
  const weeks = useMemo(() => {
    if (!personal || !work) return [];
    return toWeeks(combineContributions(personal.contributions, work.contributions)).slice(-WEEKS_SHOWN);
  }, [personal, work]);

  return (
    <Link className="tile tile-link" to="/about#activity">
      <span className="tile-label">GitHub, last 12 months <ArrowUpRight aria-hidden="true" size={16} /></span>
      {status === "ready" && personal && work ? (
        <>
          <p className="tile-row"><CountUp value={personal.total + work.total} /> <span>contributions</span></p>
          <div aria-hidden="true" className="tile-heatmap">
            {weeks.map((week, weekIndex) => (
              <div key={weekIndex}>
                {week.map((day, dayIndex) => <i className={day ? `level-${day.level}` : "is-empty"} key={dayIndex} />)}
              </div>
            ))}
          </div>
        </>
      ) : status === "loading" ? (
        <div aria-label="Loading GitHub activity" className="skeleton" />
      ) : (
        <p className="tile-text">See what I have been building across my work and personal accounts.</p>
      )}
    </Link>
  );
}

export function GlanceBento() {
  return (
    <div className="bento">
      <Reveal className="bento-wide">
        <div className="tile tile-current">
          <span className="tile-label"><i className="status-dot" /> Currently</span>
          <h3>{currently.title} at {currently.company}</h3>
          <p className="tile-text">{currently.building}</p>
        </div>
      </Reveal>
      <Reveal delay={0.05}>
        <div className="tile">
          <span className="tile-label">Experience</span>
          <CountUp suffix="+" value={yearsOfExperience()} />
          <p className="tile-text">years building software</p>
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="tile">
          <span className="tile-label">My local time</span>
          <LocalTime />
          <p className="tile-text">{profile.location}</p>
        </div>
      </Reveal>
      <Reveal>
        <div className="tile">
          <span className="tile-label">Toolkit</span>
          <CountUp value={technologyCount} />
          <p className="tile-text">tools and skills I use</p>
        </div>
      </Reveal>
      <Reveal delay={0.05}>
        <div className="tile">
          <span className="tile-label">Exploring</span>
          <ul className="tile-list">
            {currently.exploring.split(" · ").map((topic) => <li key={topic}>{topic}</li>)}
          </ul>
        </div>
      </Reveal>
      <Reveal className="bento-wide" delay={0.1}><GithubTile /></Reveal>
    </div>
  );
}
