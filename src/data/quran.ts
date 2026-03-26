export interface Surah {
  id: number;
  name: string;
  nameArabic: string;
  verses: number;
  juz: number;
  difficulty: "easy" | "medium" | "hard";
  memorized: number;
  stars: number;
}

export const surahs: Surah[] = [
  { id: 1, name: "Al-Fatiha", nameArabic: "الفاتحة", verses: 7, juz: 1, difficulty: "easy", memorized: 7, stars: 3 },
  { id: 2, name: "Al-Baqarah", nameArabic: "البقرة", verses: 286, juz: 1, difficulty: "hard", memorized: 45, stars: 1 },
  { id: 3, name: "Aal-E-Imran", nameArabic: "آل عمران", verses: 200, juz: 3, difficulty: "hard", memorized: 0, stars: 0 },
  { id: 4, name: "An-Nisa", nameArabic: "النساء", verses: 176, juz: 4, difficulty: "hard", memorized: 0, stars: 0 },
  { id: 36, name: "Ya-Sin", nameArabic: "يس", verses: 83, juz: 22, difficulty: "medium", memorized: 30, stars: 1 },
  { id: 55, name: "Ar-Rahman", nameArabic: "الرحمن", verses: 78, juz: 27, difficulty: "medium", memorized: 78, stars: 3 },
  { id: 56, name: "Al-Waqiah", nameArabic: "الواقعة", verses: 96, juz: 27, difficulty: "medium", memorized: 50, stars: 2 },
  { id: 67, name: "Al-Mulk", nameArabic: "الملك", verses: 30, juz: 29, difficulty: "medium", memorized: 30, stars: 3 },
  { id: 78, name: "An-Naba", nameArabic: "النبأ", verses: 40, juz: 30, difficulty: "medium", memorized: 20, stars: 1 },
  { id: 87, name: "Al-Ala", nameArabic: "الأعلى", verses: 19, juz: 30, difficulty: "easy", memorized: 19, stars: 3 },
  { id: 93, name: "Ad-Duha", nameArabic: "الضحى", verses: 11, juz: 30, difficulty: "easy", memorized: 11, stars: 3 },
  { id: 94, name: "Ash-Sharh", nameArabic: "الشرح", verses: 8, juz: 30, difficulty: "easy", memorized: 8, stars: 3 },
  { id: 95, name: "At-Tin", nameArabic: "التين", verses: 8, juz: 30, difficulty: "easy", memorized: 8, stars: 2 },
  { id: 96, name: "Al-Alaq", nameArabic: "العلق", verses: 19, juz: 30, difficulty: "easy", memorized: 10, stars: 1 },
  { id: 97, name: "Al-Qadr", nameArabic: "القدر", verses: 5, juz: 30, difficulty: "easy", memorized: 5, stars: 3 },
  { id: 98, name: "Al-Bayyinah", nameArabic: "البينة", verses: 8, juz: 30, difficulty: "easy", memorized: 0, stars: 0 },
  { id: 99, name: "Az-Zalzalah", nameArabic: "الزلزلة", verses: 8, juz: 30, difficulty: "easy", memorized: 8, stars: 2 },
  { id: 100, name: "Al-Adiyat", nameArabic: "العاديات", verses: 11, juz: 30, difficulty: "easy", memorized: 0, stars: 0 },
  { id: 101, name: "Al-Qariah", nameArabic: "القارعة", verses: 11, juz: 30, difficulty: "easy", memorized: 11, stars: 2 },
  { id: 102, name: "At-Takathur", nameArabic: "التكاثر", verses: 8, juz: 30, difficulty: "easy", memorized: 8, stars: 3 },
  { id: 103, name: "Al-Asr", nameArabic: "العصر", verses: 3, juz: 30, difficulty: "easy", memorized: 3, stars: 3 },
  { id: 104, name: "Al-Humazah", nameArabic: "الهمزة", verses: 9, juz: 30, difficulty: "easy", memorized: 9, stars: 2 },
  { id: 105, name: "Al-Fil", nameArabic: "الفيل", verses: 5, juz: 30, difficulty: "easy", memorized: 5, stars: 3 },
  { id: 106, name: "Quraysh", nameArabic: "قريش", verses: 4, juz: 30, difficulty: "easy", memorized: 4, stars: 3 },
  { id: 107, name: "Al-Maun", nameArabic: "الماعون", verses: 7, juz: 30, difficulty: "easy", memorized: 7, stars: 2 },
  { id: 108, name: "Al-Kawthar", nameArabic: "الكوثر", verses: 3, juz: 30, difficulty: "easy", memorized: 3, stars: 3 },
  { id: 109, name: "Al-Kafirun", nameArabic: "الكافرون", verses: 6, juz: 30, difficulty: "easy", memorized: 6, stars: 3 },
  { id: 110, name: "An-Nasr", nameArabic: "النصر", verses: 3, juz: 30, difficulty: "easy", memorized: 3, stars: 3 },
  { id: 111, name: "Al-Masad", nameArabic: "المسد", verses: 5, juz: 30, difficulty: "easy", memorized: 5, stars: 2 },
  { id: 112, name: "Al-Ikhlas", nameArabic: "الإخلاص", verses: 4, juz: 30, difficulty: "easy", memorized: 4, stars: 3 },
  { id: 113, name: "Al-Falaq", nameArabic: "الفلق", verses: 5, juz: 30, difficulty: "easy", memorized: 5, stars: 3 },
  { id: 114, name: "An-Nas", nameArabic: "الناس", verses: 6, juz: 30, difficulty: "easy", memorized: 6, stars: 3 },
];

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  category: "memorization" | "consistency" | "community" | "special";
  rarity: "common" | "rare" | "epic" | "legendary";
}

