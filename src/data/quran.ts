// NoorStars Data Models — matching Flutter production schema
// All SAR amounts in halalas (1 SAR = 100 halalas) — NEVER floats

export interface Surah {
  id: number;
  name: string;
  nameArabic: string;
  verses: number;
  juz: number;
  revelationType: "meccan" | "medinan";
  difficulty: "easy" | "medium" | "hard";
  memorized: number;
  stars: number; // 0-3, teacher graded
}

export const surahs: Surah[] = [
  // Commonly memorized + Juz 30
  { id: 1, name: "Al-Fatiha", nameArabic: "الفاتحة", verses: 7, juz: 1, revelationType: "meccan", difficulty: "easy", memorized: 7, stars: 3 },
  { id: 2, name: "Al-Baqarah", nameArabic: "البقرة", verses: 286, juz: 1, revelationType: "medinan", difficulty: "hard", memorized: 45, stars: 1 },
  { id: 36, name: "Ya-Sin", nameArabic: "يس", verses: 83, juz: 22, revelationType: "meccan", difficulty: "medium", memorized: 30, stars: 1 },
  { id: 55, name: "Ar-Rahman", nameArabic: "الرحمن", verses: 78, juz: 27, revelationType: "medinan", difficulty: "medium", memorized: 78, stars: 3 },
  { id: 56, name: "Al-Waqiah", nameArabic: "الواقعة", verses: 96, juz: 27, revelationType: "meccan", difficulty: "medium", memorized: 50, stars: 2 },
  { id: 67, name: "Al-Mulk", nameArabic: "الملك", verses: 30, juz: 29, revelationType: "meccan", difficulty: "medium", memorized: 30, stars: 3 },
  // Juz 30 (Amma) — primary focus for kids
  { id: 78, name: "An-Naba", nameArabic: "النبأ", verses: 40, juz: 30, revelationType: "meccan", difficulty: "medium", memorized: 20, stars: 1 },
  { id: 87, name: "Al-Ala", nameArabic: "الأعلى", verses: 19, juz: 30, revelationType: "meccan", difficulty: "easy", memorized: 19, stars: 3 },
  { id: 93, name: "Ad-Duha", nameArabic: "الضحى", verses: 11, juz: 30, revelationType: "meccan", difficulty: "easy", memorized: 11, stars: 3 },
  { id: 94, name: "Ash-Sharh", nameArabic: "الشرح", verses: 8, juz: 30, revelationType: "meccan", difficulty: "easy", memorized: 8, stars: 3 },
  { id: 95, name: "At-Tin", nameArabic: "التين", verses: 8, juz: 30, revelationType: "meccan", difficulty: "easy", memorized: 8, stars: 2 },
  { id: 96, name: "Al-Alaq", nameArabic: "العلق", verses: 19, juz: 30, revelationType: "meccan", difficulty: "easy", memorized: 10, stars: 1 },
  { id: 97, name: "Al-Qadr", nameArabic: "القدر", verses: 5, juz: 30, revelationType: "meccan", difficulty: "easy", memorized: 5, stars: 3 },
  { id: 98, name: "Al-Bayyinah", nameArabic: "البينة", verses: 8, juz: 30, revelationType: "medinan", difficulty: "easy", memorized: 0, stars: 0 },
  { id: 99, name: "Az-Zalzalah", nameArabic: "الزلزلة", verses: 8, juz: 30, revelationType: "medinan", difficulty: "easy", memorized: 8, stars: 2 },
  { id: 100, name: "Al-Adiyat", nameArabic: "العاديات", verses: 11, juz: 30, revelationType: "meccan", difficulty: "easy", memorized: 0, stars: 0 },
  { id: 101, name: "Al-Qariah", nameArabic: "القارعة", verses: 11, juz: 30, revelationType: "meccan", difficulty: "easy", memorized: 11, stars: 2 },
  { id: 102, name: "At-Takathur", nameArabic: "التكاثر", verses: 8, juz: 30, revelationType: "meccan", difficulty: "easy", memorized: 8, stars: 3 },
  { id: 103, name: "Al-Asr", nameArabic: "العصر", verses: 3, juz: 30, revelationType: "meccan", difficulty: "easy", memorized: 3, stars: 3 },
  { id: 104, name: "Al-Humazah", nameArabic: "الهمزة", verses: 9, juz: 30, revelationType: "meccan", difficulty: "easy", memorized: 9, stars: 2 },
  { id: 105, name: "Al-Fil", nameArabic: "الفيل", verses: 5, juz: 30, revelationType: "meccan", difficulty: "easy", memorized: 5, stars: 3 },
  { id: 106, name: "Quraysh", nameArabic: "قريش", verses: 4, juz: 30, revelationType: "meccan", difficulty: "easy", memorized: 4, stars: 3 },
  { id: 107, name: "Al-Maun", nameArabic: "الماعون", verses: 7, juz: 30, revelationType: "meccan", difficulty: "easy", memorized: 7, stars: 2 },
  { id: 108, name: "Al-Kawthar", nameArabic: "الكوثر", verses: 3, juz: 30, revelationType: "meccan", difficulty: "easy", memorized: 3, stars: 3 },
  { id: 109, name: "Al-Kafirun", nameArabic: "الكافرون", verses: 6, juz: 30, revelationType: "meccan", difficulty: "easy", memorized: 6, stars: 3 },
  { id: 110, name: "An-Nasr", nameArabic: "النصر", verses: 3, juz: 30, revelationType: "medinan", difficulty: "easy", memorized: 3, stars: 3 },
  { id: 111, name: "Al-Masad", nameArabic: "المسد", verses: 5, juz: 30, revelationType: "meccan", difficulty: "easy", memorized: 5, stars: 2 },
  { id: 112, name: "Al-Ikhlas", nameArabic: "الإخلاص", verses: 4, juz: 30, revelationType: "meccan", difficulty: "easy", memorized: 4, stars: 3 },
  { id: 113, name: "Al-Falaq", nameArabic: "الفلق", verses: 5, juz: 30, revelationType: "meccan", difficulty: "easy", memorized: 5, stars: 3 },
  { id: 114, name: "An-Nas", nameArabic: "الناس", verses: 6, juz: 30, revelationType: "meccan", difficulty: "easy", memorized: 6, stars: 3 },
];

