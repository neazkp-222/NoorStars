"use client";

import { useState } from "react";
import {
  Gift,
  Coins,
  PiggyBank,
  ShoppingCart,
  Star,
  ChevronRight,
  Check,
} from "lucide-react";
import { rewards } from "@/data/quran";

interface Reward {
  id: string;
  name: string;
  description: string;
  cost: number;
  icon: string;
  category: "toys" | "outings" | "treats" | "digital";
}

const categories = [
  { key: "all", label: "All" },
  { key: "toys", label: "Toys \uD83E\uDDF8" },
  { key: "outings", label: "Outings \uD83C\uDFDE\uFE0F" },
  { key: "treats", label: "Treats \uD83C\uDF66" },
  { key: "digital", label: "Digital \uD83C\uDFAE" },
];

const recentRedemptions = [
  { name: "Park Day", timeAgo: "3 days ago" },
  { name: "Game Time", timeAgo: "1 week ago" },
];

export default function RewardsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const userCoins = 350;
  const savingsGoal = 500;
  const savedCoins = 200;

  const filteredRewards: Reward[] =
    activeCategory === "all"
      ? rewards
      : rewards.filter((r: Reward) => r.category === activeCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-yellow-50 to-orange-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-500 to-yellow-500 px-5 pt-12 pb-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-3">
          <Gift className="w-8 h-8 text-white" />
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Rewards Store {"\uD83C\uDF81"}
          </h1>
        </div>
        <p className="text-amber-100 mt-1 text-sm font-medium ml-11">
          Spend your hard-earned coins!
        </p>
      </div>

      <div className="px-4 -mt-4 space-y-6">
        {/* Coin Balance Card */}
        <div className="bg-gradient-to-br from-amber-400 to-yellow-500 rounded-3xl p-5 shadow-xl border-2 border-yellow-300">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Coins className="w-5 h-5 text-yellow-900" />
                <p className="text-yellow-900 font-bold text-sm uppercase tracking-wide">
                  Your Coins
                </p>
              </div>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-5xl font-black text-white drop-shadow-md">
                  350
                </span>
                <span className="text-3xl">{"\uD83E\uDE99"}</span>
              </div>
              <p className="text-yellow-800 text-xs font-semibold mt-1">
                {"\u2728"} Earn more by memorizing!
              </p>
            </div>
            <div className="bg-white/30 rounded-2xl p-3 backdrop-blur-sm">
              <ShoppingCart className="w-10 h-10 text-yellow-900" />
            </div>
          </div>

          {/* Piggy Bank Savings Goal */}
          <div className="mt-4 bg-white/25 rounded-2xl p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-2">
              <PiggyBank className="w-5 h-5 text-yellow-900" />
              <p className="text-yellow-900 font-bold text-sm">
                Savings Goal {"\uD83D\uDC37"}
              </p>
            </div>
            <div className="flex items-center justify-between text-yellow-900 text-xs font-bold mb-1">
              <span>{savedCoins} coins saved</span>
              <span>{savingsGoal} coins goal</span>
            </div>
            <div className="w-full bg-yellow-200/60 rounded-full h-4 overflow-hidden">
              <div
                className="bg-gradient-to-r from-orange-400 to-amber-300 h-full rounded-full transition-all duration-500 flex items-center justify-end pr-1"
                style={{ width: `${(savedCoins / savingsGoal) * 100}%` }}
              >
                <span className="text-[10px] font-bold text-yellow-900">
                  {Math.round((savedCoins / savingsGoal) * 100)}%
                </span>
              </div>
            </div>
            <p className="text-yellow-800 text-xs mt-1 font-medium text-center">
              {savingsGoal - savedCoins} more coins to reach your goal!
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
                  ? "bg-amber-500 text-white shadow-amber-300 scale-105"
                  : "bg-white text-amber-700 border-2 border-amber-200 hover:border-amber-400"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Reward Cards Grid */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
            <h2 className="text-lg font-extrabold text-amber-900">
              Available Rewards
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {filteredRewards.map((reward: Reward) => {
              const canAfford = userCoins >= reward.cost;
              const coinsNeeded = reward.cost - userCoins;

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
                    <p className="text-gray-500 text-xs mt-1 leading-snug">
                      {reward.description}
                    </p>
                  </div>

                  <div className="mt-3 text-center">
                    <div className="flex items-center justify-center gap-1 mb-2">
                      <Coins className="w-4 h-4 text-amber-500" />
                      <span className="font-black text-amber-600 text-lg">
                        {reward.cost}
                      </span>
                    </div>

                    {canAfford ? (
                      <button className="w-full bg-gradient-to-r from-green-400 to-emerald-500 text-white font-bold text-sm py-2 px-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105 active:scale-95 flex items-center justify-center gap-1">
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
                          Need {Math.abs(coinsNeeded)} more coins
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Redemptions */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Check className="w-5 h-5 text-green-500" />
            <h2 className="text-lg font-extrabold text-amber-900">
              Recent Redemptions
            </h2>
          </div>
          <div className="space-y-2">
            {recentRedemptions.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl px-4 py-3 shadow-sm border-2 border-green-100 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 rounded-full p-2">
                    <Check className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800 text-sm">
                      {item.name}
                    </p>
                    <p className="text-gray-400 text-xs">
                      Redeemed {item.timeAgo} {"\u2705"}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-300" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
