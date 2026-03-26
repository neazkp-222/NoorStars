"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Lock,
  DollarSign,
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
} from "lucide-react";
import { useState } from "react";

export default function ParentDashboard() {
  const [allowCommunity, setAllowCommunity] = useState(true);
  const [allowVideoUploads, setAllowVideoUploads] = useState(false);
  const [notificationSounds, setNotificationSounds] = useState(true);

  const weeklyData = [30, 45, 20, 60, 35, 50, 40];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const maxMinutes = Math.max(...weeklyData);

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
                  Parent Dashboard
                </h1>
                <Lock className="w-5 h-5 text-amber-600" />
              </div>
              <p className="text-sm text-slate-500">
                Monitor and manage Ahmad&apos;s progress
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
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center text-white text-2xl font-bold shadow-md">
                A
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  Ahmad Ibrahim
                </h2>
                <p className="text-sm text-slate-500">Age 9</p>
              </div>
            </div>
            <span className="text-sm bg-emerald-50 text-emerald-700 font-medium px-3 py-1 rounded-full border border-emerald-200">
              Overall: Excellent Progress 🌟
            </span>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-4">
            <div className="bg-slate-50 rounded-xl p-4 text-center border border-slate-100">
              <TrendingUp className="w-5 h-5 text-teal-600 mx-auto mb-1" />
              <p className="text-2xl font-bold text-slate-800">12</p>
              <p className="text-xs text-slate-500 font-medium">Level</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 text-center border border-slate-100">
              <Calendar className="w-5 h-5 text-orange-500 mx-auto mb-1" />
              <p className="text-2xl font-bold text-slate-800">15</p>
              <p className="text-xs text-slate-500 font-medium">Day Streak</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 text-center border border-slate-100">
              <Target className="w-5 h-5 text-purple-600 mx-auto mb-1" />
              <p className="text-2xl font-bold text-slate-800">20</p>
              <p className="text-xs text-slate-500 font-medium">
                Surahs Memorized
              </p>
            </div>
          </div>
        </section>

        {/* Fund Management Card */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <DollarSign className="w-5 h-5 text-emerald-600" />
            <h2 className="text-lg font-bold text-slate-800">
              Fund Management
            </h2>
          </div>
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-sm text-slate-500">Wallet Balance</p>
              <p className="text-3xl font-bold text-emerald-600">$45.00</p>
            </div>
            <button className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors shadow-sm">
              <Plus className="w-4 h-4" />
              Add Funds
            </button>
          </div>
          <div className="border-t border-slate-100 pt-4">
            <h3 className="text-sm font-semibold text-slate-600 mb-3">
              Recent Transactions
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="text-slate-700">Added $20.00</span>
                </div>
                <span className="text-slate-400">Mar 15</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-orange-400" />
                  <span className="text-slate-700">
                    Ice Cream Trip reward redeemed - $5.00
                  </span>
                </div>
                <span className="text-slate-400">Mar 12</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="text-slate-700">Added $30.00</span>
                </div>
                <span className="text-slate-400">Mar 1</span>
              </div>
            </div>
            <div className="mt-4 bg-slate-50 rounded-lg px-4 py-2 text-sm text-slate-500 border border-slate-100">
              Coin exchange rate:{" "}
              <span className="font-semibold text-slate-700">
                $1 = 10 coins
              </span>
            </div>
          </div>
        </section>

        {/* Weekly Activity Chart */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-bold text-slate-800">
              Weekly Activity
            </h2>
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
                    backgroundColor:
                      minutes >= 45
                        ? "#10b981"
                        : minutes >= 30
                        ? "#3b82f6"
                        : "#f59e0b",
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
            <span className="font-semibold text-blue-700">
              40 min/day
            </span>{" "}
            this week
          </div>
        </section>

        {/* Memorization Goals */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-purple-600" />
              <h2 className="text-lg font-bold text-slate-800">
                Memorization Goals
              </h2>
            </div>
            <button className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold px-4 py-2 rounded-xl text-sm transition-colors shadow-sm">
              <Plus className="w-4 h-4" />
              Set New Goal
            </button>
          </div>
          <div className="space-y-5">
            {/* Goal 1 - Complete */}
            <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-200">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-slate-800">
                  Memorize Surah Al-Mulk by April 15
                </h3>
                <span className="text-xs bg-emerald-200 text-emerald-800 font-bold px-2.5 py-1 rounded-full">
                  Complete!
                </span>
              </div>
              <div className="w-full bg-emerald-200 rounded-full h-3 mb-2">
                <div
                  className="bg-emerald-500 h-3 rounded-full transition-all"
                  style={{ width: "100%" }}
                />
              </div>
              <p className="text-sm text-emerald-700 font-medium">
                30/30 verses (100%) ✅
              </p>
            </div>
            {/* Goal 2 - In progress */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-slate-800">
                  Memorize Surah Ya-Sin by May 30
                </h3>
                <span className="text-xs bg-blue-100 text-blue-700 font-bold px-2.5 py-1 rounded-full">
                  In Progress
                </span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-3 mb-2">
                <div
                  className="bg-blue-500 h-3 rounded-full transition-all"
                  style={{ width: "36%" }}
                />
              </div>
              <p className="text-sm text-slate-600 font-medium">
                30/83 verses (36%)
              </p>
            </div>
          </div>
        </section>

        {/* Screen Time & Controls */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-5">
            <Settings className="w-5 h-5 text-slate-600" />
            <h2 className="text-lg font-bold text-slate-800">
              Screen Time & Controls
            </h2>
          </div>
          <div className="mb-5">
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className="text-sm text-slate-500">Daily Limit</p>
                <p className="text-lg font-bold text-slate-800">45 minutes</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-500">Today&apos;s Usage</p>
                <p className="text-lg font-bold text-blue-600">28 minutes</p>
              </div>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-4">
              <div
                className="bg-gradient-to-r from-blue-400 to-blue-600 h-4 rounded-full transition-all relative"
                style={{ width: `${(28 / 45) * 100}%` }}
              >
                <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-bold text-white">
                  62%
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              17 minutes remaining today
            </p>
          </div>
          <div className="border-t border-slate-100 pt-4 space-y-4">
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
                  allowCommunity ? "bg-emerald-500" : "bg-slate-300"
                }`}
              >
                <span
                  className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                    allowCommunity ? "translate-x-5.5 left-[1.4rem]" : "left-0.5"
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
                  allowVideoUploads ? "bg-emerald-500" : "bg-slate-300"
                }`}
              >
                <span
                  className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                    allowVideoUploads ? "left-[1.4rem]" : "left-0.5"
                  }`}
                />
              </button>
            </div>
            {/* Toggle: Notification sounds */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-4 h-4 text-slate-500" />
                <span className="text-sm text-slate-700 font-medium">
                  Notification sounds
                </span>
              </div>
              <button
                onClick={() => setNotificationSounds(!notificationSounds)}
                className={`w-11 h-6 rounded-full transition-colors relative ${
                  notificationSounds ? "bg-emerald-500" : "bg-slate-300"
                }`}
              >
                <span
                  className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                    notificationSounds ? "left-[1.4rem]" : "left-0.5"
                  }`}
                />
              </button>
            </div>
          </div>
        </section>

        {/* Recent Recitation Videos */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-5">
            <Video className="w-5 h-5 text-rose-600" />
            <h2 className="text-lg font-bold text-slate-800">
              Recent Recitation Videos
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Video Card 1 */}
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <div className="bg-gradient-to-br from-teal-100 to-emerald-100 h-36 flex items-center justify-center relative">
                <Video className="w-12 h-12 text-teal-400" />
                <span className="absolute bottom-2 right-2 bg-black/70 text-white text-xs font-medium px-2 py-0.5 rounded">
                  3:24
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-slate-800">
                  Surah Al-Mulk
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  <Calendar className="w-3 h-3 inline-block mr-1" />
                  March 20, 2026
                </p>
                <div className="flex gap-2 mt-3">
                  <button className="flex-1 flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 rounded-lg transition-colors">
                    <Eye className="w-4 h-4" />
                    Watch
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold py-2 rounded-lg transition-colors border border-slate-200">
                    <TrendingUp className="w-4 h-4" />
                    Share
                  </button>
                </div>
              </div>
            </div>
            {/* Video Card 2 */}
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 h-36 flex items-center justify-center relative">
                <Video className="w-12 h-12 text-purple-400" />
                <span className="absolute bottom-2 right-2 bg-black/70 text-white text-xs font-medium px-2 py-0.5 rounded">
                  2:15
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-slate-800">
                  Surah Ya-Sin (Verses 1-30)
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  <Calendar className="w-3 h-3 inline-block mr-1" />
                  March 18, 2026
                </p>
                <div className="flex gap-2 mt-3">
                  <button className="flex-1 flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 rounded-lg transition-colors">
                    <Eye className="w-4 h-4" />
                    Watch
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold py-2 rounded-lg transition-colors border border-slate-200">
                    <TrendingUp className="w-4 h-4" />
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom spacing */}
        <div className="h-8" />
      </main>
    </div>
  );
}
