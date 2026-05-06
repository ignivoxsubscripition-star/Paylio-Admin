"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CustomSelect } from "@/components/ui/custom-select";
import { User } from "@/types";

export function UserDrawer({
  isOpen,
  onClose,
  userToEdit,
}: {
  isOpen: boolean;
  onClose: () => void;
  userToEdit: User | null; // null means "Add new", otherwise "Edit"
}) {
  const isEditing = !!userToEdit;
  const [role, setRole] = useState("Admin");

  useEffect(() => {
    if (userToEdit) {
      setRole(userToEdit.role || "Admin");
    } else {
      setRole("Admin");
    }
  }, [userToEdit, isOpen]);

  if (!isOpen) return null;

  return (
    <>
      {/* Sidebar Overlay */}
      <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] z-[100] transition-opacity">
        {/* Backdrop Click Handler */}
        <div className="absolute inset-0" onClick={onClose} />
        
        {/* Drawer */}
        <div className="absolute right-0 top-0 bottom-0 w-[420px] max-w-[100vw] bg-[#F8FAFC] shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
          {/* Header */}
          <div className="flex items-center justify-between px-8 pt-8 pb-6 flex-shrink-0 bg-[#F8FAFC]">
            <h2 className="text-[20px] font-bold text-slate-700">
              {isEditing ? "Edit user" : "Add new user"}
            </h2>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-800 transition-colors"
            >
              <X className="h-6 w-6" strokeWidth={2} />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto px-8 py-2 space-y-6 pb-32">
            
            {/* Form Fields */}
            <div>
              <label className="block text-[13px] font-bold text-slate-600 mb-2">Name</label>
              <input 
                type="text" 
                defaultValue={isEditing ? userToEdit.name : ""}
                placeholder="Name"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-[14.5px] font-semibold text-[#1E293B] bg-white focus:outline-none focus:ring-2 focus:ring-[#426cb6]/20 transition-all"
              />
            </div>

            <div>
              <label className="block text-[13px] font-bold text-slate-600 mb-2">E mail</label>
              <input 
                type="email" 
                defaultValue={isEditing ? "ravi@gmail.com" : ""}
                placeholder="Email address"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-[14.5px] font-semibold text-[#1E293B] bg-white focus:outline-none focus:ring-2 focus:ring-[#426cb6]/20 transition-all"
              />
            </div>

            <div>
              <label className="block text-[13px] font-bold text-slate-600 mb-2">Password</label>
              <input 
                type="password" 
                defaultValue={isEditing ? "password123" : ""}
                placeholder="Password"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-[14.5px] font-semibold text-[#1E293B] bg-white focus:outline-none focus:ring-2 focus:ring-[#426cb6]/20 transition-all"
              />
            </div>

            <div>
              <label className="block text-[13px] font-bold text-slate-600 mb-2">Role</label>
              <CustomSelect 
                options={["Admin", "Editor", "Viewer"]} 
                value={role} 
                onChange={setRole} 
              />
            </div>

          </div>

          {/* Footer Actions */}
          <div className="absolute bottom-0 left-0 right-0 bg-[#F8FAFC] p-8 flex flex-col gap-3">
            {isEditing ? (
              <>
                <Button className="w-full h-12 bg-[#426cb6] hover:bg-[#345899] text-white rounded-xl text-[15px] font-bold shadow-sm transition-all active:scale-[0.98] border-none">
                  Save
                </Button>
                <Button variant="outline" className="w-full h-12 bg-transparent hover:bg-red-50 text-[#EF4444] border border-[#EF4444]/30 hover:border-[#EF4444] rounded-xl text-[15px] font-bold shadow-sm transition-all active:scale-[0.98]">
                  Delete user
                </Button>
              </>
            ) : (
              <Button className="w-full h-12 bg-[#426cb6] hover:bg-[#345899] text-white rounded-xl text-[15px] font-bold shadow-sm transition-all active:scale-[0.98] border-none">
                Add user
              </Button>
            )}
          </div>

        </div>
      </div>
    </>
  );
}
