"use client";

import { useState, useMemo } from "react";
import {
  BookOpen,
  Search,
  Star,
  CheckCircle,
  Filter,
  ChevronRight,
  BookMarked,
} from "lucide-react";
import { surahs } from "@/data/quran";

type FilterTab = "All" | "Juz 30" | "In Progress" | "Completed" | "Not Started";

const filterTabs: FilterTab[] = [
  "All",
  "Juz 30",
  "In Progress",
  "Completed",
  "Not Started",
];

export default function MemorizePage() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const totalMemorized = surahs.reduce((sum, s) => sum + s.memorized, 0);
  const totalAyahs = surahs.reduce((sum, s) => sum + s.verses, 0);
  const completedCount = surahs.filter((s) => s.memorized === s.verses).length;

  const filteredSurahs = useMemo(() => {
    let result = surahs;

    switch (activeFilter) {
      case "Juz 30":
        result = result.filter((s) => s.juz === 30);
        break;
      case "In Progress":
        result = result.filter((s) => s.memorized > 0 && s.memorized < s.verses);
        break;
      case "Completed":
        result = result.filter((s) => s.memorized === s.verses);
        break;
      case "Not Started":
        result = result.filter((s) => s.memorized === 0);
        break;
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (s) =>
          s.name.toLowerCase().includes(query) ||
          s.nameArabic.includes(query)
      );
    }

    return result;
  }, [activeFilter, searchQuery]);

  const getCircleColor = (memorized: number, verses: number) => {
    if (memorized === verses) return "#00C896";
    if (memorized > 0) return "#FFD700";
    return "#D1D5DB";
  };

  const getDifficultyBadge = (difficulty: "easy" | "medium" | "hard") => {
    switch (difficulty) {
      case "easy":
        return "bg-green-100 text-green-700 border border-green-200";
      case "medium":
        return "bg-amber-100 text-amber-700 border border-amber-200";
      case "hard":
        return "bg-red-100 text-red-700 border border-red-200";
    }
  };

  const getProgressBarColor = (memorized: number, verses: number) => {
    if (memorized === verses) return "#00C896";
    if (memorized > 0) return "#FFD700";
    return "#D1D5DB";
  };

  const getRevelationBadge = (type: "meccan" | "medinan") => {
    if (type === "meccan")
      return "bg-purple-100 text-[#7C5CBF] border border-purple-200";
    return "bg-sky-100 text-[#4DB8FF] border border-sky-200";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-sky-50 to-purple-50">
      {/* Header */}
      <div
        className="px-4 pt-8 pb-6 rounded-b-3xl shadow-lg"
        style={{ background: "linear-gradient(135deg, #00C896, #00a07a)" }}
      >
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 backdrop-blur-sm p-2.5 rounded-xl">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1
                className="text-2xl font-bold text-white"
                style={{ fontFamily: "'Fredoka One', cursive" }}
              >
                Memorize 📖
              </h1>
              <p className="text-green-100 text-sm font-medium">
                {completedCount} of {surahs.length} surahs completed
              </p>
            </div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full">
            <span className="text-white text-xs font-semibold flex items-center gap-1">
              <BookMarked className="w-3.5 h-3.5" />
              {Math.round((totalMemorized / totalAyahs) * 100)}%
            </span>
          </div>
        </div>

        {/* Search */}
        <div className="relative mt-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-green-200" />
          <input
            type="text"
            placeholder="Search surahs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white/20 backdrop-blur-sm text-white placeholder-green-200 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/40 text-sm"
          />
        </div>
      </div>

      <div className="px-4 -mt-3">
        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide mb-4">
          {filterTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all shadow-sm ${
                activeFilter === tab
                  ? "text-white shadow-md"
                  : "bg-white text-gray-600 hover:bg-green-50 border border-gray-100"
              }`}
              style={
                activeFilter === tab
                  ? { background: "linear-gradient(135deg, #00C896, #00a07a)" }
                  : undefined
              }
            >
              <div className="flex items-center gap-1.5">
                {tab === "All" && <Filter className="w-3.5 h-3.5" />}
                {tab}
              </div>
            </button>
          ))}
        </div>

        {/* Overall Progress */}
        <div className="bg-white rounded-2xl p-4 shadow-md shadow-green-100/50 border border-green-50 mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-gray-700">
              Overall Progress
            </span>
            <span className="text-sm font-bold" style={{ color: "#00C896" }}>
              {totalMemorized} / {totalAyahs} ayahs
            </span>
          </div>
          <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500 relative"
              style={{
                width: `${(totalMemorized / totalAyahs) * 100}%`,
                background: "linear-gradient(90deg, #00C896, #00a07a)",
              }}
            >
              <div className="absolute inset-0 bg-white/20 rounded-full animate-pulse" />
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-1.5 text-center font-medium">
            {Math.round((totalMemorized / totalAyahs) * 100)}% complete — Keep
            going!
          </p>
        </div>

        {/* Surah Cards */}
        <div className="flex flex-col gap-3 pb-8">
          {filteredSurahs.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg font-medium">
                No surahs found
              </p>
              <p className="text-gray-300 text-sm mt-1">
                Try a different filter or search
              </p>
            </div>
          )}

          {filteredSurahs.map((surah) => {
            const isComplete = surah.memorized === surah.verses;
            const isInProgress = surah.memorized > 0 && !isComplete;
            const progressPercent =
              surah.verses > 0
                ? (surah.memorized / surah.verses) * 100
                : 0;

            return (
              <div
                key={surah.id}
                className="bg-white rounded-2xl p-4 shadow-md shadow-green-100/40 border border-green-50 hover:shadow-lg hover:scale-[1.01] transition-all duration-200 cursor-pointer relative overflow-hidden"
              >
                {/* Completed badge */}
                {isComplete && (
                  <div className="absolute top-3 right-3">
                    <CheckCircle
                      className="w-5 h-5"
                      style={{ color: "#00C896" }}
                      fill="#dcfce7"
                    />
                  </div>
                )}

                <div className="flex items-start gap-3">
                  {/* Surah Number Circle */}
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 shadow-sm text-white"
                    style={{ backgroundColor: getCircleColor(surah.memorized, surah.verses) }}
                  >
                    {surah.id}
                  </div>

                  {/* Surah Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-bold text-gray-800 text-sm leading-tight truncate">
                          {surah.name}
                        </h3>
                        <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                          <span className="text-xs text-gray-400">
                            {surah.verses} verses
                          </span>
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${getDifficultyBadge(
                              surah.difficulty
                            )}`}
                          >
                            {surah.difficulty}
                          </span>
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-full font-semibold capitalize ${getRevelationBadge(
                              surah.revelationType
                            )}`}
                          >
                            {surah.revelationType}
                          </span>
                        </div>
                      </div>
                      <span
                        className="text-lg font-bold flex-shrink-0 arabic-text"
                        style={{ color: "#7C5CBF" }}
                        dir="rtl"
                      >
                        {surah.nameArabic}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-2">
                      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${progressPercent}%`,
                            backgroundColor: getProgressBarColor(
                              surah.memorized,
                              surah.verses
                            ),
                          }}
                        />
                      </div>
                      <div className="flex items-center justify-between mt-1.5">
                        <span className="text-[10px] text-gray-400 font-medium">
                          {surah.memorized}/{surah.verses} memorized
                        </span>

                        {/* Star Rating */}
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3].map((starNum) => (
                            <Star
                              key={starNum}
                              className="w-3.5 h-3.5"
                              style={
                                starNum <= surah.stars
                                  ? { color: "#FFD700", fill: "#FFD700" }
                                  : { color: "#D1D5DB", fill: "#D1D5DB" }
                              }
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Chevron */}
                  <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0 mt-3" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