// Arabic Letters — Alif Baa Taa Module
export interface ArabicLetter {
  id: string;
  arabic: string;
  transliteration: string;
  sound: string;
  order: number;
  group: number; // 1-4 progressive unlocking
  mastered: boolean;
}

export const arabicLetters: ArabicLetter[] = [
  // Group 1 (first unlock)
  { id: "alif", arabic: "ا", transliteration: "Alif", sound: "aa", order: 1, group: 1, mastered: true },
  { id: "ba", arabic: "ب", transliteration: "Ba", sound: "ba", order: 2, group: 1, mastered: true },
  { id: "ta", arabic: "ت", transliteration: "Ta", sound: "ta", order: 3, group: 1, mastered: true },
  { id: "tha", arabic: "ث", transliteration: "Tha", sound: "tha", order: 4, group: 1, mastered: true },
  { id: "jim", arabic: "ج", transliteration: "Jim", sound: "jim", order: 5, group: 1, mastered: true },
  { id: "ha", arabic: "ح", transliteration: "Ha", sound: "ha", order: 6, group: 1, mastered: false },
  { id: "kha", arabic: "خ", transliteration: "Kha", sound: "kha", order: 7, group: 1, mastered: false },
  // Group 2
  { id: "dal", arabic: "د", transliteration: "Dal", sound: "dal", order: 8, group: 2, mastered: false },
  { id: "dhal", arabic: "ذ", transliteration: "Dhal", sound: "dhal", order: 9, group: 2, mastered: false },
  { id: "ra", arabic: "ر", transliteration: "Ra", sound: "ra", order: 10, group: 2, mastered: false },
  { id: "zay", arabic: "ز", transliteration: "Zay", sound: "zay", order: 11, group: 2, mastered: false },
  { id: "sin", arabic: "س", transliteration: "Sin", sound: "sin", order: 12, group: 2, mastered: false },
  { id: "shin", arabic: "ش", transliteration: "Shin", sound: "shin", order: 13, group: 2, mastered: false },
  // Group 3
  { id: "sad", arabic: "ص", transliteration: "Sad", sound: "sad", order: 14, group: 3, mastered: false },
  { id: "dad", arabic: "ض", transliteration: "Dad", sound: "dad", order: 15, group: 3, mastered: false },
  { id: "taa", arabic: "ط", transliteration: "Taa", sound: "taa", order: 16, group: 3, mastered: false },
  { id: "dha", arabic: "ظ", transliteration: "Dha", sound: "dha", order: 17, group: 3, mastered: false },
  { id: "ain", arabic: "ع", transliteration: "Ain", sound: "ain", order: 18, group: 3, mastered: false },
  { id: "ghain", arabic: "غ", transliteration: "Ghain", sound: "ghain", order: 19, group: 3, mastered: false },
  // Group 4
  { id: "fa", arabic: "ف", transliteration: "Fa", sound: "fa", order: 20, group: 4, mastered: false },
  { id: "qaf", arabic: "ق", transliteration: "Qaf", sound: "qaf", order: 21, group: 4, mastered: false },
  { id: "kaf", arabic: "ك", transliteration: "Kaf", sound: "kaf", order: 22, group: 4, mastered: false },
  { id: "lam", arabic: "ل", transliteration: "Lam", sound: "lam", order: 23, group: 4, mastered: false },
  { id: "mim", arabic: "م", transliteration: "Mim", sound: "mim", order: 24, group: 4, mastered: false },
  { id: "nun", arabic: "ن", transliteration: "Nun", sound: "nun", order: 25, group: 4, mastered: false },
  { id: "haa", arabic: "ه", transliteration: "Haa", sound: "haa", order: 26, group: 4, mastered: false },
  { id: "waw", arabic: "و", transliteration: "Waw", sound: "waw", order: 27, group: 4, mastered: false },
  { id: "ya", arabic: "ي", transliteration: "Ya", sound: "ya", order: 28, group: 4, mastered: false },
];

