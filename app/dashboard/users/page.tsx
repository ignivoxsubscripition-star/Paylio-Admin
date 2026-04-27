"use client";

import { useState, useEffect } from "react";
import {
  Users2,
  ClipboardList,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  X,
  Pencil,
  Eye,
  Download,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { UserFilterMenu } from "@/components/dashboard/UserFilterMenu";
import { useRouter } from "next/navigation";

// ── Types ──────────────────────────────────────────────────────────────────
interface User {
  id: string;
  name: string;
  status: "Active" | "Blocked";
  kyc: "Completed" | "Pending";
  earned: string;
  invoice: number;
  walletBalance: string;
  email: string;
  phone: string;
  gstin: string;
  lifetimeEarning: string;
  createdDate: string;
  avatarUrl?: string;
}

// ── Mock Data ──────────────────────────────────────────────────────────────
const mockUsers: User[] = Array.from({ length: 8 }, (_, i) => ({
  id: "#54631",
  name: "Ravi Kumar",
  status: i === 2 ? "Blocked" : "Active",
  kyc: i === 1 ? "Pending" : "Completed",
  earned: "₹4,560",
  invoice: 46,
  walletBalance: "₹8,649",
  email: "ravi@gmail.com",
  phone: "78451 68951",
  gstin: "78451 68951",
  lifetimeEarning: "₹8,649",
  createdDate: "25/06/2026",
  avatarUrl: undefined,
}));

// ── Pagination Component ───────────────────────────────────────────────────
function Pagination({
  page,
  onChange,
}: {
  page: number;
  onChange: (p: number) => void;
}) {
  return (
    <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100">
      <div className="flex items-center gap-1">
        {[1, 2, 3].map((p) => (
          <button
            key={p}
            onClick={() => onChange(p)}
            className={`h-8 w-8 rounded-lg text-[13px] font-bold transition-all ${
              page === p
                ? "bg-[#426cb6] text-white shadow-sm"
                : "text-slate-500 hover:bg-slate-100"
            }`}
          >
            {p}
          </button>
        ))}
        <span className="px-1 text-slate-400 text-[13px] font-bold">......</span>
        {[39, 40, 41].map((p) => (
          <button
            key={p}
            onClick={() => onChange(p)}
            className="h-8 w-8 rounded-lg text-[13px] font-bold text-slate-500 hover:bg-slate-100 transition-all"
          >
            {p}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 text-[13px] font-bold text-slate-600 hover:bg-slate-50 transition-all">
          <ChevronLeft className="h-4 w-4" /> Previous
        </button>
        <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 text-[13px] font-bold text-slate-600 hover:bg-slate-50 transition-all">
          Next <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

// ── User Detail Drawer ─────────────────────────────────────────────────────
function UserDetailDrawer({
  user,
  onClose,
}: {
  user: User | null;
  onClose: () => void;
}) {
  const router = useRouter();
  const [accountActive, setAccountActive] = useState(true);

  if (!user) return null;

  return (
    <>
      {/* Sidebar Overlay */}
      <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] z-[100] transition-opacity">
        {/* Backdrop Click Handler */}
        <div className="absolute inset-0" onClick={onClose} />
        
        {/* Drawer */}
        <div className="absolute right-0 top-0 bottom-0 w-[360px] max-w-[100vw] bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
          {/* Header */}
          <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-slate-100 flex-shrink-0 bg-white">
            <button className="text-slate-500 hover:text-slate-800 transition-colors">
              <Pencil className="h-5 w-5" />
            </button>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-800 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {/* User ID + Date */}
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">
                User ID
              </p>
              <p className="text-[18px] font-extrabold text-[#1E293B]">
                #65943
              </p>
            </div>
            <div className="text-right">
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">
                Created date
              </p>
              <p className="text-[15px] font-bold text-[#1E293B]">
                {user.createdDate}
              </p>
            </div>
          </div>

          {/* Avatar */}
          <div className="flex justify-center">
            <div className="h-20 w-20 rounded-full bg-slate-200 overflow-hidden ring-4 ring-slate-100">
              {user.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-slate-300 to-slate-400">
                  <Users2 className="h-9 w-9 text-white" />
                </div>
              )}
            </div>
          </div>

          {/* Fields */}
          {[
            { label: "Name", value: user.name },
            { label: "E mail", value: user.email },
            { label: "Phone number", value: user.phone },
            { label: "GSTIN", value: user.gstin },
          ].map((field) => (
            <div key={field.label}>
              <label className="block text-[12px] font-bold text-slate-500 mb-1.5">
                {field.label}
              </label>
              <div className="w-full px-4 py-3 rounded-xl border border-slate-200 text-[14px] font-semibold text-[#1E293B] bg-white">
                {field.value}
              </div>
            </div>
          ))}

          {/* Account Status */}
          <div className="flex items-center justify-between py-3 border-b border-slate-100">
            <span className="text-[14px] font-bold text-[#1E293B]">
              Account status
            </span>
            <div className="flex items-center gap-3">
              <span className="text-[14px] font-bold text-slate-600">
                {accountActive ? "Active" : "Inactive"}
              </span>
              {/* Toggle pill — inline-flex+items-center ensures thumb is perfectly centred */}
              <button
                role="switch"
                aria-checked={accountActive}
                onClick={() => setAccountActive(!accountActive)}
                className={`relative inline-flex h-[26px] w-[46px] flex-shrink-0 items-center rounded-full transition-colors duration-300 focus:outline-none ${
                  accountActive ? "bg-[#426cb6]" : "bg-slate-300"
                }`}
              >
                <span
                  className={`inline-block h-[20px] w-[20px] transform rounded-full bg-white shadow-md transition-transform duration-300 ${
                    accountActive ? "translate-x-[23px]" : "translate-x-[3px]"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* KYC Status */}
          <div className="flex items-center justify-between py-3 border-b border-slate-100">
            <span className="text-[14px] font-bold text-[#1E293B]">
              KYC status
            </span>
            <span className="text-[14px] font-bold text-emerald-500">
              {user.kyc === "Completed" ? "Competed" : user.kyc}
            </span>
          </div>

          {/* Lifetime earning */}
          <div className="flex items-center justify-between py-3 border-b border-slate-100">
            <span className="text-[14px] font-bold text-[#1E293B]">
              Lifetime earning
            </span>
            <span className="text-[14px] font-bold text-[#1E293B]">
              {user.lifetimeEarning}
            </span>
          </div>

          {/* Wallet balance */}
          <div className="flex items-center justify-between py-3 border-b border-slate-100">
            <span className="text-[14px] font-bold text-[#1E293B]">
              Wallet balance
            </span>
            <span className="text-[14px] font-bold text-[#1E293B]">
              {user.walletBalance}
            </span>
          </div>

          {/* Documents */}
          <div className="rounded-2xl border border-slate-100 overflow-hidden">
            <div className="px-5 pt-5 pb-4">
              <p className="text-[16px] font-extrabold text-[#1E293B] mb-4">
                Documents
              </p>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">
                PAN card
              </p>
              <div className="flex items-center gap-0 divide-x divide-slate-200">
                <button className="flex items-center gap-2 text-[13px] font-bold text-[#426cb6] hover:text-[#345899] transition-colors pr-5">
                  <Eye className="h-4 w-4 flex-shrink-0" />
                  View PAN
                </button>
                <button className="flex items-center gap-2 text-[13px] font-bold text-[#426cb6] hover:text-[#345899] transition-colors pl-5">
                  <Download className="h-4 w-4 flex-shrink-0" />
                  Download PAN
                </button>
              </div>
            </div>
          </div>

          {/* Action Links */}
          <div className="border border-slate-100 rounded-2xl overflow-hidden">
            <div className="grid grid-cols-2 divide-x divide-slate-100">
              <button
                onClick={() => {
                  onClose();
                  router.push("/dashboard/users/54631");
                }}
                className="py-4 text-[13px] font-bold text-[#426cb6] hover:bg-[#F0F4FF] transition-colors text-center"
              >
                View all transactions
              </button>
              <button className="py-4 text-[13px] font-bold text-[#426cb6] hover:bg-[#F0F4FF] transition-colors text-center">
                View invoice
              </button>
            </div>
            <div className="border-t border-slate-100">
              <button
                onClick={() => {
                  onClose();
                  router.push("/dashboard/users/54631/clients");
                }}
                className="w-full py-4 text-[13px] font-bold text-[#426cb6] hover:bg-[#F0F4FF] transition-colors text-center"
              >
                View client
              </button>
            </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────
export default function UsersPage() {
  const [page, setPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [search, setSearch] = useState("");

  // Prevent scroll when drawer is open
  useEffect(() => {
    if (selectedUser) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedUser]);

  const filtered = mockUsers.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 font-sans">
      {/* Page Title */}
      <h1 className="text-[32px] font-bold text-[#1E293B] tracking-tight">
        Users
      </h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Active Users */}
        <Card className="rounded-2xl border-none shadow-sm bg-white font-sans">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-5">
              <p className="text-[13px] font-bold text-slate-400 uppercase tracking-wider">
                User
              </p>
              <UserFilterMenu />
            </div>
            <div className="flex items-center space-x-4">
              <div className="h-14 w-14 rounded-2xl bg-[#F0F4FF] flex items-center justify-center flex-shrink-0">
                <Users2 className="h-7 w-7 text-[#426cb6]" />
              </div>
              <div>
                <p className="text-[13px] text-slate-400 font-bold leading-none mb-1">
                  Active users
                </p>
                <p className="text-[28px] font-bold text-[#1E293B] leading-none">
                  4.2K
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* New Sign Ups */}
        <Card className="rounded-2xl border-none shadow-sm bg-white font-sans">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-5">
              <p className="text-[13px] font-bold text-slate-400 uppercase tracking-wider">
                User
              </p>
              <UserFilterMenu />
            </div>
            <div className="flex items-center space-x-4">
              <div className="h-14 w-14 rounded-2xl bg-[#F0F4FF] flex items-center justify-center flex-shrink-0">
                <Users2 className="h-7 w-7 text-[#426cb6]" />
              </div>
              <div>
                <p className="text-[13px] text-slate-400 font-bold leading-none mb-1">
                  New sign up
                </p>
                <p className="text-[28px] font-bold text-[#1E293B] leading-none">
                  56
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* KYC Pending */}
        <Card className="rounded-2xl border-none shadow-sm bg-white font-sans">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-5">
              <p className="text-[13px] font-bold text-slate-400 uppercase tracking-wider">
                KYC
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="h-14 w-14 rounded-2xl bg-[#F0F4FF] flex items-center justify-center flex-shrink-0">
                <ClipboardList className="h-7 w-7 text-[#426cb6]" />
              </div>
              <div>
                <p className="text-[13px] text-slate-400 font-bold leading-none mb-1">
                  KYC pending user
                </p>
                <p className="text-[28px] font-bold text-[#1E293B] leading-none">
                  47
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* User List Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-50 overflow-hidden">
        {/* Table Header */}
        <div className="flex justify-between items-center px-6 py-5 border-b border-slate-100">
          <h2 className="text-[20px] font-bold text-[#1E293B]">User list</h2>
          <div className="flex items-center gap-3">
            <div className="relative group">
              <Search className="h-4.5 w-4.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#426cb6] transition-colors" />
              <Input
                placeholder="Search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 w-[220px] h-10 border-slate-200 bg-white rounded-xl text-sm focus-visible:ring-[#426cb6]/10 font-sans"
              />
            </div>
            <button className="h-10 w-10 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-slate-400 hover:text-[#426cb6] transition-all active:scale-[0.94]">
              <Filter className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#F8FAFC]">
                {["User ID", "Name", "Status", "KYC", "Earned", "Invoice", "Wallet balance"].map(
                  (col) => (
                    <th
                      key={col}
                      className="px-6 py-4 text-[12.5px] font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap"
                    >
                      {col}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((user, i) => (
                <tr
                  key={i}
                  onClick={() => setSelectedUser(user)}
                  className="hover:bg-slate-50/60 transition-colors cursor-pointer group"
                >
                  <td className="px-6 py-4 text-[14px] font-bold text-slate-600">
                    {user.id}
                  </td>
                  <td className="px-6 py-4 text-[14px] font-semibold text-[#1E293B]">
                    {user.name}
                  </td>
                  <td className="px-6 py-4">
                    <Badge
                      className={
                        user.status === "Active"
                          ? "bg-[#E6F8F0] text-[#10B981] hover:bg-[#D1F2E4] border-none font-bold text-[12px] px-3.5 py-1 rounded-full"
                          : "bg-[#FEE2E2] text-[#EF4444] hover:bg-[#FECACA] border-none font-bold text-[12px] px-3.5 py-1 rounded-full"
                      }
                    >
                      {user.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <Badge
                      className={
                        user.kyc === "Completed"
                          ? "bg-[#E6F8F0] text-[#10B981] hover:bg-[#D1F2E4] border-none font-bold text-[12px] px-3.5 py-1 rounded-full"
                          : "bg-[#FFF8E7] text-[#F59E0B] hover:bg-[#FEF3C7] border-none font-bold text-[12px] px-3.5 py-1 rounded-full"
                      }
                    >
                      {user.kyc}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-[14px] font-semibold text-slate-700">
                    {user.earned}
                  </td>
                  <td className="px-6 py-4 text-[14px] font-semibold text-slate-700">
                    {user.invoice}
                  </td>
                  <td className="px-6 py-4 text-[14px] font-semibold text-slate-700">
                    {user.walletBalance}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <Pagination page={page} onChange={setPage} />
      </div>

      {/* User Detail Drawer */}
      {selectedUser && (
        <UserDetailDrawer
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
        />
      )}
    </div>
  );
}
