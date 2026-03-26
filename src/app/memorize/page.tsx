"use client";

import { useState, useMemo } from "react";
import { BookOpen, Search, Star, CheckCircle, Filter, ChevronRight } from "lucide-react";
import { surahs } from "@/data/quran";

type FilterTab = "All" | "Juz 30" | "In Progress" | "Completed" | "Not Started";

const filterTabs: FilterTab[] = ["All", "Juz 30", "In Progress", "Completed", "Not Started"];

export default function MemorizePage() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const totalMemorized = surahs.reduce((sum, s) => sum + s.memorized, 0);
  const totalAyahs = surahs.reduce((sum, s) => sum + s.verses, 0);
  const completedCount = surahs.filter((s) => s.memorized === s.verses).length;

  const filteredSurahs = useMemo(() => {
    let result = surahs;

    // Apply tab filter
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

    // Apply search filter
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

  const getStatusColor = (memorized: number, verses: number) => {
    if (memorized === verses) return "bg-gradient-to-br from-emerald-400 to-green-500 text-white";
    if (memorized > 0) return "bg-gradient-to-br from-amber-300 to-orange-400 text-white";
    return "bg-gradient-to-br from-gray-300 to-gray-400 text-white";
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
    if (memorized === verses) return "bg-gradient-to-r from-emerald-400 to-green-500";
    if (memorized > 0) return "bg-gradient-to-r from-amber-400 to-orange-500";
    return "bg-gray-300";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-blue-50 to-pink-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500 px-4 pt-8 pb-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 backdrop-blur-sm p-2.5 rounded-xl">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">
                Memorize 📖
              </h1>
              <p className="text-purple-100 text-sm font-medium">
                {completedCount} of {surahs.length} surahs
              </p>
            </div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full">
            <span className="text-white text-xs font-semibold">
              ⭐ {surahs.reduce((sum, s) => sum + s.stars, 0)} Stars
            </span>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative mt-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-300" />
          <input
            type="text"
            placeholder="Search surahs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white/20 backdrop-blur-sm text-white placeholder-purple-200 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/40 text-sm"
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
                  ? "bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-md shadow-purple-200"
                  : "bg-white text-gray-600 hover:bg-purple-50 border border-gray-100"
              }`}
            >
              <div className="flex items-center gap-1.5">
                {tab === "All" && <Filter className="w-3.5 h-3.5" />}
                {tab}
              </div>
            </button>
          ))}
        </div>

        {/* Overall Progress Bar */}
        <div className="bg-white rounded-2xl p-4 shadow-md shadow-purple-100/50 border border-purple-50 mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-gray-700">Overall Progress</span>
            <span className="text-sm font-bold text-purple-600">
              {totalMemorized} / {totalAyahs} ayahs
            </span>
          </div>
          <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-400 via-purple-500 to-fuchsia-500 rounded-full transition-all duration-500 relative"
              style={{ width: `${(totalMemorized / totalAyahs) * 100}%` }}
            >
              <div className="absolute inset-0 bg-white/20 rounded-full animate-pulse" />
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-1.5 text-center font-medium">
            {Math.round((totalMemorized / totalAyahs) * 100)}% complete — Keep going! 🚀
          </p>
        </div>

        {/* Surah Cards */}
        <div className="flex flex-col gap-3 pb-8">
          {filteredSurahs.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg font-medium">No surahs found</p>
              <p className="text-gray-300 text-sm mt-1">Try a different filter or search</p>
            </div>
          )}

          {filteredSurahs.map((surah) => {
            const isComplete = surah.memorized === surah.verses;
            const isInProgress = surah.memorized > 0 && !isComplete;
            const progressPercent = surah.verses > 0 ? (surah.memorized / surah.verses) * 100 : 0;

            return (
              <div
                key={surah.id}
                className="bg-white rounded-2xl p-4 shadow-md shadow-purple-100/40 border border-purple-50 hover:shadow-lg hover:scale-[1.01] transition-all duration-200 cursor-pointer relative overflow-hidden"
              >
                {/* Completed badge */}
                {isComplete && (
                  <div className="absolute top-3 right-3">
                    <CheckCircle className="w-5 h-5 text-emerald-500 fill-emerald-100" />
                  </div>
                )}

                <div className="flex items-start gap-3">
                  {/* Surah Number Circle */}
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 shadow-sm ${getStatusColor(
                      surah.memorized,
                      surah.verses
                    )}`}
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
                        <div className="flex items-center gap-2 mt-0.5">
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
                        </div>
                      </div>
                      <span className="text-lg font-bold text-purple-400 font-arabic flex-shrink-0" dir="rtl">
                        {surah.nameArabic}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-2">
                      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${getProgressBarColor(
                            surah.memorized,
                            surah.verses
                          )}`}
                          style={{ width: `${progressPercent}%` }}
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
                              className={`w-3.5 h-3.5 ${
                                starNum <= surah.stars
                                  ? "text-yellow-400 fill-yellow-400"
                                  : "text-gray-200 fill-gray-200"
                              }`}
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
