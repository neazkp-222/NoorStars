"use client";

import { useState } from "react";
import Link from "next/link";
import {
  User,
  Star,
  BookOpen,
  Flame,
  Zap,
  Award,
  Settings,
  Shield,
  Lock,
  ChevronRight,
  PenTool,
  Target,
  Wallet,
} from "lucide-react";
import {
  badges,
  surahs,
  currentKid,
  tajweedRules,
  arabicLetters,
  formatSAR,
} from "@/data/quran";

type BadgeCategory =
  | "all"
  | "memorization"
  | "consistency"
  | "community"
  | "tajweed"
  | "special";

const rarityColors: Record<string, string> = {
  common: "bg-gray-200 text-gray-700",
  rare: "bg-blue-200 text-blue-700",
  epic: "bg-purple-200 text-purple-700",
  legendary: "bg-yellow-200 text-yellow-700",
};

const rarityBorderColor: Record<string, string> = {
  common: "border-gray-400",
  rare: "border-[#4DB8FF]",
  epic: "border-[#7C5CBF]",
  legendary: "border-[#FFD700]",
};

export default function ProfilePage() {
  const [activeFilter, setActiveFilter] = useState<BadgeCategory>("all");

  const earnedCount = badges.filter((b) => b.earned).length;
  const totalBadges = badges.length;

  const memorizedSurahs = surahs.filter((s) => s.memorized === s.verses).length;
  const masteredLetters = arabicLetters.filter((l) => l.mastered).length;

  const avgTajweedScore = Math.round(
    tajweedRules.reduce((sum, r) => sum + r.score, 0) / tajweedRules.length
  );

  const filteredBadges =
    activeFilter === "all"
      ? badges
      : badges.filter((b) => b.category === activeFilter);

  const filterTabs: { label: string; value: BadgeCategory }[] = [
    { label: "All", value: "all" },
    { label: "Memorization", value: "memorization" },
    { label: "Consistency", value: "consistency" },
    { label: "Community", value: "community" },
    { label: "Tajweed", value: "tajweed" },
    { label: "Special", value: "special" },
  ];

  function getScoreColor(score: number): string {
    if (score >= 80) return "#00C896";
    if (score >= 60) return "#FFD700";
    return "#FF6EB4";
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-teal-50 pb-24">
      {/* Profile Header */}
      <div
        className="rounded-b-3xl px-6 pt-10 pb-8 text-white shadow-lg"
        style={{ background: "linear-gradient(135deg, #00C896, #00a07a)" }}
      >
        <div className="flex flex-col items-center text-center">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-5xl shadow-md mb-4">
            {currentKid.avatarEmoji}
          </div>
          <h1 className="text-2xl font-bold">{currentKid.displayName}</h1>
          <p className="text-white/80 text-sm mt-1 flex items-center gap-1">
            <Star className="w-4 h-4" />
            Level {currentKid.level} Quran Explorer
          </p>
          <div className="flex items-center gap-3 mt-4 text-sm text-white/80">
            <span className="font-semibold text-white">
              {memorizedSurahs} Surahs
            </span>
            <span>|</span>
            <span className="font-semibold text-white">
              {currentKid.streakDays} Day Streak
            </span>
            <span>|</span>
            <span className="font-semibold text-white">
              {currentKid.xp.toLocaleString()} XP
            </span>
          </div>
          <div className="mt-3 flex items-center gap-1.5 bg-white/20 rounded-full px-4 py-1.5">
            <Wallet className="w-4 h-4" />
            <span className="text-sm font-semibold">
              {formatSAR(currentKid.walletHalalas)}
            </span>
          </div>
        </div>
      </div>

      <div className="px-4 mt-6 space-y-6 max-w-lg mx-auto">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-emerald-100">
            <div className="flex items-center gap-2 mb-2">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: "#00C89620" }}
              >
                <BookOpen className="w-4 h-4" style={{ color: "#00C896" }} />
              </div>
              <span className="text-xs text-gray-500 font-medium">Surahs</span>
            </div>
            <p className="text-2xl font-bold" style={{ color: "#00C896" }}>
              {memorizedSurahs}
              <span className="text-sm font-normal text-gray-400">/114</span>
            </p>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm border border-purple-100">
            <div className="flex items-center gap-2 mb-2">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: "#7C5CBF20" }}
              >
                <PenTool className="w-4 h-4" style={{ color: "#7C5CBF" }} />
              </div>
              <span className="text-xs text-gray-500 font-medium">Letters</span>
            </div>
            <p className="text-2xl font-bold" style={{ color: "#7C5CBF" }}>
              {masteredLetters}
              <span className="text-sm font-normal text-gray-400">/28</span>
            </p>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm border border-orange-100">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                <Flame className="w-4 h-4 text-orange-500" />
              </div>
              <span className="text-xs text-gray-500 font-medium">Streak</span>
            </div>
            <p className="text-2xl font-bold text-orange-500">
              {currentKid.streakDays}
              <span className="text-sm font-normal text-gray-400"> days</span>
            </p>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm border border-yellow-100">
            <div className="flex items-center gap-2 mb-2">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: "#FFD70020" }}
              >
                <Wallet className="w-4 h-4" style={{ color: "#FFD700" }} />
              </div>
              <span className="text-xs text-gray-500 font-medium">Wallet</span>
            </div>
            <p className="text-2xl font-bold" style={{ color: "#b8960c" }}>
              {formatSAR(currentKid.walletHalalas)}
            </p>
          </div>
        </div>

        {/* Tajweed Passport */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div
            className="px-5 py-4"
            style={{
              background: "linear-gradient(135deg, #7C5CBF, #5a3d99)",
            }}
          >
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Target className="w-5 h-5" />
              Tajweed Passport 🎯
            </h2>
          </div>
          <div className="p-5 space-y-4">
            {tajweedRules.map((rule) => (
              <div key={rule.id}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-gray-700">
                      {rule.name}
                    </span>
                    <span className="text-sm text-gray-400">
                      {rule.nameArabic}
                    </span>
                  </div>
                  <span
                    className="text-sm font-bold"
                    style={{ color: getScoreColor(rule.score) }}
                  >
                    {rule.score}%
                  </span>
                </div>
                <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${rule.score}%`,
                      backgroundColor: getScoreColor(rule.score),
                    }}
                  />
                </div>
              </div>
            ))}

            <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-600">
                Average Score
              </span>
              <span
                className="text-lg font-bold"
                style={{ color: getScoreColor(avgTajweedScore) }}
              >
                {avgTajweedScore}%
              </span>
            </div>
          </div>
        </div>

        {/* Badges Section */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <Award className="w-5 h-5" style={{ color: "#7C5CBF" }} />
              My Badges ({earnedCount}/{totalBadges})
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-2 mb-4 overflow-x-auto pb-1 scrollbar-hide">
            {filterTabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveFilter(tab.value)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${
                  activeFilter === tab.value
                    ? "text-white shadow-sm"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
                style={
                  activeFilter === tab.value
                    ? { backgroundColor: "#7C5CBF" }
                    : undefined
                }
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Badge Grid */}
          <div className="grid grid-cols-3 gap-3">
            {filteredBadges.map((badge) => (
              <div
                key={badge.id}
                className={`relative rounded-xl border-2 p-3 text-center transition ${
                  badge.earned
                    ? `${rarityBorderColor[badge.rarity]} bg-white hover:shadow-md`
                    : "border-gray-200 bg-gray-50 grayscale"
                }`}
                style={badge.earned ? undefined : { opacity: 0.5 }}
              >
                {!badge.earned && (
                  <div className="absolute inset-0 flex items-center justify-center z-10">
                    <div className="w-8 h-8 bg-gray-400/80 rounded-full flex items-center justify-center">
                      <Lock className="w-4 h-4 text-white" />
                    </div>
                  </div>
                )}
                <div className="text-3xl mb-1">{badge.icon}</div>
                <p className="text-xs font-bold text-gray-800 leading-tight">
                  {badge.name}
                </p>
                <p className="text-[10px] text-gray-500 mt-0.5 leading-tight">
                  {badge.description}
                </p>
                <span
                  className={`inline-block mt-1.5 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${rarityColors[badge.rarity]}`}
                >
                  {badge.rarity}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Jannah Garden Preview */}
        <div
          className="rounded-2xl p-5 shadow-sm border border-green-200"
          style={{
            background:
              "linear-gradient(135deg, #dcfce7, #d1fae5, #ccfbf1)",
          }}
        >
          <h2 className="text-lg font-bold text-green-800 mb-3">
            My Jannah Garden 🌳
          </h2>
          <div className="bg-white/60 rounded-xl p-4 text-center mb-3">
            <div className="text-4xl leading-relaxed tracking-widest">
              🌳🌸🌺🌳🦋🌈
            </div>
            <div className="text-3xl leading-relaxed tracking-widest mt-1">
              🌸🌳🌺🌳🌸
            </div>
          </div>
          <p className="text-sm text-green-700 font-medium text-center mb-3">
            Level {currentKid.level} - 5 decorations
          </p>
          <Link
            href="/garden"
            className="block w-full text-center text-white font-bold py-2.5 rounded-xl transition shadow-sm hover:opacity-90"
            style={{ backgroundColor: "#00C896" }}
          >
            Visit Garden
          </Link>
        </div>

        {/* Settings & Parent Zone Links */}
        <div className="space-y-3">
          <Link
            href="/settings"
            className="flex items-center justify-between bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <Settings className="w-5 h-5 text-gray-600" />
              </div>
              <span className="font-semibold text-gray-700">Settings</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </Link>

          <Link
            href="/parent"
            className="flex items-center justify-between bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
                <Shield className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <span className="font-semibold text-gray-700">Parent Zone</span>
                <p className="text-xs text-gray-400">Manage parental controls</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </Link>
        </div>
      </div>
    </div>
  );
}
