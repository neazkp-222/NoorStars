"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Lock,
  Wallet,
  Plus,
  Clock,
  Target,
  Video,
  Settings,
  Shield,
  Bell,
  Eye,
  TrendingUp,
  Calendar,
  Check,
  X,
} from "lucide-react";
import { useState } from "react";
import { currentKid, walletTransactions, formatSAR } from "@/data/quran";

export default function ParentDashboard() {
  const [allowCommunity, setAllowCommunity] = useState(true);
  const [allowVideoUploads, setAllowVideoUploads] = useState(false);
  const [screenLimit, setScreenLimit] = useState(true);
  const [autoTopUp, setAutoTopUp] = useState(false);

  const weeklyData = [30, 45, 20, 60, 35, 50, 40];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const maxMinutes = Math.max(...weeklyData);

  const tajweedRules: { name: string; nameArabic: string; key: string }[] = [
    { name: "Ghunna", nameArabic: "غنة", key: "ghunna" },
    { name: "Ikhfa", nameArabic: "إخفاء", key: "ikhfa" },
    { name: "Idgham", nameArabic: "إدغام", key: "idgham" },
    { name: "Iqlab", nameArabic: "إقلاب", key: "iqlab" },
    { name: "Izhar", nameArabic: "إظهار", key: "izhar" },
    { name: "Madd", nameArabic: "مد", key: "madd" },
    { name: "Qalqalah", nameArabic: "قلقلة", key: "qalqalah" },
  ];

  function getTajweedColor(score: number): string {
    if (score >= 85) return "#00C896";
    if (score >= 70) return "#FFD700";
    if (score >= 55) return "#f59e0b";
    return "#ef4444";
  }

  function getBarColor(minutes: number): string {
    if (minutes >= 50) return "#00C896";
    if (minutes >= 40) return "#7C5CBF";
    if (minutes >= 30) return "#3b82f6";
    return "#FFD700";
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-stone-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-slate-600" />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-slate-800">
                  Parent Dashboard 🔐
                </h1>
              </div>
              <p className="text-sm text-slate-500">
                Monitor {currentKid.displayName}&apos;s progress
              </p>
            </div>
          </div>
          <div className="p-2 rounded-full bg-amber-50 border border-amber-200">
            <Shield className="w-5 h-5 text-amber-600" />
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* Child Summary Card */}
        <section className="bg-white rounded-2xl shadow-sm border-l-4 border-[#00C896] p-6">
          <div className="flex items-start justify-between flex-wrap gap-3">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00C896] to-emerald-600 flex items-center justify-center text-white text-2xl font-bold shadow-md">
                {currentKid.avatarEmoji}
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  {currentKid.displayName}
                </h2>
                <p className="text-sm text-slate-500">
                  Level {currentKid.level} &bull; {currentKid.xp.toLocaleString()} XP
                </p>
              </div>
            </div>
            <span className="text-sm bg-emerald-50 text-emerald-700 font-medium px-3 py-1 rounded-full border border-emerald-200">
              Overall: Excellent Progress 🌟
            </span>
          </div>
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-slate-50 rounded-xl p-4 text-center border border-slate-100">
              <TrendingUp className="w-5 h-5 text-[#00C896] mx-auto mb-1" />
              <p className="text-2xl font-bold text-slate-800">{currentKid.level}</p>
              <p className="text-xs text-slate-500 font-medium">Level</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 text-center border border-slate-100">
              <Calendar className="w-5 h-5 text-orange-500 mx-auto mb-1" />
              <p className="text-2xl font-bold text-slate-800">{currentKid.streakDays}</p>
              <p className="text-xs text-slate-500 font-medium">Day Streak</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 text-center border border-slate-100">
              <Target className="w-5 h-5 text-[#7C5CBF] mx-auto mb-1" />
              <p className="text-2xl font-bold text-slate-800">
                {currentKid.masteredSurahIds.length}
              </p>
              <p className="text-xs text-slate-500 font-medium">Surahs Memorized</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 text-center border border-slate-100">
              <TrendingUp className="w-5 h-5 text-blue-500 mx-auto mb-1" />
              <p className="text-2xl font-bold text-slate-800">
                {currentKid.xp.toLocaleString()}
              </p>
              <p className="text-xs text-slate-500 font-medium">Total XP</p>
            </div>
          </div>
        </section>

        {/* Wallet Management Card */}
        <section className="bg-white rounded-2xl shadow-sm border-l-4 border-[#FFD700] p-6">
          <div className="flex items-center gap-2 mb-4">
            <Wallet className="w-5 h-5 text-[#FFD700]" />
            <h2 className="text-lg font-bold text-slate-800">Wallet Management</h2>
          </div>
          <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
            <div>
              <p className="text-sm text-slate-500">Wallet Balance</p>
              <p className="text-3xl font-bold text-[#00C896]">
                {formatSAR(currentKid.walletHalalas)}
              </p>
            </div>
            <div className="text-right">
              <button className="flex items-center gap-2 bg-[#FFD700] hover:bg-amber-500 text-slate-900 font-semibold px-5 py-2.5 rounded-xl transition-colors shadow-sm">
                <Plus className="w-4 h-4" />
                Add Funds
              </button>
              <p className="text-xs text-slate-400 mt-1">
                Top up via Moyasar (mada, STC Pay, Apple Pay)
              </p>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4">
            <h3 className="text-sm font-semibold text-slate-600 mb-3">
              Recent Transactions
            </h3>
            <div className="space-y-3">
              {walletTransactions.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between text-sm"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        tx.amountHalalas >= 0 ? "bg-[#00C896]" : "bg-red-500"
                      }`}
                    />
                    <div>
                      <span
                        className={`font-semibold ${
                          tx.amountHalalas >= 0
                            ? "text-[#00C896]"
                            : "text-red-500"
                        }`}
                      >
                        {tx.amountHalalas >= 0 ? "+" : ""}
                        {formatSAR(tx.amountHalalas)}
                      </span>
                      <span className="text-slate-600 ml-2">
                        {tx.description}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                        tx.type === "topup"
                          ? "bg-blue-100 text-blue-700"
                          : tx.type === "reward"
                          ? "bg-emerald-100 text-emerald-700"
                          : tx.type === "gift"
                          ? "bg-amber-100 text-amber-700"
                          : tx.type === "purchase"
                          ? "bg-red-100 text-red-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {tx.type}
                    </span>
                    <span className="text-slate-400 text-xs">
                      {tx.createdAt}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 bg-amber-50 rounded-lg px-4 py-2 text-sm text-slate-500 border border-amber-100">
              <Wallet className="w-4 h-4 inline-block mr-1 text-[#FFD700]" />
              Exchange rate:{" "}
              <span className="font-semibold text-slate-700">
                1 SAR = 100 halalas
              </span>
            </div>
          </div>
        </section>

        {/* Pending Approvals Card */}
        <section className="bg-white rounded-2xl shadow-sm border-l-4 border-orange-400 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-orange-500" />
            <h2 className="text-lg font-bold text-slate-800">
              2 Pending Approvals ⏳
            </h2>
          </div>
          <div className="space-y-4">
            {/* Approval 1 */}
            <div className="bg-orange-50 rounded-xl p-4 border border-orange-200">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                  <p className="font-semibold text-slate-800">
                    Gift from Uncle Khalid
                  </p>
                  <p className="text-sm text-slate-500">
                    Amount: <span className="font-bold text-[#00C896]">10.00 SAR</span>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="flex items-center gap-1.5 bg-[#00C896] hover:bg-emerald-600 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors">
                    <Check className="w-4 h-4" />
                    Approve
                  </button>
                  <button className="flex items-center gap-1.5 bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors">
                    <X className="w-4 h-4" />
                    Decline
                  </button>
                </div>
              </div>
            </div>
            {/* Approval 2 */}
            <div className="bg-orange-50 rounded-xl p-4 border border-orange-200">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                  <p className="font-semibold text-slate-800">
                    Game Time purchase
                  </p>
                  <p className="text-sm text-slate-500">
                    Amount: <span className="font-bold text-red-500">2.50 SAR</span>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="flex items-center gap-1.5 bg-[#00C896] hover:bg-emerald-600 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors">
                    <Check className="w-4 h-4" />
                    Approve
                  </button>
                  <button className="flex items-center gap-1.5 bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors">
                    <X className="w-4 h-4" />
                    Decline
                  </button>
                </div>
              </div>
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-4 flex items-center gap-1">
            <Shield className="w-3 h-3" />
            Funds are held safely. Approve to credit {currentKid.displayName}&apos;s wallet.
          </p>
        </section>

        {/* Weekly Activity Chart */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-bold text-slate-800">Weekly Activity</h2>
          </div>
          <div className="flex items-end justify-between gap-3 h-48 mb-3">
            {weeklyData.map((minutes, index) => (
              <div
                key={index}
                className="flex-1 flex flex-col items-center gap-2"
              >
                <span className="text-xs text-slate-500 font-medium">
                  {minutes}m
                </span>
                <div
                  className="w-full rounded-t-lg transition-all"
                  style={{
                    height: `${(minutes / maxMinutes) * 100}%`,
                    backgroundColor: getBarColor(minutes),
                  }}
                />
                <span className="text-xs text-slate-500 font-medium">
                  {days[index]}
                </span>
              </div>
            ))}
          </div>
          <div className="text-center text-sm text-slate-500 bg-blue-50 rounded-lg py-2 border border-blue-100">
            <Clock className="w-4 h-4 inline-block mr-1 text-blue-500" />
            Average:{" "}
            <span className="font-semibold text-blue-700">40 min/day</span>{" "}
            this week
          </div>
        </section>

        {/* Memorization Goals */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-[#7C5CBF]" />
              <h2 className="text-lg font-bold text-slate-800">
                Memorization Goals
              </h2>
            </div>
            <button className="flex items-center gap-2 bg-[#7C5CBF] hover:bg-purple-700 text-white font-semibold px-4 py-2 rounded-xl text-sm transition-colors shadow-sm">
              <Plus className="w-4 h-4" />
              Set New Goal
            </button>
          </div>
          <div className="space-y-5">
            {/* Goal 1 - Complete */}
            <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-200">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-slate-800">
                  Surah Al-Mulk
                </h3>
                <span className="text-xs bg-emerald-200 text-emerald-800 font-bold px-2.5 py-1 rounded-full">
                  ✅ Complete
                </span>
              </div>
              <div className="w-full bg-emerald-200 rounded-full h-3 mb-2">
                <div
                  className="bg-[#00C896] h-3 rounded-full transition-all"
                  style={{ width: "100%" }}
                />
              </div>
              <p className="text-sm text-emerald-700 font-medium">
                30/30 verses (100%)
              </p>
            </div>
            {/* Goal 2 - In progress */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-slate-800">
                  Surah Ya-Sin
                </h3>
                <span className="text-xs bg-[#7C5CBF]/10 text-[#7C5CBF] font-bold px-2.5 py-1 rounded-full">
                  In Progress
                </span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-3 mb-2">
                <div
                  className="bg-[#7C5CBF] h-3 rounded-full transition-all"
                  style={{ width: "36%" }}
                />
              </div>
              <p className="text-sm text-slate-600 font-medium">
                30/83 verses (36%)
              </p>
            </div>
          </div>
        </section>

        {/* Tajweed Progress */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-5">
            <Target className="w-5 h-5 text-[#00C896]" />
            <h2 className="text-lg font-bold text-slate-800">
              Tajweed Progress
            </h2>
          </div>
          <div className="space-y-4">
            {tajweedRules.map((rule) => {
              const score =
                currentKid.tajweedScores[rule.key] ?? 0;
              return (
                <div key={rule.key}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-slate-700">
                        {rule.name}
                      </span>
                      <span className="text-xs text-slate-400">
                        {rule.nameArabic}
                      </span>
                    </div>
                    <span
                      className="text-sm font-bold"
                      style={{ color: getTajweedColor(score) }}
                    >
                      {score}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-3">
                    <div
                      className="h-3 rounded-full transition-all"
                      style={{
                        width: `${score}%`,
                        backgroundColor: getTajweedColor(score),
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Controls */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-5">
            <Settings className="w-5 h-5 text-slate-600" />
            <h2 className="text-lg font-bold text-slate-800">Controls</h2>
          </div>
          <div className="space-y-4">
            {/* Toggle: Daily screen limit */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-slate-500" />
                <span className="text-sm text-slate-700 font-medium">
                  Daily screen limit: 45 min
                </span>
              </div>
              <button
                onClick={() => setScreenLimit(!screenLimit)}
                className={`w-11 h-6 rounded-full transition-colors relative ${
                  screenLimit ? "bg-[#00C896]" : "bg-slate-300"
                }`}
              >
                <span
                  className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                    screenLimit ? "left-[1.4rem]" : "left-0.5"
                  }`}
                />
              </button>
            </div>
            {/* Toggle: Allow community features */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Eye className="w-4 h-4 text-slate-500" />
                <span className="text-sm text-slate-700 font-medium">
                  Allow community features
                </span>
              </div>
              <button
                onClick={() => setAllowCommunity(!allowCommunity)}
                className={`w-11 h-6 rounded-full transition-colors relative ${
                  allowCommunity ? "bg-[#00C896]" : "bg-slate-300"
                }`}
              >
                <span
                  className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                    allowCommunity ? "left-[1.4rem]" : "left-0.5"
                  }`}
                />
              </button>
            </div>
            {/* Toggle: Allow video uploads */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Video className="w-4 h-4 text-slate-500" />
                <span className="text-sm text-slate-700 font-medium">
                  Allow video uploads
                </span>
              </div>
              <button
                onClick={() => setAllowVideoUploads(!allowVideoUploads)}
                className={`w-11 h-6 rounded-full transition-colors relative ${
                  allowVideoUploads ? "bg-[#00C896]" : "bg-slate-300"
                }`}
              >
                <span
                  className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                    allowVideoUploads ? "left-[1.4rem]" : "left-0.5"
                  }`}
                />
              </button>
            </div>
            {/* Toggle: Moyasar auto-top-up */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Wallet className="w-4 h-4 text-slate-500" />
                <span className="text-sm text-slate-700 font-medium">
                  Moyasar auto-top-up
                </span>
              </div>
              <button
                onClick={() => setAutoTopUp(!autoTopUp)}
                className={`w-11 h-6 rounded-full transition-colors relative ${
                  autoTopUp ? "bg-[#00C896]" : "bg-slate-300"
                }`}
              >
                <span
                  className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                    autoTopUp ? "left-[1.4rem]" : "left-0.5"
                  }`}
                />
              </button>
            </div>
          </div>
        </section>

        {/* Bottom spacing */}
        <div className="h-8" />
      </main>
    </div>
  );
}
