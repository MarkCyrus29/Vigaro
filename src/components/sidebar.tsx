"use client";
import Link from "next/link";
import React from "react";
import { useState } from "react";
import {
  ChevronLeft,
  Utensils,
  CalendarDays,
  LayoutDashboard,
  Settings,
  User,
} from "lucide-react";

const navItems = [
  { label: "Log Meal", route: "", icon: Utensils },
  { label: "Meal Planner", route: "meal-planner", icon: CalendarDays },
  { label: "Dashboard", route: "dashboard", icon: LayoutDashboard },
  { label: "Settings", route: "settings", icon: Settings },
  { label: "Profile", route: "profile", icon: User },
];

function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div
      className={`h-screen ${isOpen ? "w-64" : "w-24"} transition-all duration-300 bg-gray-800 text-white`}
    >
      <div className="h-full w-full bg-primary text-white p-5">
        <div className="flex flex-row justify-between items-center h-fit mb-6 truncate whitespace-nowrap overflow-hidden min-w-0">
          <h2 className={`tracking-wider! ml-2 ${isOpen ? "block" : "hidden"}`}>
            Vigaro
          </h2>
          <button
            type="button"
            title={`${isOpen ? "Collapse" : "Expand"} sidebar`}
            className={`p-2 rounded-md hover:text-white/90 transition-colors ${isOpen ? "rotate-0" : "rotate-180 mx-auto mb-2"} transition-transform duration-300 `}
            onClick={() => setIsOpen(() => !isOpen)}
          >
            <ChevronLeft />
          </button>
        </div>
        <nav className="h-fit w-full flex flex-col">
          {navItems.map((navItem) => (
            <Link
              key={navItem.route}
              href={`/${navItem.route}`}
              className="flex items-center gap-2 hover:bg-foreground p-2 pl-4 rounded-md transition-colors duration-200 min-w-0 h-12"
            >
              <navItem.icon className="w-5 h-5 shrink-0" />
              {isOpen && (
                <span className="truncate whitespace-nowrap overflow-hidden min-w-0">
                  {navItem.label}
                </span>
              )}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}

export default Sidebar;
