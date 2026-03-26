"use client";

import { useState } from "react";
import {
  Heart,
  Trophy,
  Crown,
  Flame,
  Users,
  Star,
  ChevronRight,
  TrendingUp,
} from "lucide-react";
import { dreamWishes, leaderboard } from "@/data/quran";

interface DreamWish {
  id: string;
  childName: string;
  childAge: number;
  avatar: string;
  wish: string;
  description: string;
  target: number;
  raised: number;
  supporters: number;
  daysLeft: number;
}

interface LeaderboardEntry {
  rank: number;
  name: string;
  avatar: string;
  xp: number;
  streak: number;
  surahsComplete: number;
  isCurrentUser?: boolean;
}

const medalEmojis: Record<number, string> = { 1: "🥇", 2: "🥈", 3: "🥉" };

const podiumGradients: Record<number, string> = {
  1: "bg-gradient-to-br from-yellow-300 via-amber-400 to-yellow-500",
  2: "bg-gradient-to-br from-gray-200 via-slate-300 to-gray-400",
  3: "bg-gradient-to-br from-orange-300 via-amber-500 to-orange-600",
};

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState<"wishes" | "leaderboard">(
    "wishes"
  );

  const typedWishes = dreamWishes as DreamWish[];
  const typedLeaderboard = leaderboard as LeaderboardEntry[];

  const top3 = typedLeaderboard.filter((e) => e.rank <= 3);
  const rest = typedLeaderboard.filter((e) => e.rank > 3);

  // Reorder top3 for podium display: #2, #1, #3
  const podiumOrder = [
    top3.find((e) => e.rank === 2),
    top3.find((e) => e.rank === 1),
    top3.find((e) => e.rank === 3),
  ].filter(Boolean) as LeaderboardEntry[];

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-sky-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 px-4 pt-8 pb-6 text-white">
        <h1 className="text-center text-3xl font-extrabold tracking-tight">
          Community
        </h1>
        <p className="mt-1 text-center text-sm text-emerald-100">
          Support each other on the journey of Quran memorization!
        </p>
      </div>

      {/* Tabs */}
      <div className="sticky top-0 z-10 flex gap-2 bg-white/80 px-4 py-3 backdrop-blur-md">
        <button
          onClick={() => setActiveTab("wishes")}
          className={`flex-1 rounded-xl py-2.5 text-center text-sm font-bold transition-all ${
            activeTab === "wishes"
              ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-200"
              : "bg-gray-100 text-gray-500 hover:bg-gray-200"
          }`}
        >
          Dream Wishes 🌟
        </button>
        <button
          onClick={() => setActiveTab("leaderboard")}
          className={`flex-1 rounded-xl py-2.5 text-center text-sm font-bold transition-all ${
            activeTab === "leaderboard"
              ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-200"
              : "bg-gray-100 text-gray-500 hover:bg-gray-200"
          }`}
        >
          Leaderboard 🏆
        </button>
      </div>

      {/* Content */}
      <div className="px-4 pt-4">
        {activeTab === "wishes" && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {typedWishes.map((wish) => {
              const isFunded = wish.raised >= wish.target;
              const percentage = Math.min(
                Math.round((wish.raised / wish.target) * 100),
                100
              );

              return (
                <div
                  key={wish.id}
                  className="relative overflow-hidden rounded-2xl bg-white shadow-lg transition-transform hover:scale-[1.02]"
                >
                  {/* Funded badge */}
                  {isFunded && (
                    <div className="absolute right-3 top-3 z-10 rounded-full bg-green-500 px-3 py-1 text-xs font-bold text-white shadow-md">
                      Funded! 🎉
                    </div>
                  )}

                  {/* Card top accent */}
                  <div className="h-2 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400" />

                  <div className="p-5">
                    {/* Child info */}
                    <div className="mb-3 flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-emerald-100 to-teal-100 text-2xl shadow-inner">
                        {wish.avatar}
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-gray-800">
                          {wish.childName}
                        </h3>
                        <p className="text-xs text-gray-400">
                          Age {wish.childAge}
                        </p>
                      </div>
                    </div>

                    {/* Wish info */}
                    <h4 className="mb-1 text-lg font-bold text-gray-900">
                      {wish.wish}
                    </h4>
                    <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-gray-500">
                      {wish.description}
                    </p>

                    {/* Progress bar */}
                    <div className="mb-1 flex items-center justify-between text-xs font-semibold">
                      <span className="text-emerald-600">
                        ${wish.raised.toLocaleString()} raised
                      </span>
                      <span className="text-gray-400">
                        ${wish.target.toLocaleString()} goal
                      </span>
                    </div>
                    <div className="mb-3 h-3 w-full overflow-hidden rounded-full bg-gray-100">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isFunded
                            ? "bg-gradient-to-r from-green-400 to-emerald-500"
                            : "bg-gradient-to-r from-emerald-400 to-teal-500"
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <p className="mb-4 text-center text-xs font-bold text-emerald-600">
                      {percentage}% funded
                    </p>

                    {/* Footer: supporters + days left */}
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-sm text-pink-500">
                        <Heart className="h-4 w-4 fill-pink-500" />
                        <span className="font-semibold">
                          {wish.supporters}
                        </span>
                        <span className="text-xs text-gray-400">
                          supporters
                        </span>
                      </div>
                      <div className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-600">
                        {wish.daysLeft} days left
                      </div>
                    </div>

                    {/* Support button */}
                    <button
                      className={`flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold text-white shadow-md transition-all hover:shadow-lg ${
                        isFunded
                          ? "cursor-default bg-gray-300"
                          : "bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 active:scale-95"
                      }`}
                      disabled={isFunded}
                    >
                      {isFunded ? (
                        "Fully Funded"
                      ) : (
                        <>
                          <Heart className="h-4 w-4" />
                          Support
                          <ChevronRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === "leaderboard" && (
          <div>
            {/* Podium Section */}
            <div className="mb-8">
              <div className="mb-4 flex items-center justify-center gap-2">
                <Trophy className="h-6 w-6 text-amber-500" />
                <h2 className="text-xl font-extrabold text-gray-800">
                  Top Memorizers
                </h2>
                <Trophy className="h-6 w-6 text-amber-500" />
              </div>

              <div className="flex items-end justify-center gap-3">
                {podiumOrder.map((entry) => {
                  const isFirst = entry.rank === 1;
                  return (
                    <div
                      key={entry.rank}
                      className={`flex flex-col items-center rounded-2xl p-4 shadow-lg transition-transform hover:scale-105 ${
                        podiumGradients[entry.rank]
                      } ${isFirst ? "min-h-[220px] w-32" : "min-h-[180px] w-28"}`}
                    >
                      {/* Crown for #1 */}
                      {isFirst && (
                        <Crown className="mb-1 h-7 w-7 text-yellow-700 drop-shadow" />
                      )}

                      {/* Medal */}
                      <span className="text-3xl">{medalEmojis[entry.rank]}</span>

                      {/* Avatar */}
                      <div
                        className={`mt-2 flex items-center justify-center rounded-full bg-white/60 text-2xl shadow-inner ${
                          isFirst ? "h-14 w-14" : "h-11 w-11"
                        }`}
                      >
                        {entry.avatar}
                      </div>

                      {/* Name */}
                      <p
                        className={`mt-2 text-center font-extrabold text-white drop-shadow ${
                          isFirst ? "text-sm" : "text-xs"
                        }`}
                      >
                        {entry.name}
                      </p>

                      {/* XP */}
                      <div className="mt-1 flex items-center gap-1 rounded-full bg-white/30 px-2 py-0.5">
                        <Star className="h-3.5 w-3.5 text-white" />
                        <span className="text-xs font-bold text-white">
                          {entry.xp.toLocaleString()} XP
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Remaining Rankings */}
            <div className="mb-4 flex items-center gap-2 px-1">
              <TrendingUp className="h-5 w-5 text-emerald-500" />
              <h3 className="text-base font-bold text-gray-700">Rankings</h3>
            </div>

            <div className="space-y-2.5">
              {rest.map((entry) => (
                <div
                  key={entry.rank}
                  className={`flex items-center gap-3 rounded-2xl p-4 shadow transition-all ${
                    entry.isCurrentUser
                      ? "border-2 border-emerald-300 bg-emerald-50"
                      : "border border-gray-100 bg-white"
                  }`}
                >
                  {/* Rank */}
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-gray-100 text-sm font-extrabold text-gray-600">
                    #{entry.rank}
                  </div>

                  {/* Avatar */}
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-100 to-teal-100 text-xl">
                    {entry.avatar}
                  </div>

                  {/* Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-gray-800">
                        {entry.name}
                      </p>
                      {entry.isCurrentUser && (
                        <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-bold text-white">
                          YOU
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 flex items-center gap-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <Star className="h-3 w-3 text-amber-400" />
                        {entry.xp.toLocaleString()} XP
                      </span>
                      <span className="flex items-center gap-1">
                        <Flame className="h-3 w-3 text-orange-400" />
                        {entry.streak} day streak 🔥
                      </span>
                    </div>
                  </div>

                  {/* Surahs count */}
                  <div className="flex flex-col items-center">
                    <p className="text-base font-extrabold text-emerald-600">
                      {entry.surahsComplete}
                    </p>
                    <p className="text-[10px] text-gray-400">Surahs</p>
                  </div>

                  <ChevronRight className="h-4 w-4 flex-shrink-0 text-gray-300" />
                </div>
              ))}
            </div>

            {/* Community stats footer */}
            <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 p-5 text-center text-white shadow-lg">
              <Users className="mx-auto mb-2 h-8 w-8" />
              <p className="text-lg font-extrabold">
                Join {typedLeaderboard.length}+ Memorizers!
              </p>
              <p className="mt-1 text-xs text-emerald-100">
                Keep memorizing to climb the leaderboard and earn rewards!
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
