
"use client";
import Navbar from "@/components/ui/dashboard/navbar/Navbar";
import CoachSidebar from "@/components/ui/dashboard/sidebar/CoachSidebar/CoachSidebar";
import { ReactNode, useState } from "react";
import { Menu } from "lucide-react";

const Layout = ({ children }: { children: ReactNode }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex flex-col h-screen bg-[#0B0B0E] text-gray-200">
      {/* Navbar - Cachée quand le menu mobile est ouvert */}
      <header className={`sticky top-0 z-50 bg-[#0B0B0E] border-b border-white/10 transition-all duration-300
        ${sidebarOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        <div className="flex justify-between items-center px-4 py-3">
          {/* Menu burger visible uniquement sur mobile */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden p-2 rounded-md hover:bg-white/10"
          >
            <Menu size={24} />
          </button>

          <Navbar />
        </div>
      </header>

      {/* Container principal pour Sidebar et Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar - Prend toute la hauteur en mobile */}
        <aside
          className={`fixed top-0 left-0 z-50 w-64 bg-[#111113]/95 backdrop-blur-xl border-r border-white/10 shadow-[0_0_20px_rgba(0,0,0,0.6)] transform transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
          md:translate-x-0 md:static md:h-[calc(100vh-4rem)]`}
        >
          <CoachSidebar />
        </aside>

        {/* Overlay quand la sidebar est ouverte sur mobile - COUVRE TOUT L'ÉCRAN */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-black/50 md:hidden"
          />
        )}

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden md:ml-0">
          {/* Page Content */}
          <main className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-[#68071A]/60 scrollbar-track-transparent">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Layout;