import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Home, 
  Users, 
  FileText, 
  Wrench, 
  Library, 
  Settings, 
  LogOut,
  ChevronDown,
  ArrowLeft,
  Bell,
  Plus
} from "lucide-react";
import React from "react";
import { useLocation } from "wouter";
import { Button } from "./ui/button";

const menuItems = [
  { icon: Home, label: "Home", path: "/" },
  { icon: Users, label: "My Groups", path: "/groups" },
  { icon: FileText, label: "Assignments", path: "/assignments", badge: 32 },
  { icon: Wrench, label: "AI Teacher's Toolkit", path: "/toolkit" },
  { icon: Library, label: "My Library", path: "/library" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [location, setLocation] = useLocation();

  return (
    <div className="flex min-h-screen bg-[#F6F6F6] font-sans text-[#303030] p-[12px] gap-[11px]">
      {/* Sidebar - Exact 304px width as per Figma */}
      <aside className="w-[304px] bg-white rounded-[16px] shadow-modern flex flex-col p-[24px] pt-[24px] sticky top-[12px] h-[calc(100vh-24px)] shrink-0">
        <div className="flex flex-col flex-1">
          {/* Logo Section */}
          <div className="flex items-center gap-[8px] h-[40px] mb-[48px]">
            <div className="w-[40px] h-[40px] rounded-[15px] bg-gradient-to-b from-[#e56820] to-[#d45e3e] flex items-center justify-center overflow-hidden relative">
              <div className="relative z-10 w-[24px] h-[24px] bg-white/20 rounded-full blur-[2px]" />
            </div>
            <span className="text-[28px] font-bold tracking-[-1.68px] leading-none">VedaAI</span>
          </div>

          {/* Create Button - Exact Replica with thick orange border and glow */}
          <button 
            onClick={() => setLocation("/create")}
            className="w-full h-[52px] bg-[#1A1A1A] text-white rounded-full flex items-center justify-center gap-[10px] border-[5px] border-[#FF5623] shadow-[0_0_20px_rgba(255,86,35,0.3)] hover:shadow-[0_0_25px_rgba(255,86,35,0.5)] hover:bg-black transition-all font-bold mb-[48px]"
          >
            <Plus className="w-[20px] h-[20px] stroke-[3px]" />
            <span className="text-[17px] tracking-[-0.34px]">Create Assignment</span>
          </button>

          {/* Menu */}
          <nav className="flex flex-col gap-[8px]">
            {menuItems.map((item) => {
              const isActive = location === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => setLocation(item.path)}
                  className={`flex items-center gap-[12px] px-[12px] h-[42px] rounded-[12px] transition-all group ${
                    isActive ? "bg-[#F0F0F0]" : "hover:bg-[#F6F6F6]"
                  }`}
                >
                  <item.icon className={`w-[20px] h-[20px] ${isActive ? "text-[#303030]" : "text-[#5E5E5E]/80"}`} />
                  <span className={`flex-1 text-left text-[16px] tracking-[-0.64px] ${
                    isActive ? "font-bold text-[#303030]" : "font-medium text-[#5E5E5E]/80"
                  }`}>
                    {item.label}
                  </span>
                  {item.badge && (
                    <div className="bg-[#FF5623] px-[8px] h-[20px] flex items-center justify-center rounded-full text-white text-[12px] font-bold">
                      {item.badge}
                    </div>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer Section */}
        <div className="mt-auto flex flex-col gap-[8px]">
          <button className="flex items-center gap-[12px] px-[12px] h-[42px] hover:bg-[#F6F6F6] rounded-[12px] transition-all text-[#5E5E5E]/80 mb-[8px]">
            <Settings className="w-[20px] h-[20px]" />
            <span className="text-[16px] tracking-[-0.64px] font-medium">Settings</span>
          </button>
          
          <div className="bg-[#F0F0F0] p-[12px] rounded-[20px] h-[80px] flex items-center gap-[12px]">
            <div className="w-[56px] h-[56px] rounded-full bg-[#DADADA] overflow-hidden flex-shrink-0">
               <div className="w-full h-full bg-gradient-to-br from-[#FF5623] to-[#e56820] opacity-80" />
            </div>
            <div className="flex flex-col text-left min-w-0">
              <span className="text-[16px] font-bold tracking-[-0.64px] text-[#303030] truncate leading-tight">
                Delhi Public School
              </span>
              <span className="text-[14px] text-[#5E5E5E] truncate leading-tight mt-[4px]">
                Bokaro Steel City
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col gap-[11px] min-w-0">
        {/* Top Bar */}
        <header className="h-[56px] bg-white/75 backdrop-blur-md rounded-[16px] flex items-center px-[24px] pr-[12px] gap-[10px] sticky top-[12px] z-50 shadow-subtle border border-white/20">
          <button 
            onClick={() => window.history.back()}
            className="w-[40px] h-[40px] bg-white rounded-full flex items-center justify-center shadow-subtle hover:bg-[#F6F6F6] transition-all"
          >
            <ArrowLeft className="w-[24px] h-[24px] text-[#303030]" />
          </button>
          
          <div className="flex-1 flex items-center gap-[8px]">
             <FileText className="w-[20px] h-[20px] text-[#A9A9A9]" />
            <span className="text-[16px] font-bold text-[#A9A9A9] tracking-[-0.64px]">
              {location === "/" ? "Home" : location.slice(1).charAt(0).toUpperCase() + location.slice(2)}
            </span>
          </div>

          <button className="w-[36px] h-[36px] bg-[#F6F6F6] rounded-full flex items-center justify-center relative">
            <Bell className="w-[24px] h-[24px] text-[#303030]" />
            <div className="absolute top-[1px] right-[2px] w-[8px] h-[8px] bg-[#FF5623] rounded-full border border-white" />
          </button>

          <div className="flex items-center gap-[8px] h-[44px] px-[12px] pl-[12px] hover:bg-[#F6F6F6] rounded-[12px] transition-all cursor-pointer">
            <div className="w-[32px] h-[32px] rounded-full bg-[#DADADA] border border-[#F6F6F6]" />
            <span className="text-[16px] font-bold text-[#303030] tracking-[-0.64px]">
              John Doe
            </span>
            <ChevronDown className="w-[20px] h-[20px] text-[#303030]" />
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 bg-white rounded-[32px] min-h-0 overflow-auto shadow-subtle relative p-[32px] pt-[24px]">
          {/* Subtle Grid Background Pattern */}
          <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
               style={{ backgroundImage: 'radial-gradient(#303030 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
          
          <div className="relative z-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