export const badges: Badge[] = [
  { id: "first-surah", name: "First Steps", description: "Memorize your first surah", icon: "🌟", earned: true, category: "memorization", rarity: "common" },
  { id: "juz-30", name: "Juz Amma Master", description: "Complete Juz 30", icon: "👑", earned: false, category: "memorization", rarity: "epic" },
  { id: "streak-7", name: "Week Warrior", description: "7-day streak", icon: "🔥", earned: true, category: "consistency", rarity: "common" },
  { id: "streak-30", name: "Monthly Champion", description: "30-day streak", icon: "💎", earned: false, category: "consistency", rarity: "rare" },
  { id: "streak-100", name: "Unstoppable", description: "100-day streak", icon: "⚡", earned: false, category: "consistency", rarity: "legendary" },
  { id: "helper", name: "Helping Hand", description: "Fund someone's dream wish", icon: "🤲", earned: true, category: "community", rarity: "common" },
  { id: "angel", name: "Guardian Angel", description: "Fund 10 dream wishes", icon: "😇", earned: false, category: "community", rarity: "epic" },
  { id: "ramadan", name: "Ramadan Star", description: "Complete Ramadan challenge", icon: "🌙", earned: true, category: "special", rarity: "rare" },
  { id: "perfect-10", name: "Perfect 10", description: "Get 3 stars on 10 surahs", icon: "✨", earned: true, category: "memorization", rarity: "rare" },
  { id: "early-bird", name: "Fajr Learner", description: "Practice before Fajr 5 times", icon: "🌅", earned: false, category: "special", rarity: "rare" },
  { id: "video-star", name: "Video Star", description: "Upload 5 recitation videos", icon: "🎬", earned: true, category: "community", rarity: "common" },
  { id: "generous", name: "Big Heart", description: "Donate to 5 different kids", icon: "❤️", earned: false, category: "community", rarity: "rare" },
];

export interface Reward {
  id: string;
  name: string;
  description: string;
  cost: number;
  icon: string;
  category: "toys" | "outings" | "treats" | "digital";
}

export const rewards: Reward[] = [
  { id: "ice-cream", name: "Ice Cream Trip", description: "A trip to your favorite ice cream shop!", cost: 50, icon: "🍦", category: "treats" },
  { id: "book", name: "New Book", description: "Choose any book you want", cost: 80, icon: "📚", category: "toys" },
  { id: "park", name: "Park Day", description: "A fun day at the park with family", cost: 30, icon: "🏞️", category: "outings" },
  { id: "lego", name: "LEGO Set", description: "A new LEGO building set", cost: 200, icon: "🧱", category: "toys" },
  { id: "movie", name: "Movie Night", description: "Pick a movie for family night", cost: 40, icon: "🎬", category: "outings" },
  { id: "game", name: "Game Time", description: "30 extra minutes of game time", cost: 25, icon: "🎮", category: "digital" },
  { id: "pizza", name: "Pizza Party", description: "Order your favorite pizza", cost: 60, icon: "🍕", category: "treats" },
  { id: "toy", name: "Toy Store Visit", description: "Pick a toy up to $20", cost: 150, icon: "🎁", category: "toys" },
];

export interface DreamWish {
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
  videoUrl?: string;
}

export const dreamWishes: DreamWish[] = [
  { id: "1", childName: "Ahmed", childAge: 8, avatar: "👦🏽", wish: "Bicycle", description: "I want a bicycle so I can ride to the masjid for Fajr!", target: 150, raised: 95, supporters: 12, daysLeft: 14 },
  { id: "2", childName: "Fatima", childAge: 10, avatar: "👧🏽", wish: "Art Supplies", description: "I love drawing and want professional art supplies to make Islamic calligraphy", target: 80, raised: 72, supporters: 18, daysLeft: 7 },
  { id: "3", childName: "Yusuf", childAge: 6, avatar: "👦🏾", wish: "Telescope", description: "I want to see the moon for Ramadan and learn about Allah's creation!", target: 200, raised: 45, supporters: 8, daysLeft: 21 },
  { id: "4", childName: "Maryam", childAge: 9, avatar: "👧🏾", wish: "Quran Set", description: "I want a beautiful Quran set with tafsir for kids", target: 60, raised: 60, supporters: 22, daysLeft: 0 },
];

export interface LeaderboardEntry {
  rank: number;
  name: string;
  avatar: string;
  xp: number;
  streak: number;
  surahsComplete: number;
  isCurrentUser?: boolean;
}

export const leaderboard: LeaderboardEntry[] = [
  { rank: 1, name: "Khadijah M.", avatar: "👧🏽", xp: 12500, streak: 45, surahsComplete: 28 },
  { rank: 2, name: "Omar A.", avatar: "👦🏾", xp: 11200, streak: 38, surahsComplete: 25 },
  { rank: 3, name: "Aisha R.", avatar: "👧🏻", xp: 10800, streak: 42, surahsComplete: 24 },
  { rank: 4, name: "Ibrahim K.", avatar: "👦🏽", xp: 9500, streak: 30, surahsComplete: 22 },
  { rank: 5, name: "You", avatar: "⭐", xp: 8750, streak: 15, surahsComplete: 20, isCurrentUser: true },
  { rank: 6, name: "Zaynab H.", avatar: "👧🏾", xp: 8200, streak: 25, surahsComplete: 18 },
  { rank: 7, name: "Ali S.", avatar: "👦🏻", xp: 7800, streak: 20, surahsComplete: 17 },
  { rank: 8, name: "Hafsa N.", avatar: "👧🏽", xp: 7100, streak: 18, surahsComplete: 15 },
];
