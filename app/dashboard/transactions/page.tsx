"use client";

import { useState } from "react";
import { 
  Filter,
  Search,
  ChevronDown,
  ArrowDownLeft,
  ArrowUpRight
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";

const chartData = [
  { time: "12:00", value: 500 },
  { time: "01:00", value: 160000 },
  { time: "02:00", value: 140000 },
  { time: "03:00", value: 90000 },
  { time: "04:00", value: 60000 },
  { time: "05:00", value: 40000 },
  { time: "06:00", value: 45000 },
  { time: "07:00", value: 90000 },
  { time: "08:00", value: 20000 },
  { time: "09:00", value: 60000 },
  { time: "10:00", value: 120000 },
  { time: "11:00", value: 170000 },
];

const transactions = [
  { id: "567492309543", userId: "56416", amount: "₹4,560", status: "Paid", date: "12/05/2026", method: "Wallet", type: "up" },
  { id: "567492309543", userId: "56416", amount: "₹4,560", status: "Paid", date: "12/05/2026", method: "Wallet", type: "up" },
  { id: "567492309543", userId: "56416", amount: "₹4,560", status: "Paid", date: "12/05/2026", method: "Wallet", type: "up" },
  { id: "567492309543", userId: "56416", amount: "₹4,560", status: "Paid", date: "12/05/2026", method: "Wallet", type: "up" },
];

export default function TransactionsPage() {
  const [activeTab, setActiveTab] = useState("all");

  return (
    <div className="space-y-8 font-sans">
      <h1 className="text-[32px] font-bold text-[#1E293B] mb-2 tracking-tight">Transactions</h1>

      <div className="flex justify-between items-center mb-6 border-b border-slate-100">
        <div className="flex space-x-8">
          <button 
            onClick={() => setActiveTab("all")}
            className={`pb-3 text-[15px] font-bold transition-colors relative ${activeTab === 'all' ? 'text-[#426cb6]' : 'text-slate-500 hover:text-slate-800'}`}
          >
            All
            {activeTab === 'all' && <div className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-[#426cb6]" />}
          </button>
          <button 
            onClick={() => setActiveTab("completed")}
            className={`pb-3 text-[15px] font-bold transition-colors relative ${activeTab === 'completed' ? 'text-[#426cb6]' : 'text-slate-500 hover:text-slate-800'}`}
          >
            Completed
            {activeTab === 'completed' && <div className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-[#426cb6]" />}
          </button>
          <button 
            onClick={() => setActiveTab("failed")}
            className={`pb-3 text-[15px] font-bold transition-colors relative ${activeTab === 'failed' ? 'text-[#426cb6]' : 'text-slate-500 hover:text-slate-800'}`}
          >
            Failed
            {activeTab === 'failed' && <div className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-[#426cb6]" />}
          </button>
        </div>
        
        <button className="flex items-center space-x-3 bg-white px-6 py-2 border border-slate-100 rounded-full shadow-sm text-[14px] font-bold text-slate-700 hover:bg-slate-50 transition-all active:scale-[0.96] hover:shadow-md mb-2">
          <span>Today</span>
          <ChevronDown className="h-4 w-4 text-slate-400" />
        </button>
      </div>

      <Card className="rounded-2xl border border-slate-100 shadow-sm bg-white p-2 font-sans overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between px-8 pt-6 pb-8">
          <div className="flex flex-col space-y-1">
            <div className="flex items-center space-x-2">
              <span className="text-[16px] font-semibold text-slate-500">Transactions</span>
              <span className="text-[18px] font-extrabold text-[#1E293B]">2.3L</span>
            </div>
            <span className="text-[12px] font-bold text-slate-400">Today</span>
          </div>
          <Badge className="bg-[#E6F8F0] text-[#10B981] hover:bg-[#D1F2E4] border-none font-bold text-[12px] px-3 py-1 rounded-full whitespace-nowrap">
            ↑ 36.8%
          </Badge>
        </CardHeader>
        <CardContent className="h-[280px] p-0 pr-8 pl-8">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 0, right: 0, left: 10, bottom: 20 }}>
              <defs>
                <linearGradient id="colorTxValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#426cb6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#426cb6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={true} horizontal={true} stroke="#F1F5F9" />
              <XAxis
                dataKey="time"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: "#94a3b8", fontWeight: 600 }}
                dy={15}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                width={50}
                tick={{ fontSize: 11, fill: "#94a3b8", fontWeight: 600 }}
                tickFormatter={(value) => `₹ ${value >= 100000 ? value / 100000 + 'L' : value >= 1000 ? value / 1000 + 'K' : value}`}
              />
              <Tooltip
                contentStyle={{ 
                  borderRadius: '16px', 
                  border: 'none', 
                  boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                  padding: '12px 16px',
                  fontFamily: 'inherit'
                }}
                itemStyle={{ color: '#426cb6', fontWeight: 600 }}
                cursor={{ stroke: '#426cb6', strokeWidth: 1, strokeDasharray: '4 4' }}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                formatter={(value: any) => [`₹ ${value.toLocaleString()}`, 'Transactions']}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#426cb6"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorTxValue)"
                activeDot={{ r: 6, fill: "#426cb6", stroke: "#fff", strokeWidth: 3 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-[#FFF9F3] border border-[#DEBE9C]/30 rounded-2xl shadow-sm relative p-0 overflow-hidden font-sans flex flex-col justify-between">
          <CardContent className="p-6 h-full flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-6">
                <p className="text-[13px] font-bold text-slate-500 uppercase tracking-wider">Alert</p>
                <div className="h-6 w-6 bg-[#FEE2E2] rounded-full flex items-center justify-center text-[#EF4444] text-[12px] font-bold shadow-sm">
                  3
                </div>
              </div>
              <div className="flex items-center space-x-4 mb-8">
                <div className="h-[60px] w-[60px] rounded-full bg-[#FFDFB9] flex items-center justify-center flex-shrink-0 shadow-inner">
                   <div className="h-8 w-8 bg-[#D98A2F] rounded-lg relative flex items-center justify-center shadow-sm">
                      <span className="text-white text-[18px] font-extrabold">!</span>
                   </div>
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-[15px] font-bold text-[#1E293B]">Payment failed</h3>
                  <div className="flex items-center gap-2 text-[12px] font-bold">
                    <span className="text-slate-400">₹4,560 failed</span>
                    <span className="text-slate-300">24/06/2026</span>
                  </div>
                </div>
              </div>
            </div>
            <Button className="w-full h-11 bg-[#426cb6] hover:bg-[#345899] text-white rounded-xl text-[14px] font-bold shadow-sm transition-all active:scale-[0.98] border-none font-sans">
              Details
            </Button>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border border-slate-100 shadow-sm bg-white overflow-visible group font-sans flex flex-col">
          <CardContent className="p-6 h-full">
            <div className="flex justify-between items-start mb-6">
              <p className="text-[13px] font-bold text-slate-400 uppercase tracking-wider">Received</p>
              <button className="text-slate-300 hover:text-[#426cb6] transition-colors">
                 <Filter className="h-5 w-5" />
              </button>
            </div>
            <div className="flex items-center space-x-5 mt-2">
              <div className="h-16 w-16 rounded-full bg-[#EBF1FA] flex items-center justify-center">
                <ArrowDownLeft className="h-7 w-7 text-[#426cb6]" strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-[12px] text-slate-400 font-bold leading-none mb-1.5 uppercase tracking-wide">Transactions</p>
                <p className="text-[32px] font-extrabold text-[#1E293B] leading-none">453</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border border-slate-100 shadow-sm bg-white overflow-visible group font-sans flex flex-col">
          <CardContent className="p-6 h-full">
            <div className="flex justify-between items-start mb-6">
              <p className="text-[13px] font-bold text-slate-400 uppercase tracking-wider">Sent</p>
              <button className="text-slate-300 hover:text-[#426cb6] transition-colors">
                 <Filter className="h-5 w-5" />
              </button>
            </div>
            <div className="flex items-center space-x-5 mt-2">
              <div className="h-16 w-16 rounded-full bg-[#EBF1FA] flex items-center justify-center">
                <ArrowUpRight className="h-7 w-7 text-[#426cb6]" strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-[12px] text-slate-400 font-bold leading-none mb-1.5 uppercase tracking-wide">Transactions</p>
                <p className="text-[32px] font-extrabold text-[#1E293B] leading-none">26</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-50 overflow-hidden font-sans mt-4">
        <div className="flex justify-between items-center px-6 py-5 border-b border-slate-100">
          <h2 className="text-[20px] font-bold text-[#1E293B]">Transactions</h2>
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
              <tr className="bg-[#F8FAFC]">
                <th className="px-6 py-4 text-[12.5px] font-bold text-slate-400 uppercase tracking-wider">State</th>
                <th className="px-6 py-4 text-[12.5px] font-bold text-slate-400 uppercase tracking-wider">Transactions ID</th>
                <th className="px-6 py-4 text-[12.5px] font-bold text-slate-400 uppercase tracking-wider">User ID</th>
                <th className="px-6 py-4 text-[12.5px] font-bold text-slate-400 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-[12.5px] font-bold text-slate-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-[12.5px] font-bold text-slate-400 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-[12.5px] font-bold text-slate-400 uppercase tracking-wider">Method</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {transactions.map((tx, i) => (
                <tr key={i} className="hover:bg-slate-50/60 transition-colors cursor-pointer group">
                  <td className="px-6 py-4">
                    <div className="h-8 w-8 rounded-full bg-[#E6F8F0] flex items-center justify-center">
                      <ArrowUpRight className="h-4 w-4 text-[#10B981]" strokeWidth={2.5} />
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[14px] font-bold text-[#1E293B]">
                    {tx.id}
                  </td>
                  <td className="px-6 py-4 text-[14px] font-semibold text-slate-600">
                    {tx.userId}
                  </td>
                  <td className="px-6 py-4 text-[14px] font-bold text-[#1E293B]">
                    {tx.amount}
                  </td>
                  <td className="px-6 py-4">
                    <Badge className="bg-[#E6F8F0] text-[#10B981] hover:bg-[#D1F2E4] border-none font-bold text-[12px] px-3.5 py-1 rounded-full">
                      {tx.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-[14px] font-semibold text-slate-600">
                    {tx.date}
                  </td>
                  <td className="px-6 py-4 text-[14px] font-bold text-[#1E293B]">
                    {tx.method}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
