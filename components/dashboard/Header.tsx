"use client";

import { Bell, X, User } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import * as React from "react";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = React.useState(false);
  const menuRef = React.useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  return (
    <header className="h-20 flex items-center justify-between px-10 lg:px-14 bg-white border-b border-slate-50 sticky top-0 z-40 font-sans">
      <h1 className="text-[24px] font-bold text-[#1E293B] tracking-tight">
        Paylio Admin
      </h1>

      <div className="flex items-center space-x-4 relative">
        <button className="relative p-2 h-10 w-10 flex items-center justify-center rounded-xl text-[#1E293B] border border-slate-50 hover:bg-slate-50 transition-all hover:border-slate-100 active:scale-95">
          <Bell className="h-6 w-6" />
          <span className="absolute top-[8px] right-[8px] h-2.5 w-2.5 rounded-full bg-red-500 border-2 border-white ring-1 ring-red-100" />
        </button>

        {/* Profile Control */}
        <div className="relative">
          <button 
            onClick={() => setOpen(!open)}
            className="flex items-center gap-4 cursor-pointer group outline-none bg-transparent border-none p-0 h-auto"
          >
            <Avatar className="h-10 w-10 border-2 border-slate-100 ring-4 ring-slate-50 group-hover:ring-[#426cb6]/10 transition-all shadow-sm">
              <AvatarFallback className="bg-slate-50 text-[#1E293B]">
                <User className="h-6 w-6" strokeWidth={2.2} />
              </AvatarFallback>
            </Avatar>
          </button>

          {/* Simple Custom Dropdown Control */}
          {open && (
            <div 
              ref={menuRef}
              className={cn(
                "absolute right-0 top-[60px] w-[260px] p-6 rounded-[24px] border border-slate-100/60 bg-white shadow-2xl shadow-slate-300/50 z-[100] animate-in fade-in zoom-in-95 duration-200"
              )}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-full flex justify-end mb-0">
                   <button 
                     onClick={() => setOpen(false)}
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
  );
}
