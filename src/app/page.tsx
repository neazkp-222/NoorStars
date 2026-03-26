"use client";

import Link from "next/link";
import {
  Flame,
  Star,
  Shield,
  Zap,
  BookOpen,
  Target,
  Gift,
  Users,
  ChevronRight,
  Trophy,
  TrendingUp,
} from "lucide-react";

export default function HomePage() {
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-indigo-50 to-purple-50 pb-24">
      <div className="mx-auto max-w-lg px-4 py-6 space-y-5">
        {/* ── Header ── */}
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-800 flex items-center gap-2">
              <Star className="h-7 w-7 text-yellow-400 fill-yellow-400" />
              Assalamu Alaikum, Ahmad! 👋
            </h1>
            <p className="text-sm text-gray-500 mt-1">{currentDate}</p>
          </div>
        </header>

        {/* ── Streak Card ── */}
        <div className="rounded-2xl bg-gradient-to-r from-orange-400 to-red-500 p-5 text-white shadow-lg shadow-orange-200">
          <div className="flex items-center gap-3">
            <Flame className="h-10 w-10 animate-bounce" />
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight">
                15 Day Streak 🔥
              </h2>
              <p className="text-sm font-medium text-orange-100">
                Keep going! You&apos;re on fire!
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-white/20 px-3 py-2 w-fit">
            <Shield className="h-5 w-5" />
            <span className="text-sm font-semibold">2 shields left</span>
          </div>
        </div>

        {/* ── XP Progress Card ── */}
        <div className="rounded-2xl bg-gradient-to-r from-emerald-400 to-green-500 p-5 text-white shadow-lg shadow-emerald-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-6 w-6" />
              <span className="text-lg font-bold">Level 12</span>
            </div>
            <span className="text-sm font-medium text-emerald-100">
              8,750 / 10,000 XP
            </span>
          </div>
          <div className="mt-3 h-3 w-full rounded-full bg-white/30 overflow-hidden">
            <div
              className="h-full rounded-full bg-white transition-all duration-500"
              style={{ width: "87.5%" }}
            />
          </div>
          <p className="mt-2 text-sm text-emerald-100">
            1,250 XP to next level
          </p>
        </div>

        {/* ── Coins Display ── */}
        <div className="flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-yellow-100 px-5 py-2 text-lg font-bold text-yellow-700 shadow-sm border border-yellow-200">
            <Trophy className="h-5 w-5 text-yellow-500" />
            350 coins 🪙
          </span>
        </div>

        {/* ── Daily Challenge Card ── */}
        <div className="rounded-2xl bg-white p-5 shadow-md border border-indigo-100">
          <div className="flex items-center gap-2 mb-3">
            <Target className="h-5 w-5 text-indigo-500" />
            <h3 className="font-bold text-gray-800">Daily Challenge</h3>
          </div>
          <p className="text-gray-700 font-medium">
            📖 Memorize 3 ayahs of Surah Al-Mulk
          </p>
          <div className="mt-3 h-2.5 w-full rounded-full bg-indigo-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-indigo-500 transition-all duration-500"
              style={{ width: "33.3%" }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-sm">
            <span className="text-gray-500">1 / 3 done</span>
            <span className="flex items-center gap-1 font-semibold text-indigo-600">
              <Zap className="h-4 w-4" /> 50 XP + 10 coins
            </span>
          </div>
          <Link
            href="/memorize"
            className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 px-4 py-3 text-white font-bold shadow-md shadow-indigo-200 hover:opacity-90 transition"
          >
            Continue
            <ChevronRight className="h-5 w-5" />
          </Link>
        </div>

        {/* ── Quick Actions Grid ── */}
        <div className="grid grid-cols-2 gap-3">
          <Link
            href="/memorize"
            className="flex flex-col items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-500 p-5 text-white shadow-md shadow-green-200 hover:scale-[1.03] transition-transform"
          >
            <BookOpen className="h-8 w-8" />
            <span className="font-bold text-sm">📖 Practice</span>
          </Link>
          <div className="flex flex-col items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-purple-400 to-violet-500 p-5 text-white shadow-md shadow-purple-200 hover:scale-[1.03] transition-transform cursor-pointer">
            <Target className="h-8 w-8" />
            <span className="font-bold text-sm">🎯 Challenges</span>
          </div>
          <Link
            href="/rewards"
            className="flex flex-col items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 p-5 text-white shadow-md shadow-amber-200 hover:scale-[1.03] transition-transform"
          >
            <Gift className="h-8 w-8" />
            <span className="font-bold text-sm">🎁 Rewards</span>
          </Link>
          <Link
            href="/community"
            className="flex flex-col items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-blue-400 to-cyan-500 p-5 text-white shadow-md shadow-blue-200 hover:scale-[1.03] transition-transform"
          >
            <Users className="h-8 w-8" />
            <span className="font-bold text-sm">👥 Community</span>
          </Link>
        </div>

        {/* ── Recent Activity ── */}
        <div className="rounded-2xl bg-white p-5 shadow-md border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
            <Zap className="h-5 w-5 text-yellow-500" />
            Recent Activity
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 text-sm">
              <Star className="h-5 w-5 text-yellow-400 fill-yellow-400 shrink-0 mt-0.5" />
              <span className="text-gray-700">
                Completed Surah Al-Ikhlas ⭐⭐⭐
              </span>
            </li>
            <li className="flex items-start gap-3 text-sm">
              <Zap className="h-5 w-5 text-indigo-500 shrink-0 mt-0.5" />
              <span className="text-gray-700">
                Earned 50 XP from daily challenge
              </span>
            </li>
            <li className="flex items-start gap-3 text-sm">
              <Flame className="h-5 w-5 text-orange-500 shrink-0 mt-0.5" />
              <span className="text-gray-700">
                Unlocked &apos;Week Warrior&apos; badge 🔥
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
