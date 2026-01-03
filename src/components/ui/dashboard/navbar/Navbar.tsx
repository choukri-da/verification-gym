"use client";

import { Bell, Monitor, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";

interface UserProfile {
  prenom: string;
  role: string;
}

export default function SearchHeader() {
  const router = useRouter();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchUserProfile = async () => {
      await new Promise((res) => setTimeout(res, 300));
      setUserProfile({ prenom: "Anis", role: "Coach" });
    };
    fetchUserProfile();
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => router.push("/signin");

  return (
    <header className="w-full py-4 flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center justify-center max-md:hidden">
        <h1 className="text-2xl font-bold italic text-white tracking-wide">
          THE <span className="text-[#68071A]">GATES </span> CLUB
        </h1>
      </div>
      <div className="flex items-center space-x-5">
        {/* Icons */}
        <button className="relative p-2 rounded-full hover:bg-white/5 transition-all duration-300">
          <Monitor size={22} className="text-gray-300 hover:text-white" />
        </button>
        <button className="relative p-2 rounded-full hover:bg-white/5 transition-all duration-300">
          <Bell size={22} className="text-gray-300 hover:text-white" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#68071A] rounded-full animate-pulse"></span>
        </button>

        {/* User dropdown */}
        <div className="relative" ref={dropdownRef}>
          <div
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center cursor-pointer bg-white/5 hover:bg-white/10 transition-all duration-300 px-3 py-2 rounded-xl"
          >
            <div className="text-right mr-3 leading-tight">
              <div className="font-semibold text-white">{userProfile?.prenom || "Chargement..."}</div>
              <div className="text-xs text-gray-400">{userProfile?.role || "Chargement..."}</div>
            </div>
            <div className="w-10 h-10 rounded-full overflow-hidden border border-[#68071A]/70 shadow-md shadow-[#68071A]/30">
              <img
                src="/api/placeholder/40/40"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {dropdownOpen && (
            <div className="absolute right-0 mt-3 w-52 bg-[#0B0B0E] border border-gray-700 rounded-xl shadow-xl overflow-hidden z-50">
              <button
                onClick={() => {
                  router.push("/dashboard/Athlete/MyProfile");
                  setDropdownOpen(false);
                }}
                className="flex items-center w-full px-4 py-3 text-sm text-gray-300 hover:bg-gray-800 transition-all duration-300"
              >
                Profil
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center w-full px-4 py-3 text-sm text-gray-300 hover:bg-gray-800 transition-all duration-300"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Déconnexion
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}