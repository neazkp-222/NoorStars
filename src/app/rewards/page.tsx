"use client";

import { useState } from "react";
import {
  Gift,
  Wallet,
  ShoppingCart,
  Star,
  ChevronRight,
  Check,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
} from "lucide-react";
import {
  rewards,
  currentKid,
  walletTransactions,
  formatSAR,
} from "@/data/quran";

const categories = [
  { key: "all", label: "All" },
  { key: "toys", label: "Toys \uD83E\uDDF8" },
  { key: "outings", label: "Outings \uD83C\uDFDE\uFE0F" },
  { key: "treats", label: "Treats \uD83C\uDF66" },
  { key: "digital", label: "Digital \uD83C\uDFAE" },
];

const typeBadge: Record<string, { label: string; color: string }> = {
  topup: { label: "Top Up", color: "bg-blue-100 text-blue-700" },
  reward: { label: "Reward", color: "bg-green-100 text-green-700" },
  purchase: { label: "Purchase", color: "bg-red-100 text-red-700" },
  gift: { label: "Gift", color: "bg-purple-100 text-purple-700" },
  pledge_refund: { label: "Refund", color: "bg-gray-100 text-gray-700" },
};

export default function RewardsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const walletHalalas = currentKid.walletHalalas;
  const savingsGoalHalalas = 5000;
  const savingsProgress = Math.min(
    (walletHalalas / savingsGoalHalalas) * 100,
    100
  );

  const filteredRewards =
    activeCategory === "all"
      ? rewards
      : rewards.filter((r) => r.category === activeCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-yellow-50 to-orange-50 pb-24">
      {/* Header */}
      <div
        className="px-5 pt-12 pb-6 rounded-b-3xl shadow-lg"
        style={{
          background: "linear-gradient(135deg, #FFD700, #f5c800)",
        }}
      >
        <div className="flex items-center gap-3">
          <Gift className="w-8 h-8 text-white" />
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Rewards Store {"\uD83C\uDF81"}
          </h1>
        </div>
        <p className="text-yellow-100 mt-1 text-sm font-medium ml-11">
          Spend your hard-earned halalas!
        </p>
      </div>

      <div className="px-4 -mt-4 space-y-6">
        {/* Wallet Balance Card */}
        <div className="bg-gradient-to-br from-[#00C896] to-emerald-600 rounded-3xl p-5 shadow-xl border-2 border-emerald-400">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Wallet className="w-5 h-5 text-emerald-100" />
                <p className="text-emerald-100 font-bold text-sm uppercase tracking-wide">
                  {"\uD83D\uDCB0"} Your Wallet
                </p>
              </div>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-4xl font-black text-white drop-shadow-md">
                  {formatSAR(walletHalalas)}
                </span>
              </div>
              <p className="text-emerald-200 text-xs font-semibold mt-1">
                1 SAR = 100 halalas
              </p>
            </div>
            <div className="bg-white/20 rounded-2xl p-3 backdrop-blur-sm">
              <ShoppingCart className="w-10 h-10 text-white" />
            </div>
          </div>

          {/* Savings Goal */}
          <div className="mt-4 bg-white/20 rounded-2xl p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-5 h-5 text-yellow-300 fill-yellow-300" />
              <p className="text-white font-bold text-sm">Savings Goal</p>
            </div>
            <div className="flex items-center justify-between text-emerald-100 text-xs font-bold mb-1">
              <span>
                {walletHalalas} / {savingsGoalHalalas} halalas
              </span>
              <span>{Math.round(savingsProgress)}%</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-4 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500 flex items-center justify-end pr-1"
                style={{
                  width: `${savingsProgress}%`,
                  background: "linear-gradient(90deg, #FFD700, #f5c800)",
                }}
              >
                <span className="text-[10px] font-bold text-yellow-900">
                  {Math.round(savingsProgress)}%
                </span>
              </div>
            </div>
            <p className="text-emerald-100 text-xs mt-2 font-medium text-center">
              Goal: {formatSAR(savingsGoalHalalas)} for LEGO Set
            </p>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-200 shadow-sm ${
                activeCategory === cat.key
                  ? "text-white shadow-emerald-300 scale-105"
                  : "bg-white text-gray-700 border-2 border-gray-200 hover:border-emerald-400"
              }`}
              style={
                activeCategory === cat.key
                  ? { background: "#00C896" }
                  : undefined
              }
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Reward Cards Grid */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Star className="w-5 h-5 fill-yellow-400" style={{ color: "#FFD700" }} />
            <h2 className="text-lg font-extrabold text-gray-900">
              Available Rewards
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {filteredRewards.map((reward) => {
              const canAfford = reward.costHalalas <= walletHalalas;
              const deficit = reward.costHalalas - walletHalalas;

              return (
                <div
                  key={reward.id}
                  className={`bg-white rounded-2xl p-4 shadow-md border-2 transition-all duration-200 hover:scale-[1.02] ${
                    canAfford
                      ? "border-green-200 hover:shadow-green-100"
                      : "border-gray-200 opacity-80"
                  }`}
                >
                  <div className="text-center">
                    <span className="text-4xl block mb-2">{reward.icon}</span>
                    <h3 className="font-extrabold text-gray-800 text-sm leading-tight">
                      {reward.name}
                    </h3>
                    <p
                      className="text-gray-400 text-xs mt-0.5 font-medium"
                      dir="rtl"
                    >
                      {reward.nameArabic}
                    </p>
                    <p className="text-gray-500 text-xs mt-1 leading-snug">
                      {reward.description}
                    </p>
                  </div>

                  <div className="mt-3 text-center">
                    <div className="flex items-center justify-center gap-1 mb-2">
                      <span
                        className="font-black text-lg"
                        style={{ color: "#00C896" }}
                      >
                        {formatSAR(reward.costHalalas)}
                      </span>
                    </div>

                    {canAfford ? (
                      <button
                        className="w-full text-white font-bold text-sm py-2 px-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105 active:scale-95 flex items-center justify-center gap-1"
                        style={{ background: "#00C896" }}
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        Redeem
                      </button>
                    ) : (
                      <div>
                        <button
                          disabled
                          className="w-full bg-gray-200 text-gray-400 font-bold text-sm py-2 px-3 rounded-xl cursor-not-allowed"
                        >
                          Redeem
                        </button>
                        <p className="text-red-400 text-xs font-semibold mt-1">
                          Need {formatSAR(deficit)} more
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Transaction History */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Check className="w-5 h-5" style={{ color: "#00C896" }} />
            <h2 className="text-lg font-extrabold text-gray-900">
              Recent Transactions
            </h2>
          </div>
          <div className="space-y-2">
            {walletTransactions.map((tx) => {
              const isPositive = tx.amountHalalas >= 0;
              const badge = typeBadge[tx.type] || typeBadge.reward;

              return (
                <div
                  key={tx.id}
                  className="bg-white rounded-2xl px-4 py-3 shadow-sm border border-gray-100 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`rounded-full p-2 ${
                        isPositive ? "bg-green-100" : "bg-red-100"
                      }`}
                    >
                      {isPositive ? (
                        <ArrowUpRight className="w-4 h-4 text-green-600" />
                      ) : (
                        <ArrowDownRight className="w-4 h-4 text-red-600" />
                      )}
                    </div>
                    <div>
                      <p className="font-bold text-gray-800 text-sm">
                        {tx.description}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <p className="text-gray-400 text-xs">{tx.createdAt}</p>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${badge.color}`}
                        >
                          {badge.label}
                        </span>
                      </div>
                    </div>
                  </div>
                  <span
                    className={`font-black text-sm ${
                      isPositive ? "text-green-600" : "text-red-500"
                    }`}
                  >
                    {isPositive ? "+" : ""}
                    {formatSAR(tx.amountHalalas)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pending Approvals */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Clock className="w-5 h-5" style={{ color: "#7C5CBF" }} />
            <h2 className="text-lg font-extrabold text-gray-900">
              Pending Approvals
            </h2>
          </div>
          <div
            className="rounded-2xl p-4 shadow-md border-2"
            style={{
              background:
                "linear-gradient(135deg, rgba(124,92,191,0.08), rgba(124,92,191,0.15))",
              borderColor: "rgba(124,92,191,0.3)",
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="rounded-full p-2"
                  style={{ background: "rgba(124,92,191,0.15)" }}
                >
                  <Clock className="w-5 h-5" style={{ color: "#7C5CBF" }} />
                </div>
                <div>
                  <p className="font-bold text-gray-800 text-sm">
                    {"\u23F3"} Waiting for Baba&apos;s approval
                  </p>
                  <p className="text-gray-500 text-xs mt-0.5">
                    Game Time &mdash; {formatSAR(250)}
                  </p>
                </div>
              </div>
              <span
                className="text-xs font-bold px-3 py-1 rounded-full"
                style={{
                  background: "rgba(124,92,191,0.15)",
                  color: "#7C5CBF",
                }}
              >
                Pending
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
