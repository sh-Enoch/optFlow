"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import {
  Home,
  LayoutGrid,
  Settings,
  HelpCircle,
  LogOut,
  ChevronLeft,
  ChevronRight,
  LucideIcon,
} from "lucide-react";

interface NavItem {
  name: string;
  icon: LucideIcon;
  href: string;
}

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { logout, isLoading: authLoading } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      router.push("/login");
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  const navItems: NavItem[] = [
    { name: "Dashboard", icon: Home, href: "/dashboard" },
    { name: "Library", icon: LayoutGrid, href: "/library" },
    { name: "Settings", icon: Settings, href: "/settings" },
    { name: "Help", icon: HelpCircle, href: "/help" },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <aside
      className={`bg-white border-r border-gray-200 transition-all duration-300 ease-in-out ${
        isCollapsed ? "w-20" : "w-76"
      } h-screen flex flex-col sticky top-0`}
    >
      {/* Header with branding */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        {!isCollapsed && (
          <h1 className="text-2xl font-bold text-gray-900">optFlow</h1>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
          aria-label="Toggle sidebar"
        >
          {isCollapsed ? (
            <ChevronRight className="w-5 h-5 text-gray-600" />
          ) : (
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          )}
        </button>
      </div>

      {/* Navigation items */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-6 px-3 py-2.5 rounded-lg transition-colors duration-200 ${
                active
                  ? "bg-blue-50 text-blue-600 font-medium"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
              title={isCollapsed ? item.name : undefined}
            >
              <Icon className="w-5 h-5 shrink-0" />
              {!isCollapsed && <span className="text-base">{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Footer with user actions */}
      <div className="border-t border-gray-200 p-3 space-y-2">
        <Link
          href="/profile"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors duration-200"
          title={isCollapsed ? "Profile" : undefined}
        >
          <div className="w-5 h-5 bg-gray-400 rounded-full shrink-0" />
          {!isCollapsed && <span className="text-base">Profile</span>}
        </Link>
        <button
          onClick={handleLogout}
          disabled={authLoading}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-70"
          title={isCollapsed ? "Logout" : undefined}
        >
          <LogOut className="w-5 h-5 shrink-0" />
          {!isCollapsed && <span className="text-base">Logout</span>}
        </button>
      </div>
    </aside>
  );
}
