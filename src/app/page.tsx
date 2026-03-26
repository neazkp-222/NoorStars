"use client";

import Link from "next/link";
import { currentKid, formatSAR } from "@/data/quran";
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
  Wallet,
  PenTool,
} from "lucide-react";

const tajweedMeta: Record<string, { name: string; color: string }> = {
  ghunna: { name: "Ghunna", color: "#00C896" },
  ikhfa: { name: "Ikhfa", color: "#7C5CBF" },
  idgham: { name: "Idgham", color: "#4DB8FF" },
  iqlab: { name: "Iqlab", color: "#FFD700" },
  izhar: { name: "Izhar", color: "#FF6EB4" },
  madd: { name: "Madd", color: "#00C896" },
  qalqalah: { name: "Qalqalah", color: "#7C5CBF" },
};

export default function HomePage() {
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const xpForNextLevel = 10000;
  const xpRemaining = xpForNextLevel - currentKid.xp;
  const xpPercent = (currentKid.xp / xpForNextLevel) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-indigo-50 to-purple-50 pb-24">
      <div className="mx-auto max-w-lg px-4 py-6 space-y-5">
        {/* ── Header ── */}
        <header>
          <p
            className="text-right text-2xl text-gray-600"
            style={{ fontFamily: "'Amiri', 'Noto Naskh Arabic', serif" }}
          >
            السلام عليكم
          </p>
          <div className="flex items-center justify-between mt-1">
            <h1
              className="text-3xl font-extrabold text-gray-800"
              style={{ fontFamily: "'Fredoka One', cursive" }}
            >
              Ahmad! ✨
            </h1>
            <div className="flex items-center gap-1.5">
              <Star className="h-6 w-6 text-yellow-400 fill-yellow-400" />
              <span
                className="text-xl font-extrabold"
                style={{
                  fontFamily: "'Fredoka One', cursive",
                  color: "#00C896",
                }}
              >
                NoorStars
              </span>
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-1">{currentDate}</p>
        </header>

        {/* ── Streak Card ── */}
        <div className="rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 p-5 text-white shadow-lg shadow-orange-200">
          <div className="flex items-center gap-3">
            <Flame className="h-10 w-10 animate-pulse" />
            <div>
              <h2
                className="text-3xl font-extrabold tracking-tight"
                style={{ fontFamily: "'Fredoka One', cursive" }}
              >
                {currentKid.streakDays} Day Streak 🔥
              </h2>
              <p className="text-sm font-medium text-orange-100">
                Keep going! Allah loves consistency!
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-white/20 px-3 py-2 w-fit">
            <Shield className="h-5 w-5" />
            <span className="text-sm font-semibold">2 shields left</span>
          </div>
        </div>

        {/* ── XP & Level Card ── */}
        <div
          className="rounded-2xl p-5 text-white shadow-lg"
          style={{
            background: "linear-gradient(to right, #00C896, #00a07a)",
            boxShadow: "0 10px 15px -3px rgba(0, 200, 150, 0.2)",
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Star className="h-6 w-6 fill-white" />
              <span
                className="text-lg font-bold"
                style={{ fontFamily: "'Fredoka One', cursive" }}
              >
                Level {currentKid.level}
              </span>
            </div>
            <span className="text-sm font-medium text-emerald-100">
              {currentKid.xp.toLocaleString()} / {xpForNextLevel.toLocaleString()} XP
            </span>
          </div>
          <div className="mt-3 h-3 w-full rounded-full bg-white/30 overflow-hidden">
            <div
              className="h-full rounded-full bg-white transition-all duration-500"
              style={{ width: `${xpPercent}%` }}
            />
          </div>
          <p className="mt-2 text-sm text-emerald-100">
            {xpRemaining.toLocaleString()} XP to next level
          </p>
        </div>

        {/* ── Wallet Card ── */}
        <div
          className="rounded-2xl p-5 text-white shadow-lg"
          style={{
            background: "linear-gradient(to right, #FFD700, #f5c800)",
            boxShadow: "0 10px 15px -3px rgba(255, 215, 0, 0.2)",
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-yellow-900/70">
                💰 Your Wallet
              </p>
              <p
                className="text-3xl font-extrabold text-yellow-900 mt-1"
                style={{ fontFamily: "'Fredoka One', cursive" }}
              >
                {formatSAR(currentKid.walletHalalas)}
              </p>
            </div>
            <Wallet className="h-10 w-10 text-yellow-900/40" />
          </div>
          <p className="text-xs font-medium text-yellow-900/60 mt-2">
            Earn more by memorizing!
          </p>
        </div>

        {/* ── Daily Quest Card ── */}
        <div
          className="rounded-2xl bg-white p-5 shadow-md"
          style={{ borderLeft: "4px solid #7C5CBF" }}
        >
          <div className="flex items-center gap-2 mb-3">
            <Target className="h-5 w-5" style={{ color: "#7C5CBF" }} />
            <h3
              className="font-bold text-gray-800"
              style={{ fontFamily: "'Fredoka One', cursive" }}
            >
              📖 Today&apos;s Quest
            </h3>
          </div>
          <p className="text-gray-700 font-medium">
            Memorize 3 ayahs of Surah Al-Mulk
          </p>
          <div className="mt-3 h-2.5 w-full rounded-full bg-gray-100 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: "33.3%", backgroundColor: "#7C5CBF" }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-sm">
            <span className="text-gray-500">1 / 3 done</span>
            <span className="flex items-center gap-1 font-semibold" style={{ color: "#7C5CBF" }}>
              <Zap className="h-4 w-4" /> 50 XP + 5.00 SAR
            </span>
          </div>
          <Link
            href="/memorize"
            className="mt-4 flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-white font-bold shadow-md hover:opacity-90 transition"
            style={{ backgroundColor: "#00C896" }}
          >
            Continue
            <ChevronRight className="h-5 w-5" />
          </Link>
        </div>

        {/* ── Quick Actions Grid ── */}
        <div className="grid grid-cols-2 gap-3">
          <Link
            href="/letters"
            className="flex flex-col items-center justify-center gap-2 rounded-2xl p-5 text-white shadow-md hover:scale-[1.03] transition-transform"
            style={{ backgroundColor: "#7C5CBF" }}
          >
            <PenTool className="h-8 w-8" />
            <span className="font-bold text-sm" style={{ fontFamily: "'Fredoka One', cursive" }}>
              ✍️ Letters
            </span>
          </Link>
          <Link
            href="/memorize"
            className="flex flex-col items-center justify-center gap-2 rounded-2xl p-5 text-white shadow-md hover:scale-[1.03] transition-transform"
            style={{ backgroundColor: "#00C896" }}
          >
            <BookOpen className="h-8 w-8" />
            <span className="font-bold text-sm" style={{ fontFamily: "'Fredoka One', cursive" }}>
              📖 Memorize
            </span>
          </Link>
          <Link
            href="/rewards"
            className="flex flex-col items-center justify-center gap-2 rounded-2xl p-5 text-white shadow-md hover:scale-[1.03] transition-transform"
            style={{ backgroundColor: "#FFD700", color: "#92750a" }}
          >
            <Gift className="h-8 w-8" />
            <span className="font-bold text-sm" style={{ fontFamily: "'Fredoka One', cursive" }}>
              🎁 Rewards
            </span>
          </Link>
          <Link
            href="/community"
            className="flex flex-col items-center justify-center gap-2 rounded-2xl p-5 text-white shadow-md hover:scale-[1.03] transition-transform"
            style={{ backgroundColor: "#4DB8FF" }}
          >
            <Users className="h-8 w-8" />
            <span className="font-bold text-sm" style={{ fontFamily: "'Fredoka One', cursive" }}>
              👥 Community
            </span>
          </Link>
        </div>

        {/* ── Tajweed Score Mini ── */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3
              className="font-bold text-gray-800 flex items-center gap-2"
              style={{ fontFamily: "'Fredoka One', cursive" }}
            >
              <Trophy className="h-5 w-5 text-yellow-500" />
              Tajweed Scores
            </h3>
            <Link
              href="/passport"
              className="text-sm font-semibold flex items-center gap-1"
              style={{ color: "#7C5CBF" }}
            >
              View Passport <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            {Object.entries(currentKid.tajweedScores).map(([key, score]) => {
              const meta = tajweedMeta[key];
              if (!meta) return null;
              return (
                <div
                  key={key}
                  className="flex-shrink-0 w-28 rounded-2xl bg-white p-3 shadow-md border border-gray-100 text-center"
                >
                  <p className="text-xs font-bold text-gray-600 truncate">
                    {meta.name}
                  </p>
                  <p
                    className="text-2xl font-extrabold mt-1"
                    style={{ color: meta.color, fontFamily: "'Fredoka One', cursive" }}
                  >
                    {score}%
                  </p>
                  <div className="mt-2 h-1.5 w-full rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${score}%`, backgroundColor: meta.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Recent Activity ── */}
        <div className="rounded-2xl bg-white p-5 shadow-md border border-gray-100">
          <h3
            className="font-bold text-gray-800 mb-3 flex items-center gap-2"
            style={{ fontFamily: "'Fredoka One', cursive" }}
          >
            <TrendingUp className="h-5 w-5" style={{ color: "#00C896" }} />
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
              <Wallet className="h-5 w-5 shrink-0 mt-0.5" style={{ color: "#FFD700" }} />
              <span className="text-gray-700">
                Earned 5.00 SAR from daily quest
              </span>
            </li>
            <li className="flex items-start gap-3 text-sm">
              <PenTool className="h-5 w-5 shrink-0 mt-0.5" style={{ color: "#7C5CBF" }} />
              <span className="text-gray-700">
                Mastered letter ب (Ba) ✍️
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