// Tajweed Rules
export interface TajweedRule {
  id: string;
  name: string;
  nameArabic: string;
  description: string;
  score: number; // 0-100
}

export const tajweedRules: TajweedRule[] = [
  { id: "ghunna", name: "Ghunna", nameArabic: "غنة", description: "Nasal sound, hold 2 counts", score: 85 },
  { id: "ikhfa", name: "Ikhfa", nameArabic: "إخفاء", description: "Partially hide the noon", score: 72 },
  { id: "idgham", name: "Idgham", nameArabic: "إدغام", description: "Merge into next letter", score: 68 },
  { id: "iqlab", name: "Iqlab", nameArabic: "إقلاب", description: "Change noon to meem sound", score: 90 },
  { id: "izhar", name: "Izhar", nameArabic: "إظهار", description: "Clear noon sound", score: 78 },
  { id: "madd", name: "Madd", nameArabic: "مد", description: "Elongate 2-6 counts", score: 65 },
  { id: "qalqalah", name: "Qalqalah", nameArabic: "قلقلة", description: "Echo/bounce sound", score: 55 },
];

// Badges
export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  category: "memorization" | "consistency" | "community" | "special" | "tajweed";
  rarity: "common" | "rare" | "epic" | "legendary";
}

export const badges: Badge[] = [
  { id: "first-surah", name: "First Steps", description: "Memorize your first surah", icon: "🌟", earned: true, category: "memorization", rarity: "common" },
  { id: "juz-30", name: "Juz Amma Master", description: "Complete Juz 30", icon: "👑", earned: false, category: "memorization", rarity: "epic" },
  { id: "alif-baa", name: "Letter Explorer", description: "Master all 28 Arabic letters", icon: "✍️", earned: false, category: "memorization", rarity: "rare" },
  { id: "streak-7", name: "Week Warrior", description: "7-day streak", icon: "🔥", earned: true, category: "consistency", rarity: "common" },
  { id: "streak-30", name: "Monthly Champion", description: "30-day streak", icon: "💎", earned: false, category: "consistency", rarity: "rare" },
  { id: "streak-100", name: "Unstoppable", description: "100-day streak", icon: "⚡", earned: false, category: "consistency", rarity: "legendary" },
  { id: "helper", name: "Helping Hand", description: "Fund someone's dream wish", icon: "🤲", earned: true, category: "community", rarity: "common" },
  { id: "angel", name: "Guardian Angel", description: "Fund 10 dream wishes", icon: "😇", earned: false, category: "community", rarity: "epic" },
  { id: "ramadan", name: "Ramadan Star", description: "Complete Ramadan challenge", icon: "🌙", earned: true, category: "special", rarity: "rare" },
  { id: "perfect-10", name: "Perfect 10", description: "Get 3 stars on 10 surahs", icon: "✨", earned: true, category: "memorization", rarity: "rare" },
  { id: "fajr", name: "Fajr Learner", description: "Practice before Fajr 5 times", icon: "🌅", earned: false, category: "special", rarity: "rare" },
  { id: "video-star", name: "Video Star", description: "Upload 5 recitation videos", icon: "🎬", earned: true, category: "community", rarity: "common" },
  { id: "tajweed-pro", name: "Tajweed Pro", description: "Score 90%+ on all tajweed rules", icon: "🎯", earned: false, category: "tajweed", rarity: "legendary" },
  { id: "ghunna-master", name: "Ghunna Master", description: "Perfect ghunna score", icon: "🔔", earned: true, category: "tajweed", rarity: "rare" },
];

