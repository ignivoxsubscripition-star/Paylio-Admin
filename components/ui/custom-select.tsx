"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function CustomSelect({ 
  options, 
  value, 
  onChange,
  className = ""
}: { 
  options: string[], 
  value: string, 
  onChange: (val: string) => void,
  className?: string
}) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="relative">
      <button 
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full px-4 py-3 rounded-xl border border-slate-200 text-[14px] font-semibold text-[#1E293B] bg-white focus:outline-none focus:ring-2 focus:ring-[#426cb6]/20 flex justify-between items-center transition-all ${className}`}
      >
        <span>{value}</span>
        <ChevronDown className={`h-4.5 w-4.5 text-slate-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
      </button>
      
      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-lg z-50 overflow-hidden py-1 animate-in fade-in slide-in-from-top-2 duration-200">
            {options.map((opt) => (
              <button
                key={opt}
                type="button"
                className={`w-full text-left px-4 py-2.5 text-[14px] font-semibold transition-colors ${
                  value === opt 
                    ? "bg-[#EBF1FA] text-[#426cb6]" 
                    : "text-[#1E293B] hover:bg-slate-50"
                }`}
                onClick={() => {
                  onChange(opt);
                  setIsOpen(false);
                }}
              >
                {opt}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
