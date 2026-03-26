# Quran Stars - Kids Quran Memorization App

## Vision
A gamified Quran memorization app designed specifically for kids (ages 5-14), where parents and community members can reward children for their progress with real money and prizes.

## Tech Stack
- **Frontend:** Next.js 15 + TypeScript + Tailwind CSS
- **Icons:** Lucide React
- **State:** React Context (prototype) → Zustand (production)
- **Backend:** Next.js API Routes → Supabase/Firebase (production)
- **Auth:** NextAuth (production)
- **Payments:** Stripe Connect (production)

## Core Features

### 1. Surah Memorization Tracker
- All 114 surahs organized by Juz
- Star rating per surah (1-3 stars based on quality)
- Progress visualization with colorful progress bars
- Audio playback for each ayah
- Repeat mode for practice

### 2. Daily Streaks & XP System
- XP earned for: memorizing ayahs, daily practice, perfect recitations
- Streak counter with fire animation
- Streak shields (can miss 1 day without losing streak)
- Weekly XP goals set by parents

### 3. Coin & Reward Store
- Parents deposit real money → converted to app coins
- Kids earn coins through XP milestones
- Reward Store: parents add real rewards (toys, outings, treats)
- Kids "purchase" rewards with earned coins
- Visual piggy bank showing savings progress

### 4. Community Crowdfunding ("Dream Wishes")
- Kids post a "Dream Wish" (toy, experience, etc.) with a target amount
- Kids submit video recitations as proof of effort
- Community members browse wishes and contribute
- Progress bar shows funding status (like Kickstarter)
- Top contributors get "Angel" badges
- Funded wishes trigger celebration animations

### 5. Achievements & Badges
- 50+ collectible badges with kid-friendly designs
- Categories: Memorization, Consistency, Community, Special Events
- Rare badges for Ramadan streaks, completing a Juz, etc.
- Badge showcase on profile

### 6. Leaderboard
- Weekly/Monthly/All-time views
- Filters: age group, region, school/mosque
- Categories: XP, streaks, surahs memorized
- Top 3 get animated crowns
- "Most Improved" special category

### 7. Parent Dashboard
- Add/manage funds
- Set memorization goals and deadlines
- Monitor daily activity and progress
- Approve reward redemptions
- Set screen time limits
- View recitation videos

### 8. Video Recitation Hub
- Record recitations in-app
- AI-assisted tajweed feedback (future)
- Community voting (hearts, not dislikes)
- Featured recitation of the week
- Share to family WhatsApp/social media

### 9. Daily Challenges
- "Memorize 3 new ayahs"
- "Practice Surah Al-Fatiha 5 times"
- "Record a video recitation"
- Bonus XP and coins for completion
- Ramadan special challenges

### 10. Avatar & World Builder
- Customizable character (hijab styles, outfits, accessories)
- Build your own "Jannah Garden"
- Unlock decorations with coins
- Visit friends' gardens
- Seasonal themes (Ramadan, Eid)

### 11. Social Features
- Add friends from same mosque/school
- Send encouragement stickers
- Group challenges
- Family leaderboard

### 12. Mosque/School Integration
- Teachers can create classes
- Assign memorization homework
- Track class progress
- Inter-mosque competitions

## Pages (Prototype)
1. **Home/Dashboard** — streak, daily challenge, quick actions
2. **Memorize** — surah list, practice mode
3. **Rewards** — store, piggy bank, wish list
4. **Community** — crowdfunding wishes, leaderboard, videos
5. **Profile** — avatar, badges, stats
6. **Parent Zone** — fund management, goals, monitoring
