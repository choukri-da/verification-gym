"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  User,
  HelpCircle,
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { id: "dashboard", label: "Home", icon: LayoutDashboard, link: "/dashboard/Athelete" },
    { id: "Performance", label: "Performance", icon: User, link: "/dashboard/Athelete/Performance" },
    { id: "InBody Tests", label: "InBody Tests", icon: FileText, link: "/dashboard/Athelete/InBody" },
    { id: "Diet", label: "Diet", icon: FileText, link: "/dashboard/Athelete/Diet" },
    { id: "Program", label: "Program", icon: FileText, link: "/dashboard/Athelete/Training_Program" },
  ];

  return (
    <aside className="flex flex-col h-full bg-[#0B0B0E] text-gray-300 shadow-[inset_0_0_20px_rgba(0,0,0,0.6)]">
      {/* Navigation */}
      <nav className="flex flex-col flex-grow mt-8 space-y-3 px-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.link;

          return (
            <Link key={item.id} href={item.link}>
              <div
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300
                  ${
                    isActive
                      ? "bg-gradient-to-r from-[#68071A] to-[#8A0E25] text-white shadow-lg shadow-[#68071A]/30"
                      : "hover:bg-white/5 hover:text-white"
                  }`}
              >
                <Icon size={22} className={`${isActive ? "text-white" : "text-gray-400"}`} />
                <span
                  className={`font-medium tracking-wide ${
                    isActive ? "text-white" : "text-gray-400"
                  }`}
                >
                  {item.label}
                </span>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Help Button */}
      <div className="mt-auto mb-6 border-t border-white/10 pt-6 px-6">
        <button className="flex items-center w-full gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-300">
          <HelpCircle size={22} />
          <span className="font-medium">Help</span>
        </button>
      </div>
    </aside>
  );
}
