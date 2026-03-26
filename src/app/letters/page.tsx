"use client";

import { useState } from "react";
import { arabicLetters } from "@/data/quran";
import type { ArabicLetter } from "@/data/quran";
import {
  PenTool,
  Check,
  CheckCircle,
  Lock,
  Star,
  ChevronRight,
  Volume2,
  Eye,
} from "lucide-react";

const groups = [
  { id: 1, label: "Group 1", range: "\u0627-\u062E", count: 7 },
  { id: 2, label: "Group 2", range: "\u062F-\u0634", count: 6 },
  { id: 3, label: "Group 3", range: "\u0635-\u063A", count: 6 },
  { id: 4, label: "Group 4", range: "\u0641-\u064A", count: 9 },
];

const tajweedPreview = [
  { name: "Ghunna", score: 85, color: "#00C896" },
  { name: "Iqlab", score: 90, color: "#FFD700" },
  { name: "Madd", score: 65, color: "#7C5CBF" },
  { name: "Qalqalah", score: 55, color: "#FF6EB4" },
];

export default function LettersPage() {
  const [activeGroup, setActiveGroup] = useState(1);
  const [selectedLetter, setSelectedLetter] = useState<ArabicLetter | null>(
    null
  );

  const masteredCount = arabicLetters.filter((l) => l.mastered).length;
  const totalCount = arabicLetters.length;
  const progressPercent = Math.round((masteredCount / totalCount) * 100);

  const groupLetters = arabicLetters.filter((l) => l.group === activeGroup);

  const groupHasMastered = (groupId: number) =>
    arabicLetters.some((l) => l.group === groupId && l.mastered);

  const isGroupUnlocked = (groupId: number) => {
    if (groupId === 1) return true;
    return groupHasMastered(groupId);
  };

  const handleLetterClick = (letter: ArabicLetter) => {
    setSelectedLetter(selectedLetter?.id === letter.id ? null : letter);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-purple-50">
      {/* Header */}
      <div
        className="relative overflow-hidden px-6 pb-8 pt-10"
        style={{
          background: "linear-gradient(135deg, #7C5CBF 0%, #6a4da6 100%)",
        }}
      >
        <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/10" />
        <div className="absolute -bottom-6 -left-6 h-32 w-32 rounded-full bg-white/5" />
        <div className="relative mx-auto max-w-2xl">
          <div className="mb-1 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
              <PenTool className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">
                Alif Baa Taa{" "}
                <span role="img" aria-label="writing">
                  ✍️
                </span>
              </h1>
              <p className="text-sm text-purple-200">Learn Arabic Letters</p>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-300" />
            <span className="text-sm font-semibold text-white">
              {masteredCount}/{totalCount} letters mastered
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-4 pb-12">
        {/* Progress Bar */}
        <div className="-mt-4 mb-6 rounded-2xl bg-white p-5 shadow-lg">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-700">
              Overall Progress
            </span>
            <span
              className="text-sm font-bold"
              style={{ color: "#7C5CBF" }}
            >
              {progressPercent}%
            </span>
          </div>
          <div className="h-4 w-full overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full transition-all duration-700 ease-out"
              style={{
                width: `${progressPercent}%`,
                background:
                  "linear-gradient(90deg, #7C5CBF 0%, #00C896 100%)",
              }}
            />
          </div>
          <div className="mt-2 flex items-center gap-1.5">
            <CheckCircle className="h-4 w-4" style={{ color: "#00C896" }} />
            <span className="text-xs text-gray-500">
              {masteredCount} of {totalCount} letters completed
            </span>
          </div>
        </div>

        {/* Group Tabs */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
          {groups.map((group) => {
            const unlocked = isGroupUnlocked(group.id);
            const isActive = activeGroup === group.id;
            return (
              <button
                key={group.id}
                onClick={() => setActiveGroup(group.id)}
                className={`relative flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "scale-[1.02] shadow-md"
                    : "hover:scale-[1.01] hover:shadow-sm"
                }`}
                style={{
                  background: isActive
                    ? "linear-gradient(135deg, #7C5CBF, #6a4da6)"
                    : "#fff",
                  color: isActive ? "#fff" : "#555",
                  border: isActive ? "none" : "2px solid #e5e7eb",
                }}
              >
                {!unlocked && (
                  <Lock className="h-3.5 w-3.5 opacity-60" />
                )}
                <span>
                  {group.label} ({group.range})
                </span>
                {unlocked && isActive && (
                  <span className="ml-1 rounded-full bg-white/20 px-1.5 py-0.5 text-[10px]">
                    {group.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Letter Grid */}
        <div className="mb-6 grid grid-cols-4 gap-3">
          {groupLetters.map((letter) => {
            const unlocked = isGroupUnlocked(letter.group);
            const isSelected = selectedLetter?.id === letter.id;
            return (
              <button
                key={letter.id}
                onClick={() => handleLetterClick(letter)}
                className={`group relative flex flex-col items-center rounded-2xl p-4 transition-all duration-200 ${
                  isSelected
                    ? "ring-2 ring-offset-2 scale-[1.05]"
                    : "hover:scale-[1.03] hover:shadow-lg"
                } ${
                  letter.mastered
                    ? "shadow-md"
                    : unlocked
                    ? "bg-white shadow-md"
                    : "bg-gray-100 opacity-40"
                }`}
                style={{
                  background: letter.mastered
                    ? "linear-gradient(135deg, #f0fdf8, #fff)"
                    : unlocked
                    ? "#fff"
                    : undefined,
                  borderWidth: "2px",
                  borderStyle: "solid",
                  borderColor: letter.mastered
                    ? "#00C896"
                    : isSelected
                    ? "#7C5CBF"
                    : "#e5e7eb",
                  outline: isSelected ? "3px solid rgba(124, 92, 191, 0.3)" : undefined,
                  outlineOffset: "2px",
                }}
              >
                {/* Mastered badge */}
                {letter.mastered && (
                  <div
                    className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full shadow-sm"
                    style={{ background: "#00C896" }}
                  >
                    <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />
                  </div>
                )}

                {/* Lock overlay */}
                {!unlocked && (
                  <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-gray-200/30">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                )}

                <span
                  className="text-4xl leading-none"
                  style={{ fontFamily: "'Noto Naskh Arabic', serif" }}
                >
                  {letter.arabic}
                </span>
                <span className="mt-1.5 text-xs font-semibold text-gray-700">
                  {letter.transliteration}
                </span>
                <span className="text-[10px] text-gray-400">
                  &apos;{letter.sound}&apos;
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Letter Detail */}
        {selectedLetter && (
          <div
            className="mb-6 overflow-hidden rounded-2xl bg-white shadow-xl"
            style={{ border: "2px solid #7C5CBF" }}
          >
            <div
              className="px-6 py-5"
              style={{
                background:
                  "linear-gradient(135deg, #7C5CBF15 0%, #00C89610 100%)",
              }}
            >
              <div className="flex items-start gap-5">
                {/* Big letter */}
                <div
                  className="flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl shadow-inner"
                  style={{
                    background: selectedLetter.mastered
                      ? "linear-gradient(135deg, #00C896, #00b386)"
                      : "linear-gradient(135deg, #7C5CBF, #6a4da6)",
                  }}
                >
                  <span
                    className="text-7xl leading-none text-white"
                    style={{ fontFamily: "'Noto Naskh Arabic', serif" }}
                  >
                    {selectedLetter.arabic}
                  </span>
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-bold text-gray-800">
                      {selectedLetter.transliteration}
                    </h3>
                    {selectedLetter.mastered && (
                      <span
                        className="flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold text-white"
                        style={{ background: "#00C896" }}
                      >
                        <CheckCircle className="h-3 w-3" /> Mastered
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-sm text-gray-500">
                    Sound: &apos;{selectedLetter.sound}&apos;
                  </p>
                  <div className="mt-1 flex items-center gap-1.5">
                    <Volume2
                      className="h-4 w-4"
                      style={{ color: "#4DB8FF" }}
                    />
                    <span
                      className="cursor-pointer text-xs font-medium"
                      style={{ color: "#4DB8FF" }}
                    >
                      Listen to pronunciation
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Forms section */}
            <div className="border-t border-gray-100 px-6 py-4">
              <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-gray-700">
                <Eye className="h-4 w-4" style={{ color: "#7C5CBF" }} />
                Letter Forms
              </h4>
              <div className="grid grid-cols-4 gap-2">
                {["Isolated", "Initial", "Medial", "Final"].map((form) => (
                  <div
                    key={form}
                    className="flex flex-col items-center rounded-xl bg-gray-50 p-3"
                  >
                    <span
                      className="text-2xl"
                      style={{ fontFamily: "'Noto Naskh Arabic', serif" }}
                    >
                      {selectedLetter.arabic}
                    </span>
                    <span className="mt-1 text-[10px] font-medium text-gray-400">
                      {form}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Vowel forms */}
            <div className="border-t border-gray-100 px-6 py-4">
              <h4 className="mb-3 text-sm font-bold text-gray-700">
                Vowel Forms
              </h4>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { name: "Fatha", mark: "\u064E", color: "#FF6EB4" },
                  { name: "Kasra", mark: "\u0650", color: "#4DB8FF" },
                  { name: "Damma", mark: "\u064F", color: "#FFD700" },
                ].map((vowel) => (
                  <div
                    key={vowel.name}
                    className="flex flex-col items-center rounded-xl p-3"
                    style={{
                      background: `${vowel.color}10`,
                      border: `1.5px solid ${vowel.color}40`,
                    }}
                  >
                    <span
                      className="text-3xl"
                      style={{ fontFamily: "'Noto Naskh Arabic', serif" }}
                    >
                      {selectedLetter.arabic}{vowel.mark}
                    </span>
                    <span
                      className="mt-1 text-[10px] font-bold"
                      style={{ color: vowel.color }}
                    >
                      {vowel.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-3 border-t border-gray-100 px-6 py-4">
              <button
                className="flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white shadow-md transition-transform hover:scale-[1.02]"
                style={{
                  background: "linear-gradient(135deg, #00C896, #00b386)",
                }}
              >
                <PenTool className="h-4 w-4" />
                Practice
              </button>
              {!selectedLetter.mastered && (
                <button
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white shadow-md transition-transform hover:scale-[1.02]"
                  style={{
                    background: "linear-gradient(135deg, #FFD700, #e6c200)",
                  }}
                >
                  <Star className="h-4 w-4" />
                  Mark as Mastered
                </button>
              )}
            </div>
          </div>
        )}

        {/* Tajweed Passport Preview */}
        <div className="rounded-2xl bg-white p-5 shadow-lg">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-800">
              Tajweed Passport{" "}
              <span role="img" aria-label="target">
                🎯
              </span>
            </h3>
            <button
              className="flex items-center gap-1 text-sm font-semibold transition-colors hover:opacity-80"
              style={{ color: "#7C5CBF" }}
            >
              View All Rules
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {tajweedPreview.map((rule) => (
              <div
                key={rule.name}
                className="flex items-center gap-3 rounded-xl p-3"
                style={{
                  background: `${rule.color}10`,
                  border: `1.5px solid ${rule.color}30`,
                }}
              >
                {/* Circular progress */}
                <div className="relative h-11 w-11 shrink-0">
                  <svg className="h-11 w-11 -rotate-90" viewBox="0 0 36 36">
                    <circle
                      cx="18"
                      cy="18"
                      r="15.5"
                      fill="none"
                      stroke="#e5e7eb"
                      strokeWidth="3"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="15.5"
                      fill="none"
                      stroke={rule.color}
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray={`${(rule.score / 100) * 97.4} 97.4`}
                    />
                  </svg>
                  <span
                    className="absolute inset-0 flex items-center justify-center text-[10px] font-bold"
                    style={{ color: rule.color }}
                  >
                    {rule.score}%
                  </span>
                </div>
                <span className="text-sm font-semibold text-gray-700">
                  {rule.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
