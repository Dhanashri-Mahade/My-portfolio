import { useEffect, useState } from "react";
import { profile } from "../data";

export type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

type ApiResponse = {
  total: { lastYear: number };
  contributions: { date: string; count: number; level: number }[];
};

export type GithubAccountData = {
  username: string;
  total: number;
  contributions: ContributionDay[];
};

export type GithubActivityState = {
  status: "loading" | "ready" | "error";
  personal: GithubAccountData | null;
  work: GithubAccountData | null;
};

const API = "https://github-contributions-api.jogruber.de/v4";

function toLevel(level: number): ContributionDay["level"] {
  if (level >= 4) return 4;
  if (level >= 3) return 3;
  if (level >= 2) return 2;
  if (level >= 1) return 1;
  return 0;
}

async function fetchAccount(username: string): Promise<GithubAccountData> {
  const response = await fetch(`${API}/${username}?y=last`);
  if (!response.ok) throw new Error(`Could not load ${username}`);
  const data = (await response.json()) as ApiResponse;
  return {
    username,
    total: data.total.lastYear,
    contributions: data.contributions.map((day) => ({
      date: day.date,
      count: day.count,
      level: toLevel(day.level),
    })),
  };
}

export function combineContributions(personal: ContributionDay[], work: ContributionDay[]): ContributionDay[] {
  const map = new Map<string, number>();
  for (const day of [...personal, ...work]) {
    map.set(day.date, (map.get(day.date) ?? 0) + day.count);
  }
  const counts = [...map.values()];
  const max = Math.max(1, ...counts);
  return [...map.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, count]) => {
      let level: ContributionDay["level"] = 0;
      if (count > 0) {
        const ratio = count / max;
        level = ratio > 0.75 ? 4 : ratio > 0.5 ? 3 : ratio > 0.25 ? 2 : 1;
      }
      return { date, count, level };
    });
}

export function toWeeks(days: ContributionDay[]) {
  if (days.length === 0) return [];
  const first = new Date(`${days[0].date}T00:00:00`);
  const pad = first.getDay();
  const cells: Array<ContributionDay | null> = [...Array.from({ length: pad }, () => null), ...days];
  const weeks: Array<Array<ContributionDay | null>> = [];
  for (let index = 0; index < cells.length; index += 7) weeks.push(cells.slice(index, index + 7));
  return weeks;
}

export function activityStats(days: ContributionDay[]) {
  let activeDays = 0;
  let longest = 0;
  let current = 0;
  let bestDay: ContributionDay | null = null;

  for (const day of days) {
    if (day.count > 0) {
      activeDays += 1;
      current += 1;
      longest = Math.max(longest, current);
    } else {
      current = 0;
    }
    if (!bestDay || day.count > bestDay.count) bestDay = day;
  }

  return {
    total: days.reduce((sum, day) => sum + day.count, 0),
    activeDays,
    longestStreak: longest,
    bestDay,
  };
}

/** Shared by every page, so moving between Home and About does not refetch or hit the API rate limit. */
let request: Promise<[GithubAccountData, GithubAccountData]> | null = null;

function loadAccounts() {
  request ??= Promise.all([fetchAccount(profile.githubPersonalUser), fetchAccount(profile.githubWorkUser)]).catch((error: unknown) => {
    request = null; // let the next visit try again
    throw error;
  });
  return request;
}

export function useGithubContributions() {
  const [state, setState] = useState<GithubActivityState>({
    status: "loading",
    personal: null,
    work: null,
  });

  useEffect(() => {
    let cancelled = false;

    loadAccounts()
      .then(([personal, work]) => {
        if (!cancelled) setState({ status: "ready", personal, work });
      })
      .catch(() => {
        if (!cancelled) setState({ status: "error", personal: null, work: null });
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
