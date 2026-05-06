"use client";

import { useState, useEffect } from "react";
import { 
  Upload,
  Edit,
  Plus
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CustomSelect } from "@/components/ui/custom-select";
import { UserDrawer } from "@/components/settings/user-drawer";
import { User } from "@/types";

const mockUsers: User[] = Array(4).fill({
  id: "1",
  name: "Ravi Kumar",
  role: "Admin",
  email: "guna@paylio.com",
});

export default function SettingsPage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [userToEdit, setUserToEdit] = useState<User | null>(null);

  // Form states for Settings page
  const [timeZone, setTimeZone] = useState("+5:30");
  const [currency, setCurrency] = useState("INR | Indian rupees");
  const [platformFee, setPlatformFee] = useState("10%");

  // Prevent scroll when drawer is open
  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [drawerOpen]);

  const handleEditUser = (user: User) => {
    setUserToEdit(user);
    setDrawerOpen(true);
  };

  const handleAddUser = () => {
    setUserToEdit(null);
    setDrawerOpen(true);
  };

  return (
    <div className="space-y-8 font-sans pb-16">
      <h1 className="text-[32px] font-bold text-[#1E293B] mb-8 tracking-tight">Settings</h1>

      {/* General Settings Card */}
      <div className="w-full max-w-[420px]">
        <Card className="rounded-2xl border border-slate-100 shadow-sm bg-white overflow-visible">
          <CardContent className="p-8 space-y-8">
            <h2 className="text-[16px] font-bold text-slate-500">General</h2>
            
            {/* Logo Section */}
            <div className="flex flex-col space-y-4">
              <div className="h-16 w-16 rounded-full border border-slate-200 flex items-center justify-center bg-white shadow-sm overflow-hidden">
                <div className="bg-[#EBF1FA] h-full w-full rounded-full flex items-center justify-center p-3">
                  <span className="text-[#426cb6] font-extrabold text-[32px] leading-none italic pr-1">P</span>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-[14px] font-bold text-[#1E293B]">Logo</span>
                <button className="flex items-center space-x-2 px-3 py-1.5 border border-slate-200 rounded-lg text-[12px] font-bold text-slate-500 hover:bg-slate-50 transition-colors">
                  <span>Upload</span>
                  <Upload className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Select Fields */}
            <div className="space-y-6">
              <div>
                <label className="block text-[13px] font-bold text-slate-500 mb-2">Time zone</label>
                <CustomSelect 
                  options={["+5:30", "+0:00 (GMT)", "-5:00 (EST)"]} 
                  value={timeZone} 
                  onChange={setTimeZone} 
                  className="bg-[#F8FAFC]/50"
                />
              </div>

              <div>
                <label className="block text-[13px] font-bold text-slate-500 mb-2">Currency</label>
                <CustomSelect 
                  options={["INR | Indian rupees", "USD | US Dollars", "EUR | Euros"]} 
                  value={currency} 
                  onChange={setCurrency} 
                  className="bg-[#F8FAFC]/50"
                />
              </div>

              <div>
                <label className="block text-[13px] font-bold text-slate-500 mb-2">Platform fee</label>
                <CustomSelect 
                  options={["5%", "10%", "15%"]} 
                  value={platformFee} 
                  onChange={setPlatformFee} 
                  className="bg-[#F8FAFC]/50"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Manage Users Card */}
      <Card className="rounded-2xl border border-slate-100 shadow-sm bg-white overflow-hidden">
        <div className="flex justify-between items-center px-8 py-6">
          <h2 className="text-[20px] font-bold text-slate-600">Manage users</h2>
          <button 
            onClick={handleAddUser}
            className="flex items-center space-x-2 text-[#426cb6] font-bold text-[15px] hover:text-[#345899] transition-colors"
          >
            <Plus className="h-4.5 w-4.5" strokeWidth={2.5} />
            <span>Add new user</span>
          </button>
        </div>

        <div className="px-8 pb-8">
          <div className="overflow-hidden rounded-xl border border-slate-100">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-[#EBF1FA]">
                  <th className="px-6 py-4 text-[12.5px] font-bold text-slate-600 tracking-wide">Name</th>
                  <th className="px-6 py-4 text-[12.5px] font-bold text-slate-600 tracking-wide">Role</th>
                  <th className="px-6 py-4 text-[12.5px] font-bold text-slate-600 tracking-wide">E mail</th>
                  <th className="px-6 py-4 text-[12.5px] font-bold text-slate-600 tracking-wide">Password</th>
                  <th className="px-6 py-4 text-[12.5px] font-bold text-slate-600 tracking-wide">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {mockUsers.map((user, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-5 text-[13.5px] font-semibold text-[#1E293B]">
                      {user.name}
                    </td>
                    <td className="px-6 py-5 text-[13.5px] font-semibold text-[#1E293B]">
                      {user.role}
                    </td>
                    <td className="px-6 py-5 text-[13.5px] font-semibold text-[#1E293B]">
                      {user.email}
                    </td>
                    <td className="px-6 py-5 text-[13.5px] font-semibold text-[#1E293B]">
                      Password
                    </td>
                    <td className="px-6 py-5">
                      <button 
                        onClick={() => handleEditUser(user)}
                        className="flex items-center space-x-2 px-4 py-2 rounded-lg text-[13px] font-bold text-[#426cb6] bg-[#EBF1FA] hover:bg-[#426cb6] hover:text-white transition-all active:scale-95"
                      >
                        <span>Edit</span>
                        <Edit className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Card>

      {/* Policies Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
        {/* Terms & Conditions */}
        <div className="flex flex-col">
          <h2 className="text-[20px] font-bold text-slate-600 px-2 mb-4">Terms & Conditions</h2>
          <Card className="rounded-2xl border border-slate-100 shadow-sm bg-white overflow-hidden flex-1 flex flex-col">
            <CardContent className="p-8 flex-1 flex flex-col justify-between">
              <div className="space-y-4 text-[13.5px] font-medium text-slate-600 leading-relaxed mb-10">
                <p>
                  By using this app, you agree to follow the rules mentioned below. These terms help us keep the platform safe, transparent, and fair for everyone.
                </p>
                <p>
                  You are responsible for the accuracy of the information you provide, including payment details, invoices, and personal data. Any misuse, false information, or fraudulent activity may lead to temporary suspension or permanent account termination.
                </p>
                <p>
                  We may update features, policies, or services from time to time to improve your experience. Continued use of the app means you accept these changes.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-auto">
                <Button className="w-full h-12 bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#1E293B] rounded-xl text-[15px] font-bold transition-all active:scale-[0.98] border-none flex items-center justify-center gap-2">
                  <span>Edit</span>
                  <Edit className="h-4 w-4" />
                </Button>
                <Button className="w-full h-12 bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#1E293B] rounded-xl text-[15px] font-bold transition-all active:scale-[0.98] border-none">
                  Update
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Privacy Policy */}
        <div className="flex flex-col">
          <h2 className="text-[20px] font-bold text-slate-600 px-2 mb-4">Privacy Policy</h2>
          <Card className="rounded-2xl border border-slate-100 shadow-sm bg-white overflow-hidden flex-1 flex flex-col">
            <CardContent className="p-8 flex-1 flex flex-col justify-between">
              <div className="space-y-4 text-[13.5px] font-medium text-slate-600 leading-relaxed mb-10">
                <p>
                  By using this app, you agree to follow the rules mentioned below. These terms help us keep the platform safe, transparent, and fair for everyone.
                </p>
                <p>
                  You are responsible for the accuracy of the information you provide, including payment details, invoices, and personal data. Any misuse, false information, or fraudulent activity may lead to temporary suspension or permanent account termination.
                </p>
                <p>
                  We may update features, policies, or services from time to time to improve your experience. Continued use of the app means you accept these changes.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-auto">
                <Button className="w-full h-12 bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#1E293B] rounded-xl text-[15px] font-bold transition-all active:scale-[0.98] border-none flex items-center justify-center gap-2">
                  <span>Edit</span>
                  <Edit className="h-4 w-4" />
                </Button>
                <Button className="w-full h-12 bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#1E293B] rounded-xl text-[15px] font-bold transition-all active:scale-[0.98] border-none">
                  Update
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <UserDrawer 
        isOpen={drawerOpen} 
        onClose={() => setDrawerOpen(false)} 
        userToEdit={userToEdit}
      />
    </div>
  );
}
