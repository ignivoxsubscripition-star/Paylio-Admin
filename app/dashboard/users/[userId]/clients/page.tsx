"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Search,
  Filter,
} from "lucide-react";
import { Input } from "@/components/ui/input";

// ── Types ──────────────────────────────────────────────────────────────────
interface Client {
  clientId: string;
  clientName: string;
  email: string;
  phone: string;
  spend: string;
  score: number;
}

// ── Mock Data ──────────────────────────────────────────────────────────────
const mockClients: Client[] = Array.from({ length: 7 }, () => ({
  clientId: "5674923095433",
  clientName: "Ravi kumar S",
  email: "ravi@gmail.com",
  phone: "89631 25478",
  spend: "₹300",
  score: 56,
}));

// ── Pagination ─────────────────────────────────────────────────────────────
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

// ── Main Page ──────────────────────────────────────────────────────────────
export default function UserClientsPage() {
  const { userId } = useParams<{ userId: string }>();
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const displayId = `#${userId}`;

  const filtered = mockClients.filter(
    (c) =>
      c.clientName.toLowerCase().includes(search.toLowerCase()) ||
      c.clientId.includes(search) ||
      c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="font-sans">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[13px] font-semibold text-slate-400 mb-8">
        <button
          onClick={() => router.push("/dashboard/users")}
          className="hover:text-[#426cb6] transition-colors"
        >
          Users
        </button>
        <ChevronRight className="h-4 w-4 text-slate-300" />
        <span className="text-[#426cb6]">{displayId}</span>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-50 overflow-hidden">
        {/* Page header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-50">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push("/dashboard/users")}
              className="h-8 w-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:text-[#426cb6] hover:border-[#426cb6] transition-all"
            >
              <ChevronLeft className="h-4.5 w-4.5" />
            </button>
            <span className="text-[22px] font-extrabold text-[#1E293B]">
              {displayId}
            </span>
          </div>
          <span className="text-[18px] font-bold text-[#1E293B]">
            Ravi Kumar
          </span>
        </div>

        {/* Table header */}
        <div className="flex items-center justify-between px-6 py-5">
          <h2 className="text-[20px] font-bold text-[#1E293B]">Clients</h2>
          <div className="flex items-center gap-3">
            <div className="relative group">
              <Search className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#426cb6] transition-colors" />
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
                {["Client Id", "Client name", "E mail", "Phone", "Spend", "Score"].map(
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
              {filtered.map((client, i) => (
                <tr
                  key={i}
                  className="hover:bg-slate-50/60 transition-colors cursor-pointer"
                >
                  <td className="px-6 py-5 text-[14px] font-bold text-slate-600">
                    {client.clientId}
                  </td>
                  <td className="px-6 py-5 text-[14px] font-semibold text-[#1E293B]">
                    {client.clientName}
                  </td>
                  <td className="px-6 py-5 text-[14px] font-semibold text-slate-500">
                    {client.email}
                  </td>
                  <td className="px-6 py-5 text-[14px] font-semibold text-slate-500">
                    {client.phone}
                  </td>
                  <td className="px-6 py-5 text-[14px] font-semibold text-slate-700">
                    {client.spend}
                  </td>
                  <td className="px-6 py-5 text-[14px] font-semibold text-slate-700">
                    {client.score}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <Pagination page={page} onChange={setPage} />
      </div>
    </div>
  );
}
