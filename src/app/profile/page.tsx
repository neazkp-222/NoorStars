"use client";

import { useState } from "react";
import Link from "next/link";
import {
  User,
  Star,
  BookOpen,
  Flame,
  Zap,
  Coins,
  Award,
  Settings,
  Shield,
  Lock,
  ChevronRight,
} from "lucide-react";
import { badges, surahs } from "@/data/quran";

type BadgeCategory = "all" | "memorization" | "consistency" | "community" | "special";

const rarityColors: Record<string, string> = {
  common: "bg-gray-200 text-gray-700",
  rare: "bg-blue-200 text-blue-700",
  epic: "bg-purple-200 text-purple-700",
  legendary: "bg-yellow-200 text-yellow-700",
};

const rarityBorder: Record<string, string> = {
  common: "border-gray-300",
  rare: "border-blue-400",
  epic: "border-purple-400",
  legendary: "border-yellow-400",
};

export default function ProfilePage() {
  const [activeFilter, setActiveFilter] = useState<BadgeCategory>("all");

  const earnedCount = badges.filter((b) => b.earned).length;
  const totalBadges = badges.length;

  const memorizedSurahs = surahs.filter((s) => s.memorized === s.verses).length;

  const filteredBadges =
    activeFilter === "all"
      ? badges
      : badges.filter((b) => b.category === activeFilter);

  const filterTabs: { label: string; value: BadgeCategory }[] = [
    { label: "All", value: "all" },
    { label: "Memorization", value: "memorization" },
    { label: "Consistency", value: "consistency" },
    { label: "Community", value: "community" },
    { label: "Special", value: "special" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-teal-50 pb-24">
      {/* Profile Header Card */}
      <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-b-3xl px-6 pt-10 pb-8 text-white shadow-lg">
        <div className="flex flex-col items-center text-center">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-5xl shadow-md mb-4">
            <span>&#11088;</span>
          </div>
          <h1 className="text-2xl font-bold">Ahmad Ibrahim</h1>
          <p className="text-emerald-100 text-sm mt-1 flex items-center gap-1">
            <Star className="w-4 h-4" />
            Level 12 Quran Explorer
          </p>
          <div className="flex items-center gap-3 mt-4 text-sm text-emerald-100">
            <span className="font-semibold text-white">20 Surahs</span>
            <span>|</span>
            <span className="font-semibold text-white">15 Day Streak</span>
            <span>|</span>
            <span className="font-semibold text-white">8,750 XP</span>
          </div>
          <button className="mt-4 px-4 py-1.5 border border-white/60 rounded-full text-xs font-medium hover:bg-white/10 transition flex items-center gap-1">
            <User className="w-3.5 h-3.5" />
            Edit Profile
          </button>
        </div>
      </div>

      <div className="px-4 mt-6 space-y-6 max-w-lg mx-auto">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-blue-100">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-blue-600" />
              </div>
              <span className="text-xs text-gray-500 font-medium">Surahs Memorized</span>
            </div>
            <p className="text-2xl font-bold text-blue-700">{memorizedSurahs}/114</p>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm border border-amber-100">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center">
                <Zap className="w-4 h-4 text-amber-600" />
              </div>
              <span className="text-xs text-gray-500 font-medium">Total XP</span>
            </div>
            <p className="text-2xl font-bold text-amber-700">8,750</p>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm border border-orange-100">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                <Flame className="w-4 h-4 text-orange-600" />
              </div>
              <span className="text-xs text-gray-500 font-medium">Current Streak</span>
            </div>
            <p className="text-2xl font-bold text-orange-700">15 days</p>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm border border-emerald-100">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                <Coins className="w-4 h-4 text-emerald-600" />
              </div>
              <span className="text-xs text-gray-500 font-medium">Coins</span>
            </div>
            <p className="text-2xl font-bold text-emerald-700">350</p>
          </div>
        </div>

        {/* Badges Section */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <Award className="w-5 h-5 text-purple-500" />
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
                    ? "bg-purple-500 text-white shadow-sm"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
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
                    ? `${rarityBorder[badge.rarity]} bg-white hover:shadow-md`
                    : "border-gray-200 bg-gray-50 opacity-50 grayscale"
                }`}
              >
                {!badge.earned && (
                  <div className="absolute inset-0 flex items-center justify-center z-10">
                    <div className="w-8 h-8 bg-gray-400/80 rounded-full flex items-center justify-center">
                      <Lock className="w-4 h-4 text-white" />
                    </div>
                  </div>
                )}
                <div className="text-3xl mb-1">{badge.icon}</div>
                <p className="text-xs font-bold text-gray-800 leading-tight">{badge.name}</p>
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
        <div className="bg-gradient-to-br from-green-100 via-emerald-50 to-teal-100 rounded-2xl p-5 shadow-sm border border-green-200">
          <h2 className="text-lg font-bold text-green-800 mb-3">
            My Jannah Garden <span className="ml-1">&#127796;</span>
          </h2>
          <div className="bg-white/60 rounded-xl p-4 text-center mb-3">
            <div className="text-4xl leading-relaxed tracking-widest">
              <span>&#127795;</span>
              <span>&#127800;</span>
              <span>&#127802;</span>
              <span>&#127795;</span>
              <span>&#129419;</span>
              <span>&#127752;</span>
            </div>
            <div className="text-3xl leading-relaxed tracking-widest mt-1">
              <span>&#127800;</span>
              <span>&#127795;</span>
              <span>&#127802;</span>
              <span>&#127795;</span>
              <span>&#127800;</span>
            </div>
          </div>
          <p className="text-sm text-green-700 font-medium text-center mb-3">
            Level 12 - 5 decorations unlocked
          </p>
          <Link
            href="/garden"
            className="block w-full text-center bg-green-500 hover:bg-green-600 text-white font-bold py-2.5 rounded-xl transition shadow-sm"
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
