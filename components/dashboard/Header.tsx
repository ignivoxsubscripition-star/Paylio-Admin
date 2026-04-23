"use client";

import { Bell, X, User, Clock } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import * as React from "react";
import { cn } from "@/lib/utils";

const dummyAlerts = [
  { id: 1, title: "Payment failed", amount: "₹ 2,466", date: "24/06/2026", time: "09:35", type: "failed" },
  { id: 2, title: "Payment failed", amount: "₹ 2,466", date: "24/06/2026", time: "09:35", type: "failed" },
  { id: 3, title: "Payment failed", amount: "₹ 2,466", date: "24/06/2026", time: "09:35", type: "failed" },
];

export function Header() {
  const [openProfile, setOpenProfile] = React.useState(false);
  const [openAlerts, setOpenAlerts] = React.useState(false);
  
  const profileMenuRef = React.useRef<HTMLDivElement>(null);
  const alertsMenuRef = React.useRef<HTMLDivElement>(null);

  // Close menus when clicking outside
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setOpenProfile(false);
      }
      if (alertsMenuRef.current && !alertsMenuRef.current.contains(event.target as Node)) {
        // Only close if we didn't click inside the sidebar
        setOpenAlerts(false);
      }
    }
    if (openProfile || openAlerts) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openProfile, openAlerts]);

  // Prevent scroll when alerts sidebar is open
  React.useEffect(() => {
    if (openAlerts) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [openAlerts]);

  return (
    <>
      <header className="h-20 flex items-center justify-between px-10 lg:px-14 bg-white border-b border-slate-50 sticky top-0 z-30 font-sans">
        <h1 className="text-[24px] font-bold text-[#1E293B] tracking-tight">
          Paylio Admin
        </h1>

        <div className="flex items-center space-x-4 relative">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setOpenAlerts(true);
            }}
            className="relative p-2 h-10 w-10 flex items-center justify-center rounded-xl text-[#1E293B] border border-slate-50 hover:bg-slate-50 transition-all hover:border-slate-100 active:scale-95"
          >
            <Bell className="h-6 w-6" />
            <span className="absolute top-[8px] right-[8px] h-2.5 w-2.5 rounded-full bg-red-500 border-2 border-white ring-1 ring-red-100" />
          </button>

          {/* Profile Control */}
          <div className="relative">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setOpenProfile(!openProfile);
              }}
              className="flex items-center gap-4 cursor-pointer group outline-none bg-transparent border-none p-0 h-auto"
            >
              <Avatar className="h-10 w-10 border-2 border-slate-100 ring-4 ring-slate-50 group-hover:ring-[#426cb6]/10 transition-all shadow-sm">
                <AvatarFallback className="bg-slate-50 text-[#1E293B]">
                  <User className="h-6 w-6" strokeWidth={2.2} />
                </AvatarFallback>
              </Avatar>
            </button>

            {/* Simple Custom Dropdown Control */}
            {openProfile && (
              <div 
                ref={profileMenuRef}
                className={cn(
                  "absolute right-0 top-[60px] w-[260px] p-6 rounded-[24px] border border-slate-100/60 bg-white shadow-2xl shadow-slate-300/50 z-[100] animate-in fade-in zoom-in-95 duration-200"
                )}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-full flex justify-end mb-0">
                     <button 
                       onClick={() => setOpenProfile(false)}
                       className="p-1 text-slate-300 hover:text-slate-500 transition-colors"
                     >
                       <X className="h-5.5 w-5.5" strokeWidth={2.5} />
                     </button>
                  </div>
                  
                  <div className="pb-6 pt-1">
                    <h3 className="text-[22px] font-extrabold text-[#1E293B] tracking-tight">Razel Ali</h3>
                  </div>

                  <Button 
                    className="w-full h-12 bg-[#C61111] hover:bg-[#A30E0E] text-white rounded-xl text-[16px] font-bold shadow-lg shadow-red-500/20 transition-all active:scale-[0.97] border-none"
                    onClick={() => window.location.href = '/'}
                  >
                    Logout
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Alerts Sidebar Overlay */}
      {openAlerts && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] z-[100] transition-opacity">
          <div 
            ref={alertsMenuRef}
            className="absolute right-0 top-0 bottom-0 w-[420px] max-w-[100vw] bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-300"
          >
            {/* Sidebar Header */}
            <div className="h-24 px-8 flex items-center justify-between border-b border-slate-100 bg-white">
              <h2 className="text-[17px] font-bold text-slate-800">Alert</h2>
              <button 
                onClick={() => setOpenAlerts(false)}
                className="p-2 text-slate-400 hover:text-slate-800 transition-colors rounded-xl hover:bg-slate-50"
              >
                <X className="h-6 w-6" strokeWidth={2} />
              </button>
            </div>

            {/* Alerts List */}
            <div className="flex-1 overflow-y-auto px-8 py-2 space-y-0">
              {dummyAlerts.map((alert, i) => (
                <div key={i} className="flex justify-between items-start py-6 border-b border-slate-100 last:border-0 hover:bg-slate-50/50 transition-colors -mx-4 px-4 rounded-xl">
                  <div className="flex items-start space-x-4">
                    {/* Icon Box */}
                    <div className="h-[52px] w-[52px] rounded-full bg-[#FFDFB9] flex items-center justify-center flex-shrink-0 shadow-inner relative mt-1">
                      <div className="h-[26px] w-[26px] bg-[#D98A2F] rounded-[8px] flex items-center justify-center shadow-sm">
                        <span className="text-white text-[15px] font-extrabold pb-[1px]">!</span>
                      </div>
                    </div>
                    {/* Content */}
                    <div className="space-y-1 pt-1.5">
                      <h3 className="text-[15.5px] font-bold text-slate-800">{alert.title}</h3>
                      <p className="text-[12.5px] font-semibold text-slate-400 tracking-wide">{alert.date}</p>
                    </div>
                  </div>
                  {/* Right Content */}
                  <div className="text-right pt-1.5 space-y-1">
                    <p className="text-[15.5px] font-bold text-slate-800">{alert.amount}</p>
                    <div className="flex items-center justify-end text-[12.5px] font-semibold text-slate-400 tracking-wide">
                      <Clock className="h-3.5 w-3.5 mr-1 text-slate-300" strokeWidth={2.5} />
                      {alert.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Sidebar Footer */}
            <div className="p-8 pb-10 bg-white">
              <Button 
                onClick={() => setOpenAlerts(false)}
                className="w-full h-[52px] bg-[#426cb6] hover:bg-[#345899] text-white rounded-xl text-[16px] font-bold shadow-lg shadow-[#426cb6]/20 transition-all active:scale-[0.98] border-none"
              >
                Clear all
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
