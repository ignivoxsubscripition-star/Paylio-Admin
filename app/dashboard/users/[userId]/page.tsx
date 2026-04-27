"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Search,
  Filter,
  ArrowUpRight,
  ArrowDownLeft,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

// ── Types ──────────────────────────────────────────────────────────────────
interface Transaction {
  state: "send" | "receive";
  id: string;
  amount: string;
  status: "Paid" | "Failed";
  date: string;
  method: string;
  fees: string;
}

// ── Mock Data ──────────────────────────────────────────────────────────────
const mockTransactions: Transaction[] = [
  { state: "send",    id: "567492309543", amount: "₹4,560", status: "Paid",   date: "12/05/2026", method: "Wallet", fees: "₹300" },
  { state: "send",    id: "567492309543", amount: "₹4,560", status: "Failed", date: "12/05/2026", method: "Wallet", fees: "₹300" },
  { state: "receive", id: "567492309543", amount: "₹4,560", status: "Paid",   date: "12/05/2026", method: "Wallet", fees: "₹300" },
  { state: "send",    id: "567492309543", amount: "₹4,560", status: "Paid",   date: "12/05/2026", method: "Wallet", fees: "₹300" },
  { state: "send",    id: "567492309543", amount: "₹4,560", status: "Paid",   date: "12/05/2026", method: "Wallet", fees: "₹300" },
  { state: "send",    id: "567492309543", amount: "₹4,560", status: "Paid",   date: "12/05/2026", method: "Wallet", fees: "₹300" },
  { state: "send",    id: "567492309543", amount: "₹4,560", status: "Paid",   date: "12/05/2026", method: "Wallet", fees: "₹300" },
];

// ── State Icon ─────────────────────────────────────────────────────────────
function StateIcon({ state, status }: { state: "send" | "receive"; status: "Paid" | "Failed" }) {
  const isReceive = state === "receive";
  const isFailed = status === "Failed";

  const bgColor = isFailed
    ? "bg-[#FEE2E2]"
    : isReceive
    ? "bg-[#E6F8F0]"
    : "bg-[#E6F8F0]";

  const iconColor = isFailed
    ? "text-[#EF4444]"
    : "text-[#10B981]";

  return (
    <div
      className={`h-9 w-9 rounded-lg ${bgColor} flex items-center justify-center`}
    >
      {isReceive ? (
        <ArrowDownLeft className={`h-5 w-5 ${iconColor}`} />
      ) : (
        <ArrowUpRight className={`h-5 w-5 ${iconColor}`} />
      )}
    </div>
  );
}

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
        <span className="px-1 text-slate-400 text-[13px] font-bold">...</span>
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
export default function UserTransactionsPage() {
  const { userId } = useParams<{ userId: string }>();
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const displayId = `#${userId}`;

  const filtered = mockTransactions.filter(
    (tx) =>
      tx.id.includes(search) ||
      tx.status.toLowerCase().includes(search.toLowerCase())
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
          {/* Back + ID */}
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
          <h2 className="text-[20px] font-bold text-[#1E293B]">Transactions</h2>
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
                {["State", "Transactions ID", "Amount", "Status", "Date", "Method", "Fees"].map(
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
              {filtered.map((tx, i) => (
                <tr
                  key={i}
                  className="hover:bg-slate-50/60 transition-colors cursor-pointer"
                >
                  <td className="px-6 py-5">
                    <StateIcon state={tx.state} status={tx.status} />
                  </td>
                  <td className="px-6 py-5 text-[14px] font-bold text-slate-700">
                    {tx.id}
                  </td>
                  <td className="px-6 py-5 text-[14px] font-bold text-slate-800">
                    {tx.amount}
                  </td>
                  <td className="px-6 py-5">
                    <Badge
                      className={
                        tx.status === "Paid"
                          ? "bg-[#E6F8F0] text-[#10B981] hover:bg-[#D1F2E4] border-none font-bold text-[12px] px-3.5 py-1 rounded-full"
                          : "bg-[#FEE2E2] text-[#EF4444] hover:bg-[#FECACA] border-none font-bold text-[12px] px-3.5 py-1 rounded-full"
                      }
                    >
                      {tx.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-5 text-[14px] font-semibold text-slate-500">
                    {tx.date}
                  </td>
                  <td className="px-6 py-5 text-[14px] font-semibold text-slate-700">
                    {tx.method}
                  </td>
                  <td className="px-6 py-5 text-[14px] font-semibold text-slate-700">
                    {tx.fees}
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
