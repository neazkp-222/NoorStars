"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BookOpen, Gift, Users, User } from "lucide-react";

const tabs = [
  { label: "Home", icon: Home, href: "/" },
  { label: "Memorize", icon: BookOpen, href: "/memorize" },
  { label: "Rewards", icon: Gift, href: "/rewards" },
  { label: "Community", icon: Users, href: "/community" },
  { label: "Profile", icon: User, href: "/profile" },
];

export default function BottomNav() {
  const pathname = usePathname();

  if (pathname.startsWith("/parent")) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl shadow-lg border-t border-gray-100">
      <div className="flex items-center justify-around px-2 py-2 max-w-lg mx-auto">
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
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-2xl transition-all duration-200 ${
                isActive
                  ? "text-emerald-500 bg-emerald-50 scale-105"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <Icon className="w-6 h-6" strokeWidth={isActive ? 2.5 : 2} />
              <span
                className={`text-[10px] font-semibold ${
                  isActive ? "text-emerald-600" : "text-gray-400"
                }`}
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
