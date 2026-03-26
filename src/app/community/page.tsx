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
  Shield,
  Video,
} from "lucide-react";
import { campaigns, leaderboard, formatSAR } from "@/data/quran";

type Tab = "wishes" | "leaderboard";

const medalEmojis: Record<number, string> = { 1: "\u{1F947}", 2: "\u{1F948}", 3: "\u{1F949}" };

const podiumGradients: Record<number, string> = {
  1: "from-yellow-300 via-amber-400 to-yellow-500",
  2: "from-gray-200 via-slate-300 to-gray-400",
  3: "from-orange-300 via-amber-500 to-orange-600",
};

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState<Tab>("wishes");

  const top3 = leaderboard.filter((e) => e.rank <= 3);
  const rest = leaderboard.filter((e) => e.rank > 3);

  const podiumOrder = [
    top3.find((e) => e.rank === 2),
    top3.find((e) => e.rank === 1),
    top3.find((e) => e.rank === 3),
  ].filter(Boolean);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#e6faf3] via-white to-[#eaf4ff] pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#00C896] via-[#7C5CBF] to-[#4DB8FF] px-4 pt-8 pb-6 text-white">
        <h1 className="text-center text-3xl font-extrabold tracking-tight">
          NoorStars Community
        </h1>
        <p className="mt-1 text-center text-sm text-white/80">
          Support each other on the journey of Quran memorization!
        </p>
      </div>

      {/* Tabs */}
      <div className="sticky top-0 z-10 flex gap-2 bg-white/80 px-4 py-3 backdrop-blur-md">
        <button
          onClick={() => setActiveTab("wishes")}
          className={`flex-1 rounded-xl py-2.5 text-center text-sm font-bold transition-all ${
            activeTab === "wishes"
              ? "bg-gradient-to-r from-[#00C896] to-[#7C5CBF] text-white shadow-lg shadow-[#00C896]/30"
              : "bg-gray-100 text-gray-500 hover:bg-gray-200"
          }`}
        >
          {"Dream Wishes 🌟"}
        </button>
        <button
          onClick={() => setActiveTab("leaderboard")}
          className={`flex-1 rounded-xl py-2.5 text-center text-sm font-bold transition-all ${
            activeTab === "leaderboard"
              ? "bg-gradient-to-r from-[#FFD700] to-[#FF6EB4] text-white shadow-lg shadow-[#FFD700]/30"
              : "bg-gray-100 text-gray-500 hover:bg-gray-200"
          }`}
        >
          {"Leaderboard 🏆"}
        </button>
      </div>

      {/* Content */}
      <div className="px-4 pt-4">
        {/* ─── Dream Wishes Tab ─── */}
        {activeTab === "wishes" && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {campaigns.map((c) => {
              const isFunded = c.status === "funded";
              const percentage = Math.min(
                Math.round((c.raisedHalalas / c.goalHalalas) * 100),
                100
              );

              return (
                <div
                  key={c.id}
                  className="relative overflow-hidden rounded-[20px] bg-white shadow-lg transition-transform hover:scale-[1.02]"
                >
                  {/* Funded badge */}
                  {isFunded && (
                    <div className="absolute right-3 top-3 z-10 rounded-full bg-[#00C896] px-3 py-1 text-xs font-bold text-white shadow-md">
                      {"Funded! 🎉"}
                    </div>
                  )}

                  {/* Card accent bar */}
                  <div className="h-2 bg-gradient-to-r from-[#00C896] via-[#7C5CBF] to-[#4DB8FF]" />

                  <div className="p-5">
                    {/* Child info */}
                    <div className="mb-3 flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#00C896]/20 to-[#7C5CBF]/20 text-2xl shadow-inner">
                        {c.avatar}
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-gray-800">
                          {c.childName}
                        </h3>
                        <p className="text-xs text-gray-400">
                          Age {c.childAge}
                        </p>
                      </div>
                    </div>

                    {/* Toy / wish info */}
                    <h4 className="mb-1 text-lg font-bold text-gray-900">
                      {c.toyName}
                    </h4>
                    <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-gray-500">
                      {c.description}
                    </p>

                    {/* Progress bar */}
                    <div className="mb-1 flex items-center justify-between text-xs font-semibold">
                      <span className="text-[#00C896]">
                        {formatSAR(c.raisedHalalas)}
                      </span>
                      <span className="text-gray-400">
                        {formatSAR(c.goalHalalas)}
                      </span>
                    </div>
                    <div className="mb-1 h-3 w-full overflow-hidden rounded-full bg-gray-100">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isFunded
                            ? "bg-gradient-to-r from-[#00C896] to-[#FFD700]"
                            : "bg-gradient-to-r from-[#00C896] to-[#4DB8FF]"
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <p className="mb-4 text-center text-xs font-bold text-[#00C896]">
                      {percentage}% funded
                    </p>

                    {/* Supporters + days left */}
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-sm text-[#FF6EB4]">
                        <Heart className="h-4 w-4 fill-[#FF6EB4]" />
                        <span className="font-semibold">
                          {c.supporterCount}
                        </span>
                        <span className="text-xs text-gray-400">
                          supporters
                        </span>
                      </div>
                      <div className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-600">
                        {c.daysLeft} days left
                      </div>
                    </div>

                    {/* Linked recitations badge */}
                    <div className="mb-3 flex items-center gap-1.5">
                      <Video className="h-4 w-4 text-[#7C5CBF]" />
                      <span className="rounded-full bg-[#7C5CBF]/10 px-2.5 py-0.5 text-xs font-semibold text-[#7C5CBF]">
                        {c.linkedRecitations} recitations
                      </span>
                    </div>

                    {/* Support button */}
                    <button
                      className={`flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold text-white shadow-md transition-all hover:shadow-lg ${
                        isFunded
                          ? "cursor-default bg-gray-300"
                          : "bg-gradient-to-r from-[#00C896] to-[#00b386] hover:from-[#00b386] hover:to-[#009973] active:scale-95"
                      }`}
                      disabled={isFunded}
                    >
                      {isFunded ? (
                        "Fully Funded"
                      ) : (
                        <>
                          {"Support 💚"}
                        </>
                      )}
                    </button>

                    {/* Escrow notice */}
                    <div className="mt-2 flex items-center justify-center gap-1 text-center">
                      <Shield className="h-3 w-3 text-gray-300" />
                      <p className="text-[10px] text-gray-400">
                        Funds held safely until goal is met
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ─── Leaderboard Tab ─── */}
        {activeTab === "leaderboard" && (
          <div>
            {/* Podium Section */}
            <div className="mb-8">
              <div className="mb-4 flex items-center justify-center gap-2">
                <Trophy className="h-6 w-6 text-[#FFD700]" />
                <h2 className="text-xl font-extrabold text-gray-800">
                  Top Memorizers
                </h2>
                <Trophy className="h-6 w-6 text-[#FFD700]" />
              </div>

              <div className="flex items-end justify-center gap-3">
                {podiumOrder.map((entry) => {
                  if (!entry) return null;
                  const isFirst = entry.rank === 1;
                  return (
                    <div
                      key={entry.rank}
                      className={`flex flex-col items-center rounded-2xl bg-gradient-to-br ${
                        podiumGradients[entry.rank]
                      } p-4 shadow-lg transition-transform hover:scale-105 ${
                        isFirst ? "min-h-[240px] w-32" : "min-h-[190px] w-28"
                      }`}
                    >
                      {/* Crown for #1 */}
                      {isFirst && (
                        <Crown className="mb-1 h-7 w-7 text-yellow-700 drop-shadow" />
                      )}

                      {/* Medal */}
                      <span className="text-3xl">
                        {medalEmojis[entry.rank]}
                      </span>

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

                      {/* Mosque */}
                      {entry.mosque && (
                        <p className="mt-1 text-center text-[10px] font-medium text-white/80">
                          {entry.mosque}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Remaining Rankings */}
            <div className="mb-4 flex items-center gap-2 px-1">
              <TrendingUp className="h-5 w-5 text-[#00C896]" />
              <h3 className="text-base font-bold text-gray-700">Rankings</h3>
            </div>

            <div className="space-y-2.5">
              {rest.map((entry) => (
                <div
                  key={entry.rank}
                  className={`flex items-center gap-3 rounded-2xl p-4 shadow transition-all ${
                    entry.isCurrentUser
                      ? "border-2 border-[#00C896]/40 bg-[#00C896]/10"
                      : "border border-gray-100 bg-white"
                  }`}
                >
                  {/* Rank */}
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-gray-100 text-sm font-extrabold text-gray-600">
                    #{entry.rank}
                  </div>

                  {/* Avatar */}
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#00C896]/20 to-[#4DB8FF]/20 text-xl">
                    {entry.avatar}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-gray-800 truncate">
                        {entry.name}
                      </p>
                      {entry.isCurrentUser && (
                        <span className="rounded-full bg-[#00C896] px-2 py-0.5 text-[10px] font-bold text-white">
                          YOU
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 flex items-center gap-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <Star className="h-3 w-3 text-[#FFD700]" />
                        {entry.xp.toLocaleString()} XP
                      </span>
                      <span className="flex items-center gap-1">
                        <Flame className="h-3 w-3 text-orange-400" />
                        {entry.streak}{"🔥"}
                      </span>
                    </div>
                    {entry.mosque && (
                      <p className="mt-0.5 text-[10px] text-gray-400 truncate">
                        {entry.mosque}
                      </p>
                    )}
                  </div>

                  {/* Surahs count */}
                  <div className="flex flex-col items-center">
                    <p className="text-base font-extrabold text-[#00C896]">
                      {entry.surahsComplete}
                    </p>
                    <p className="text-[10px] text-gray-400">Surahs</p>
                  </div>

                  <ChevronRight className="h-4 w-4 flex-shrink-0 text-gray-300" />
                </div>
              ))}
            </div>

            {/* Community stats footer */}
            <div className="mt-8 rounded-2xl bg-gradient-to-r from-[#00C896] to-[#4DB8FF] p-5 text-center text-white shadow-lg">
              <Users className="mx-auto mb-2 h-8 w-8" />
              <p className="text-lg font-extrabold">
                Join {leaderboard.length}+ Memorizers!
              </p>
              <p className="mt-1 text-xs text-white/80">
                Keep memorizing to climb the leaderboard and earn rewards!
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