// Rewards Store — prices in halalas (1 SAR = 100 halalas)
export interface Reward {
  id: string;
  name: string;
  nameArabic: string;
  description: string;
  costHalalas: number;
  icon: string;
  category: "toys" | "outings" | "treats" | "digital";
}

export const rewards: Reward[] = [
  { id: "ice-cream", name: "Ice Cream Trip", nameArabic: "آيس كريم", description: "A trip to your favorite ice cream shop!", costHalalas: 500, icon: "🍦", category: "treats" },
  { id: "book", name: "New Book", nameArabic: "كتاب جديد", description: "Choose any book you want", costHalalas: 800, icon: "📚", category: "toys" },
  { id: "park", name: "Park Day", nameArabic: "يوم في الحديقة", description: "A fun day at the park with family", costHalalas: 300, icon: "🏞️", category: "outings" },
  { id: "lego", name: "LEGO Set", nameArabic: "مجموعة ليغو", description: "A new LEGO building set", costHalalas: 2000, icon: "🧱", category: "toys" },
  { id: "movie", name: "Movie Night", nameArabic: "ليلة سينما", description: "Pick a movie for family night", costHalalas: 400, icon: "🎬", category: "outings" },
  { id: "game", name: "Game Time", nameArabic: "وقت لعب", description: "30 extra minutes of game time", costHalalas: 250, icon: "🎮", category: "digital" },
  { id: "pizza", name: "Pizza Party", nameArabic: "حفلة بيتزا", description: "Order your favorite pizza", costHalalas: 600, icon: "🍕", category: "treats" },
  { id: "toy", name: "Toy Store Visit", nameArabic: "زيارة محل ألعاب", description: "Pick a toy up to 75 SAR", costHalalas: 7500, icon: "🎁", category: "toys" },
];

// Campaign Wishes (Kickstarter-style) — amounts in halalas
export interface Campaign {
  id: string;
  childName: string;
  childAge: number;
  avatar: string;
  toyName: string;
  description: string;
  goalHalalas: number;
  raisedHalalas: number;
  supporterCount: number;
  daysLeft: number;
  status: "active" | "funded" | "failed" | "fulfilled";
  linkedRecitations: number;
}

export const campaigns: Campaign[] = [
  { id: "1", childName: "أحمد", childAge: 8, avatar: "👦🏽", toyName: "Bicycle", description: "I want a bicycle so I can ride to the masjid for Fajr!", goalHalalas: 15000, raisedHalalas: 9500, supporterCount: 12, daysLeft: 14, status: "active", linkedRecitations: 3 },
  { id: "2", childName: "فاطمة", childAge: 10, avatar: "👧🏽", toyName: "Art Supplies", description: "I love drawing and want professional art supplies for Islamic calligraphy", goalHalalas: 8000, raisedHalalas: 7200, supporterCount: 18, daysLeft: 7, status: "active", linkedRecitations: 5 },
  { id: "3", childName: "يوسف", childAge: 6, avatar: "👦🏾", toyName: "Telescope", description: "I want to see the moon for Ramadan and learn about Allah's creation!", goalHalalas: 20000, raisedHalalas: 4500, supporterCount: 8, daysLeft: 21, status: "active", linkedRecitations: 2 },
  { id: "4", childName: "مريم", childAge: 9, avatar: "👧🏾", toyName: "Quran Set", description: "I want a beautiful Quran set with tafsir for kids", goalHalalas: 6000, raisedHalalas: 6000, supporterCount: 22, daysLeft: 0, status: "funded", linkedRecitations: 7 },
];

