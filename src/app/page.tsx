"use client";

import { useState } from "react";
import {
  leaderboardData,
  monthlyTrend,
  activityFeed,
  getBadge,
  getBadgeColor,
} from "./data";

type ViewMode = "month" | "alltime";

function defaultAvatar(name: string): string {
  return `https://api.dicebear.com/9.x/notionists/svg?seed=${encodeURIComponent(name)}`;
}

export default function Home() {
  const [view, setView] = useState<ViewMode>("month");

  const sorted = [...leaderboardData].sort((a, b) =>
    view === "month" ? b.thisMonth - a.thisMonth : b.allTime - a.allTime
  );

  const [first, second, third, ...rest] = sorted;
  const totalReferrals = leaderboardData.reduce((s, u) => s + u.allTime, 0);

  const maxTrend = Math.max(...monthlyTrend.map((d) => d.count), 1);
  const lastMonth = monthlyTrend[monthlyTrend.length - 2];
  const currentMonth = monthlyTrend[monthlyTrend.length - 1];
  const growthPct =
    lastMonth && lastMonth.count > 0
      ? Math.round(((currentMonth.count - lastMonth.count) / lastMonth.count) * 100)
      : 0;

  return (
    <div className="max-w-[1440px] mx-auto">
      {/* Header */}
      <header className="flex justify-between items-center w-full px-8 py-5 sticky top-0 z-50 bg-surface/80 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <div className="text-2xl font-headline font-black italic text-primary">
            ReferralElite
          </div>
          <span className="text-xs font-bold text-on-surface-variant bg-surface-container-low px-3 py-1 rounded-full">
            {totalReferrals} total referrals
          </span>
        </div>
        <div className="flex items-center gap-2 bg-surface-container-low p-1 rounded-2xl">
          <button
            onClick={() => setView("month")}
            className={`px-6 py-2 rounded-xl font-headline font-bold text-sm transition-all ${
              view === "month"
                ? "bg-white shadow-sm text-primary"
                : "text-on-surface-variant hover:bg-white/50"
            }`}
          >
            This Month
          </button>
          <button
            onClick={() => setView("alltime")}
            className={`px-6 py-2 rounded-xl font-headline font-bold text-sm transition-all ${
              view === "alltime"
                ? "bg-white shadow-sm text-primary"
                : "text-on-surface-variant hover:bg-white/50"
            }`}
          >
            All Time
          </button>
        </div>
      </header>

      <main className="w-full p-8 pt-4">
        {/* Page Title */}
        <div className="mb-12">
          <h1 className="text-4xl font-headline font-extrabold tracking-tight text-on-surface flex items-center gap-3">
            <span className="text-4xl">🏆</span> Referral Leaderboard
          </h1>
          <p className="text-on-surface-variant mt-1">
            Track and compete for top referrals this season.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          {/* Left Column: Podium & List */}
          <div className="xl:col-span-8 space-y-12">
            {/* Podium Section */}
            <section className="relative bg-surface-container-low rounded-[40px] p-8 pt-16 flex justify-center items-end gap-4 min-h-[450px] overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-primary/10 blur-[100px] rounded-full" />

              {/* 2nd Place */}
              <PodiumCard user={second} rank={2} view={view} label="Silver" labelColor="bg-secondary-fixed-dim text-on-secondary-fixed" borderColor="border-secondary-fixed-dim" pillarHeight="h-32" imageSize="w-20 h-20" />

              {/* 1st Place */}
              <div className="flex flex-col items-center gap-4 w-1/3 z-10 -translate-y-8">
                <div className="relative">
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-6xl">🏆</div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt={first.name} className="w-28 h-28 rounded-full border-4 border-tertiary-fixed-dim shadow-xl bg-surface-container-highest" src={first.profileImage || defaultAvatar(first.name)} />
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-tertiary-fixed-dim to-tertiary-fixed text-on-tertiary-fixed px-4 py-1.5 rounded-full text-sm font-black shadow-xl uppercase tracking-tighter whitespace-nowrap">Gold Champion</div>
                </div>
                <div className="text-center mt-2">
                  <p className="font-headline font-extrabold text-xl text-on-surface">{first.name}</p>
                  <p className="text-4xl font-black text-primary">
                    {view === "month" ? first.thisMonth : first.allTime}{" "}
                    <span className="text-base font-medium text-on-surface-variant">Referrals</span>
                  </p>
                </div>
                <div className="w-full h-52 bg-gradient-to-b from-white to-surface-container-highest backdrop-blur-xl rounded-t-[40px] flex items-center justify-center shadow-2xl">
                  <span className="text-6xl font-black text-tertiary-fixed-dim/50">#1</span>
                </div>
              </div>

              {/* 3rd Place */}
              <PodiumCard user={third} rank={3} view={view} label="Bronze" labelColor="bg-tertiary-fixed text-on-tertiary-fixed" borderColor="border-tertiary-fixed" pillarHeight="h-24" imageSize="w-20 h-20" />
            </section>

            {/* Leaderboard List */}
            <section className="space-y-4">
              <div className="grid grid-cols-12 px-6 py-2 text-xs font-bold uppercase tracking-widest text-on-surface-variant opacity-50">
                <div className="col-span-1">Rank</div>
                <div className="col-span-5">Referral Partner</div>
                <div className="col-span-3 text-right">This Month</div>
                <div className="col-span-3 text-right">All Time</div>
              </div>

              {rest.map((user, i) => {
                const badge = getBadge(user.allTime);
                return (
                  <div key={user.id} className="group grid grid-cols-12 items-center bg-surface-container-lowest hover:bg-primary-fixed transition-all duration-400 p-6 rounded-3xl shadow-sm hover:translate-x-2">
                    <div className="col-span-1 font-headline font-black text-2xl text-on-surface/20 group-hover:text-primary transition-colors">
                      {String(i + 4).padStart(2, "0")}
                    </div>
                    <div className="col-span-5 flex items-center gap-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img alt={user.name} className="w-12 h-12 rounded-full border-2 border-white bg-surface-container-highest" src={user.profileImage || defaultAvatar(user.name)} />
                      <div>
                        <h4 className="font-headline font-bold text-on-surface">{user.name}</h4>
                        {badge && (
                          <span className={`inline-block mt-1 px-2 py-0.5 text-[10px] font-bold rounded-full uppercase tracking-tighter shadow-sm ${getBadgeColor(badge)}`}>
                            {badge}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="col-span-3 text-right">
                      <span className="font-headline font-black text-xl text-primary">{user.thisMonth}</span>
                    </div>
                    <div className="col-span-3 text-right">
                      <span className="font-headline font-bold text-on-surface-variant">{user.allTime}</span>
                    </div>
                  </div>
                );
              })}
            </section>
          </div>

          {/* Right Column */}
          <div className="xl:col-span-4 space-y-8">
            {/* Monthly Trend */}
            <div className="bg-surface-container-low rounded-[32px] p-8">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="font-headline font-bold text-lg">Monthly Trend</h3>
                  <div className={`flex items-center gap-1 font-bold text-sm mt-1 ${growthPct >= 0 ? "text-emerald-600" : "text-red-500"}`}>
                    {growthPct >= 0 ? "▲" : "▼"} {Math.abs(growthPct)}% vs last month
                  </div>
                </div>
              </div>
              <div className="h-48 flex items-end justify-between gap-2 px-2">
                {monthlyTrend.map((d, i) => {
                  const isLast = i === monthlyTrend.length - 1;
                  const heightPct = (d.count / maxTrend) * 100;
                  return (
                    <div key={d.month} className={`w-full rounded-t-lg transition-all group relative ${isLast ? "bg-primary" : "bg-surface-container-highest hover:bg-primary/30"}`} style={{ height: `${Math.max(heightPct, 2)}%` }}>
                      <div className={`absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold ${isLast ? "text-primary opacity-100" : "opacity-0 group-hover:opacity-100"}`}>{d.count}</div>
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-between mt-4 text-[10px] font-bold text-on-surface-variant opacity-40 px-2 uppercase">
                {monthlyTrend.map((d) => <span key={d.month}>{d.label}</span>)}
              </div>
            </div>

            {/* Activity Feed */}
            <div className="bg-surface-container-lowest rounded-[32px] p-8 shadow-sm">
              <h3 className="font-headline font-bold text-lg mb-6">Live Activity</h3>
              <div className="space-y-6">
                {activityFeed.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img alt={item.userName} className="w-10 h-10 rounded-full bg-surface-container-highest" src={item.profileImage} />
                      <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-white text-[10px] ${item.type === "referral" ? "bg-primary" : "bg-tertiary-fixed-dim"}`}>
                        {item.type === "referral" ? "+" : "★"}
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-on-surface leading-tight">
                        <span className="font-bold">{item.userName}</span> {item.description}
                      </p>
                      <p className="text-[10px] font-bold text-on-surface-variant opacity-50 mt-1 uppercase">{item.timeAgo}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Card */}
            <div className="bg-primary rounded-[32px] p-8 text-white relative overflow-hidden group shadow-xl">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-125 transition-transform duration-700 text-8xl">🚀</div>
              <h4 className="font-headline font-extrabold text-xl mb-2 relative z-10">Climb Faster!</h4>
              <p className="text-white/70 text-sm mb-6 relative z-10 leading-relaxed">Every referral you submit helps us find amazing teammates. Post in #recruiting or #recruiting-apac!</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function PodiumCard({ user, rank, view, label, labelColor, borderColor, pillarHeight, imageSize }: {
  user: (typeof leaderboardData)[number];
  rank: number;
  view: ViewMode;
  label: string;
  labelColor: string;
  borderColor: string;
  pillarHeight: string;
  imageSize: string;
}) {
  return (
    <div className="flex flex-col items-center gap-4 w-1/3">
      <div className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt={user.name} className={`${imageSize} rounded-full border-4 ${borderColor} bg-surface-container-highest`} src={user.profileImage || defaultAvatar(user.name)} />
        <div className={`absolute -bottom-2 left-1/2 -translate-x-1/2 ${labelColor} px-3 py-1 rounded-full text-xs font-bold shadow-lg whitespace-nowrap`}>{label}</div>
      </div>
      <div className="text-center">
        <p className="font-headline font-bold text-on-surface">{user.name}</p>
        <p className="text-2xl font-black text-primary">
          {view === "month" ? user.thisMonth : user.allTime}{" "}
          <span className="text-sm font-medium text-on-surface-variant">Referrals</span>
        </p>
      </div>
      <div className={`w-full ${pillarHeight} bg-surface-container-highest/60 backdrop-blur-md rounded-t-3xl flex items-center justify-center`}>
        <span className="text-4xl font-black text-on-surface/10">#{rank}</span>
      </div>
    </div>
  );
}
