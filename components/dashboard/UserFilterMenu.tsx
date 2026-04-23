"use client";

import * as React from "react";
import { Filter, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function UserFilterMenu() {
  const [open, setOpen] = React.useState(false);
  const menuRef = React.useRef<HTMLDivElement>(null);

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

  const options = ["Today", "Weekly", "Monthly", "Yearly", "Life time"];

  return (
    <div className="relative font-sans">
      <button 
        onClick={() => setOpen(!open)}
        className="text-slate-300 hover:text-slate-500 transition-colors p-1 -m-1"
      >
        <Filter className="h-5 w-5" />
      </button>

      {open && (
        <div 
          ref={menuRef}
          className="absolute right-0 top-8 w-[190px] bg-white rounded-[20px] shadow-2xl shadow-slate-200/50 border border-slate-50 z-50 px-2 pb-2 pt-4 animate-in fade-in zoom-in-95 duration-200"
        >
          <div className="flex justify-end px-2 mb-1">
            <button 
              onClick={() => setOpen(false)}
              className="text-slate-400 hover:text-slate-700 transition-colors"
            >
              <X className="h-5 w-5" strokeWidth={2} />
            </button>
          </div>
          <div className="flex flex-col px-2">
            {options.map((option, index) => (
              <button 
                key={option}
                onClick={() => setOpen(false)}
                className={cn(
                  "text-left py-3.5 text-[15px] text-[#1E293B] hover:text-[#426cb6] font-semibold transition-colors",
                  index !== options.length - 1 ? "border-b border-slate-100/80" : ""
                )}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
