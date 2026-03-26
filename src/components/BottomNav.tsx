"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, PenTool, BookOpen, Gift, Users, User } from "lucide-react";

const tabs = [
  { label: "Home", icon: Home, href: "/" },
  { label: "Letters", icon: PenTool, href: "/letters" },
  { label: "Memorize", icon: BookOpen, href: "/memorize" },
  { label: "Rewards", icon: Gift, href: "/rewards" },
  { label: "Community", icon: Users, href: "/community" },
  { label: "Profile", icon: User, href: "/profile" },
];

const NOOR_GREEN = "#00C896";

export default function BottomNav() {
  const pathname = usePathname();

  if (pathname.startsWith("/parent")) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.08)] border-t border-gray-100">
      <div className="flex items-center justify-around px-1 py-2 max-w-lg mx-auto">
        {tabs.map((tab) => {
          const isActive =
            tab.href === "/"
              ? pathname === "/"
              : pathname.startsWith(tab.href);
          const Icon = tab.icon;

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-2xl transition-all duration-200 min-w-0 ${
                isActive
                  ? "scale-105"
                  : "text-gray-400 hover:text-gray-500"
              }`}
            >
              <Icon
                className="w-5 h-5"
                strokeWidth={isActive ? 2.5 : 2}
                style={{ color: isActive ? NOOR_GREEN : undefined }}
              />
              <span
                className={`text-[9px] font-semibold leading-tight ${
                  isActive ? "" : "text-gray-400"
                }`}
                style={{ color: isActive ? NOOR_GREEN : undefined }}
              >
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
