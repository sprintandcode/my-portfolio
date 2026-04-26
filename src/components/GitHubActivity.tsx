"use client";
import { siteConfig } from "@/config/site";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Code, Flame, GitCommit, Zap } from "lucide-react";

interface ContributionDay {
  date: string;
  contributionCount: number;
  color: string;
}

interface ContributionData {
  totalContributions: number;
  weeks: Array<{ contributionDays: ContributionDay[] }>;
}

interface Stats {
  total: number;
  currentStreak: number;
  longestStreak: number;
}

function computeStats(weeks: ContributionData["weeks"]): Stats {
  const days = weeks.flatMap((w) => w.contributionDays).sort((a, b) => a.date.localeCompare(b.date));
  const total = days.reduce((sum, d) => sum + d.contributionCount, 0);

  let currentStreak = 0;
  let longestStreak = 0;
  let streak = 0;

  const today = new Date().toISOString().split("T")[0];
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].date > today) continue;
    if (days[i].contributionCount > 0) currentStreak++;
    else break;
  }

  for (const day of days) {
    if (day.contributionCount > 0) {
      streak++;
      longestStreak = Math.max(longestStreak, streak);
    } else {
      streak = 0;
    }
  }

  return { total, currentStreak, longestStreak };
}

function getColor(count: number, isDark: boolean): string {
  if (count === 0) return isDark ? "#27272a" : "#ebedf0";
  if (count <= 3) return "#9be9a8";
  if (count <= 6) return "#40c463";
  if (count <= 9) return "#30a14e";
  return "#216e39";
}

function ContributionCalendar({ weeks }: { weeks: ContributionData["weeks"] }) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains("dark"));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const months = weeks.reduce<{ label: string; weekIndex: number }[]>((acc, week, i) => {
    const firstDay = week.contributionDays[0];
    if (!firstDay) return acc;
    const month = new Date(firstDay.date).toLocaleString("default", { month: "short" });
    const last = acc[acc.length - 1];
    if (!last || (last.label !== month && i - last.weekIndex >= 3)) {
      acc.push({ label: month, weekIndex: i });
    }
    return acc;
  }, []);

  const CELL = 12;
  const GAP = 2;
  const STEP = CELL + GAP;

  return (
    <div className="overflow-x-auto pb-2">
      <div className="inline-block min-w-max">
        <div className="relative h-5 mb-1" style={{ width: weeks.length * STEP }}>
          {months.map((m) => (
            <span
              key={m.label + m.weekIndex}
              className="absolute text-[10px] text-foreground/50 font-mono"
              style={{ left: m.weekIndex * STEP }}
            >
              {m.label}
            </span>
          ))}
        </div>
        <div className="flex" style={{ gap: GAP }}>
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col" style={{ gap: GAP }}>
              {week.contributionDays.map((day) => (
                <div
                  key={day.date}
                  title={`${day.date}: ${day.contributionCount} contributions`}
                  style={{
                    width: CELL,
                    height: CELL,
                    borderRadius: 2,
                    backgroundColor: getColor(day.contributionCount, isDark),
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CalendarSkeleton() {
  return (
    <div className="flex gap-[3px]">
      {[...Array(52)].map((_, wi) => (
        <div key={wi} className="flex flex-col gap-[3px]">
          {[...Array(7)].map((_, di) => (
            <div key={di} className="w-[10px] h-[10px] rounded-[2px] bg-muted/40 animate-pulse" />
          ))}
        </div>
      ))}
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  unit,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  unit?: string;
}) {
  return (
    <div className="border border-border/50 rounded-lg bg-muted/10 flex flex-col items-center justify-center text-center gap-1 flex-1">
      <div className="flex items-center gap-1.5">
        {icon}
        <span className="text-[12px] text-foreground/80">{label}</span>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-lg font-semibold text-foreground">{value}</span>
        {unit && <span className="text-[10px] text-foreground/80 font-mono">{unit}</span>}
      </div>
    </div>
  );
}

export default function GitHubActivity() {
  const [data, setData] = useState<ContributionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchGitHubData = async () => {
      try {
        const response = await fetch("/api/github");
        if (!response.ok) throw new Error("Failed to fetch GitHub data");
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    };
    fetchGitHubData();
  }, []);

  const stats = data ? computeStats(data.weeks) : null;

  return (
    <section id="github" className="py-10 md:py-24 px-4 max-w-5xl mx-auto scroll-mt-14">
      <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Code size={20} className="text-accent" />
              <h2 className="text-2xl font-bold">GitHub Activity</h2>
            </div>
            <Link
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 text-xs font-semibold rounded-md border border-accent/40 text-accent hover:bg-accent/10 transition-colors"
            >
              View on GitHub
            </Link>
          </div>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="border border-border/60 rounded-xl bg-card p-6 md:p-6 shadow-sm">
          {/* Body */}
          <div className="flex gap-4 items-stretch">
          
            {/* Div 1 — calendar */}
            <div className="flex-1 min-w-0 rounded-lg bg-muted/10 p-4">
            {/* Contributions count */}
            {data && (
              <p className="text-sm text-foreground/80 mb-4 font-mono">
                {data.totalContributions.toLocaleString()} contributions this year
              </p>
            )}
              {loading ? (
                <CalendarSkeleton />
              ) : error ? (
                <div className="py-8 text-center text-foreground/60">
                  <p className="text-sm">Unable to load GitHub activity</p>
                  <p className="text-xs text-foreground/40 mt-1">{error}</p>
                </div>
              ) : data ? (
                <ContributionCalendar weeks={data.weeks} />
              ) : null}
            </div>

            {/* Div 2 — streak cards */}
            {stats && (
              <div className="flex flex-col gap-2 w-[140px] flex-shrink-0">
                <StatCard
                  icon={<Flame size={13} className="text-orange-400" />}
                  label="Current Streak"
                  value={stats.currentStreak}
                  unit="days"
                />
                <StatCard
                  icon={<Zap size={13} className="text-yellow-400" />}
                  label="Longest Streak"
                  value={stats.longestStreak}
                  unit="days"
                />
              </div>
            )}
          </div>

          <p className="text-xs text-foreground/40 mt-4">
            Powered by GitHub API • Updated daily
          </p>
        </div>
      </motion.div>
    </section>
  );
}