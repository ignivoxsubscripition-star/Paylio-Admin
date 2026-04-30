"use client";

import { useState, useEffect } from "react";
import { 
  Filter,
  Search,
  X
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

interface Complaint {
  complaintId: string;
  userId: string;
  amount: string;
  method: string;
  date: string;
  status: string;
}

const mockComplaints: Complaint[] = Array(7).fill({
  complaintId: "65789412364",
  userId: "56416",
  amount: "₹4,560",
  method: "Wallet",
  date: "12/05/2026",
  status: "Solved",
});

function ComplaintDrawer({
  complaint,
  onClose,
}: {
  complaint: Complaint | null;
  onClose: () => void;
}) {
  const [isSolved, setIsSolved] = useState(true);

  if (!complaint) return null;

  return (
    <>
      {/* Sidebar Overlay */}
      <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] z-[100] transition-opacity">
        {/* Backdrop Click Handler */}
        <div className="absolute inset-0" onClick={onClose} />
        
        {/* Drawer */}
        <div className="absolute right-0 top-0 bottom-0 w-[400px] max-w-[100vw] bg-[#F8FAFC] shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
          {/* Header */}
          <div className="flex items-center justify-between px-6 pt-6 pb-4 flex-shrink-0 bg-[#F8FAFC]">
            <h2 className="text-[18px] font-bold text-slate-700">Complaint</h2>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-800 transition-colors"
            >
              <X className="h-5 w-5" strokeWidth={2.5} />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto px-6 py-2 space-y-5 pb-24">
            
            {/* Top Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 font-sans">
              <div className="grid grid-cols-2 gap-y-4">
                {/* Column 1 */}
                <div>
                  <p className="text-[11px] font-bold text-slate-500 mb-0.5">User ID</p>
                  <p className="text-[14.5px] font-bold text-[#1E293B]">#65943</p>
                </div>
                {/* Column 2 */}
                <div>
                  <p className="text-[11px] font-bold text-slate-500 mb-0.5">Created date</p>
                  <p className="text-[14.5px] font-bold text-[#1E293B]">25/06/2026</p>
                </div>
                
                {/* Column 1 */}
                <div>
                  <p className="text-[11px] font-bold text-slate-500 mb-0.5">Complaint ID</p>
                  <p className="text-[14.5px] font-bold text-[#1E293B]">65943</p>
                </div>
                {/* Column 2 */}
                <div>
                  <p className="text-[11px] font-bold text-slate-500 mb-0.5">Status</p>
                  <p className="text-[14.5px] font-bold text-[#F59E0B]">Pending</p>
                </div>

                {/* Column 1 */}
                <div>
                  <p className="text-[11px] font-bold text-slate-500 mb-0.5">Transactions ID</p>
                  <p className="text-[14.5px] font-bold text-[#1E293B]">54gtu32512878</p>
                </div>
                {/* Column 2 */}
                <div>
                  <p className="text-[11px] font-bold text-slate-500 mb-0.5">Amount</p>
                  <p className="text-[14.5px] font-bold text-[#1E293B]">₹4,560</p>
                </div>
              </div>
            </div>

            {/* Form Fields */}
            <div className="space-y-4">
              <div>
                <label className="block text-[12px] font-bold text-slate-500 mb-1.5">Name</label>
                <div className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-[14px] font-semibold text-[#1E293B] bg-white">
                  Ravi Kumar
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-bold text-slate-500 mb-1.5">E mail</label>
                <div className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-[14px] font-semibold text-[#1E293B] bg-white">
                  ravi@gmail.com
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-bold text-slate-500 mb-1.5">Phone number</label>
                <div className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-[14px] font-semibold text-[#1E293B] bg-white">
                  78451 68951
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-bold text-slate-500 mb-1.5">Description</label>
                <div className="w-full px-5 py-5 rounded-2xl bg-white shadow-sm border border-slate-100 text-[13px] text-slate-500 font-medium leading-relaxed">
                  <p className="mb-4">
                    It looks like something went wrong while processing your payment. This can sometimes happen due to a temporary network issue or a problem with the bank. Don't worry, your money is completely safe and hasn't been deducted.
                  </p>
                  <p>
                    Please try again in a few moments or choose a different payment method. If the issue continues, feel free to reach out to our support team—we're here to help you.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Footer toggle */}
          <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-slate-100 p-6 flex justify-between items-center shadow-[0_-4px_10px_rgba(0,0,0,0.02)]">
            <span className="text-[15px] font-bold text-slate-600">Complaint</span>
            <div className="flex items-center gap-3">
              <span className="text-[14px] font-bold text-slate-700">Solved</span>
              <button
                role="switch"
                aria-checked={isSolved}
                onClick={() => setIsSolved(!isSolved)}
                className={`relative inline-flex h-[26px] w-[46px] flex-shrink-0 items-center rounded-full transition-colors duration-300 focus:outline-none ${
                  isSolved ? "bg-[#426cb6]" : "bg-slate-300"
                }`}
              >
                <span
                  className={`inline-block h-[20px] w-[20px] transform rounded-full bg-white shadow-md transition-transform duration-300 ${
                    isSolved ? "translate-x-[23px]" : "translate-x-[3px]"
                  }`}
                />
              </button>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default function ComplaintsPage() {
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);

  // Prevent scroll when drawer is open
  useEffect(() => {
    if (selectedComplaint) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedComplaint]);

  return (
    <div className="space-y-8 font-sans pb-10">
      <h1 className="text-[32px] font-bold text-[#1E293B] mb-2 tracking-tight">Complaints</h1>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-50 overflow-hidden font-sans mt-4">
        <div className="flex justify-between items-center px-8 py-6">
          <h2 className="text-[20px] font-bold text-[#1E293B]">Complaints</h2>
          <div className="flex items-center gap-3">
            <div className="relative group">
              <Search className="h-4.5 w-4.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#426cb6] transition-colors" />
              <Input
                placeholder="Search"
                className="pl-10 w-[220px] h-10 border-slate-200 bg-white rounded-xl text-sm focus-visible:ring-[#426cb6]/10 font-sans"
              />
            </div>
            <button className="h-10 w-10 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-slate-400 hover:text-[#426cb6] transition-all active:scale-[0.94]">
              <Filter className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#EBF1FA]">
                <th className="px-8 py-5 text-[12.5px] font-bold text-slate-600 tracking-wide">Complaint ID</th>
                <th className="px-8 py-5 text-[12.5px] font-bold text-slate-600 tracking-wide">User ID</th>
                <th className="px-8 py-5 text-[12.5px] font-bold text-slate-600 tracking-wide">Amount</th>
                <th className="px-8 py-5 text-[12.5px] font-bold text-slate-600 tracking-wide">Method</th>
                <th className="px-8 py-5 text-[12.5px] font-bold text-slate-600 tracking-wide">Date</th>
                <th className="px-8 py-5 text-[12.5px] font-bold text-slate-600 tracking-wide">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {mockComplaints.map((complaint, i) => (
                <tr 
                  key={i} 
                  onClick={() => setSelectedComplaint(complaint)}
                  className="hover:bg-slate-50/60 transition-colors cursor-pointer group bg-white"
                >
                  <td className="px-8 py-6 text-[14px] font-semibold text-[#1E293B]">
                    {complaint.complaintId}
                  </td>
                  <td className="px-8 py-6 text-[14px] font-semibold text-[#1E293B]">
                    {complaint.userId}
                  </td>
                  <td className="px-8 py-6 text-[14px] font-semibold text-[#1E293B]">
                    {complaint.amount}
                  </td>
                  <td className="px-8 py-6 text-[14px] font-semibold text-[#1E293B]">
                    {complaint.method}
                  </td>
                  <td className="px-8 py-6 text-[14px] font-semibold text-[#1E293B]">
                    {complaint.date}
                  </td>
                  <td className="px-8 py-6">
                    <Badge className="bg-[#E6F8F0] text-[#10B981] hover:bg-[#D1F2E4] border-none font-bold text-[12px] px-4 py-1 rounded-full">
                      {complaint.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedComplaint && (
        <ComplaintDrawer
          complaint={selectedComplaint}
          onClose={() => setSelectedComplaint(null)}
        />
      )}
    </div>
  );
}