// Leaderboard
export interface LeaderboardEntry {
  rank: number;
  name: string;
  avatar: string;
  xp: number;
  streak: number;
  surahsComplete: number;
  mosque?: string;
  isCurrentUser?: boolean;
}

export const leaderboard: LeaderboardEntry[] = [
  { rank: 1, name: "خديجة م.", avatar: "👧🏽", xp: 12500, streak: 45, surahsComplete: 28, mosque: "المسجد الكبير" },
  { rank: 2, name: "عمر أ.", avatar: "👦🏾", xp: 11200, streak: 38, surahsComplete: 25, mosque: "مسجد النور" },
  { rank: 3, name: "عائشة ر.", avatar: "👧🏻", xp: 10800, streak: 42, surahsComplete: 24, mosque: "المسجد الكبير" },
  { rank: 4, name: "إبراهيم ك.", avatar: "👦🏽", xp: 9500, streak: 30, surahsComplete: 22, mosque: "مسجد التقوى" },
  { rank: 5, name: "أنت", avatar: "⭐", xp: 8750, streak: 15, surahsComplete: 20, isCurrentUser: true },
  { rank: 6, name: "زينب ح.", avatar: "👧🏾", xp: 8200, streak: 25, surahsComplete: 18, mosque: "مسجد النور" },
  { rank: 7, name: "علي س.", avatar: "👦🏻", xp: 7800, streak: 20, surahsComplete: 17, mosque: "المسجد الكبير" },
  { rank: 8, name: "حفصة ن.", avatar: "👧🏽", xp: 7100, streak: 18, surahsComplete: 15, mosque: "مسجد التقوى" },
];

// Kid Profile — matches Flutter KidProfile model
export interface KidProfile {
  id: string;
  displayName: string;
  avatarEmoji: string;
  xp: number;
  level: number;
  streakDays: number;
  walletHalalas: number; // READ ONLY on client
  masteredSurahIds: string[];
  tajweedScores: Record<string, number>;
}

export const currentKid: KidProfile = {
  id: "kid-001",
  displayName: "أحمد",
  avatarEmoji: "⭐",
  xp: 8750,
  level: 12,
  streakDays: 15,
  walletHalalas: 3500, // 35.00 SAR
  masteredSurahIds: ["112", "113", "114", "108", "103", "110", "105", "106", "109", "1", "55", "67", "87", "93", "94", "97", "102"],
  tajweedScores: { ghunna: 85, ikhfa: 72, idgham: 68, iqlab: 90, izhar: 78, madd: 65, qalqalah: 55 },
};

// Wallet transactions — amounts in halalas
export interface WalletTransaction {
  id: string;
  amountHalalas: number; // positive = credit, negative = debit
  description: string;
  type: "gift" | "reward" | "purchase" | "topup" | "pledge_refund";
  parentApproved: boolean;
  createdAt: string;
}

export const walletTransactions: WalletTransaction[] = [
  { id: "tx-1", amountHalalas: 2000, description: "Baba topped up wallet", type: "topup", parentApproved: true, createdAt: "2026-03-25" },
  { id: "tx-2", amountHalalas: 500, description: "Memorized Surah Al-Mulk reward", type: "reward", parentApproved: true, createdAt: "2026-03-24" },
  { id: "tx-3", amountHalalas: -500, description: "Ice Cream Trip redeemed", type: "purchase", parentApproved: true, createdAt: "2026-03-22" },
  { id: "tx-4", amountHalalas: 1000, description: "Gift from Uncle Khalid", type: "gift", parentApproved: true, createdAt: "2026-03-20" },
  { id: "tx-5", amountHalalas: 300, description: "Daily challenge bonus", type: "reward", parentApproved: true, createdAt: "2026-03-19" },
  { id: "tx-6", amountHalalas: -300, description: "Park Day redeemed", type: "purchase", parentApproved: true, createdAt: "2026-03-15" },
];

// Helper: format halalas to SAR display
export function formatSAR(halalas: number): string {
  const sar = Math.abs(halalas) / 100;
  const formatted = sar.toFixed(2);
  return `${halalas < 0 ? "-" : ""}${formatted} SAR`;
}
