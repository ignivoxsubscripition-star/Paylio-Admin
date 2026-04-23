import { 
  Users2, 
  FileText, 
  AlertCircle,
  TrendingUp,
  Filter,
  Search,
  ChevronDown
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChartCard } from "@/components/dashboard/ChartCard";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UserFilterMenu } from "@/components/dashboard/UserFilterMenu";

const recentTransactions = [
  { id: "567492309543", userId: "56416", amount: "₹4,560", status: "Paid", date: "12/05/2026", method: "Wallet" },
  { id: "567492309543", userId: "56416", amount: "₹4,560", status: "Paid", date: "12/05/2026", method: "Wallet" },
  { id: "567492309543", userId: "56416", amount: "₹4,560", status: "Paid", date: "12/05/2026", method: "Wallet" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8 font-sans">
      {/* Dashboard Title */}
      <h1 className="text-[32px] font-bold text-[#1E293B] mb-2 tracking-tight">Dashboard</h1>

      {/* Tabs and Time Filter (Modern Segmented Button Control) */}
      <div className="flex justify-between items-center mb-6">
        <Tabs defaultValue="collected" className="w-[340px]">
          <TabsList className="bg-white p-1 rounded-2xl h-14 w-full shadow-sm border border-slate-100 flex ring-4 ring-slate-100/30">
            <TabsTrigger 
              value="collected" 
              className="flex-1 data-[state=active]:bg-[#426cb6] data-[state=active]:text-white data-[state=active]:shadow-lg rounded-xl h-full text-[15px] font-bold transition-all duration-300 active:scale-[0.96] border-none"
            >
              Collected
            </TabsTrigger>
            <TabsTrigger 
              value="revenue" 
              className="flex-1 data-[state=active]:bg-[#426cb6] data-[state=active]:text-white data-[state=active]:shadow-lg rounded-xl h-full text-[15px] font-bold transition-all duration-300 active:scale-[0.96] border-none text-slate-500 hover:text-slate-700"
            >
              Revenue
            </TabsTrigger>
          </TabsList>
        </Tabs>
        
        <button className="flex items-center space-x-3 bg-white px-7 py-3.5 border border-slate-100 rounded-2xl shadow-sm text-[15px] font-bold text-slate-700 hover:bg-slate-50 transition-all active:scale-[0.96] hover:shadow-md">
          <span>Today</span>
          <ChevronDown className="h-4.5 w-4.5 text-slate-400" />
        </button>
      </div>

      <ChartCard />

      {/* Metrics Row (Reduced Radius) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="rounded-2xl border-none shadow-sm bg-white overflow-visible group font-sans">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-6">
              <p className="text-[14px] font-bold text-slate-400 uppercase tracking-wider">User</p>
              <UserFilterMenu />
            </div>
            <div className="flex items-center space-x-5">
              <div className="h-14 w-14 rounded-2xl bg-[#F0F4FF] flex items-center justify-center">
                <Users2 className="h-7 w-7 text-[#426cb6]" />
              </div>
              <div>
                <p className="text-[13px] text-slate-400 font-bold leading-none mb-1">Active users</p>
                <p className="text-[28px] font-bold text-[#1E293B] leading-none">4.2K</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-none shadow-sm bg-white overflow-visible group font-sans">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-6">
              <p className="text-[14px] font-bold text-slate-400 uppercase tracking-wider">User</p>
              <UserFilterMenu />
            </div>
            <div className="flex items-center space-x-5">
              <div className="h-14 w-14 rounded-2xl bg-[#F0F4FF] flex items-center justify-center">
                <Users2 className="h-7 w-7 text-[#426cb6]" />
              </div>
              <div>
                <p className="text-[13px] text-slate-400 font-bold leading-none mb-1">New sign up</p>
                <p className="text-[28px] font-bold text-[#1E293B] leading-none">56</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-none shadow-sm bg-white overflow-visible group font-sans">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-6">
              <p className="text-[14px] font-bold text-slate-400 uppercase tracking-wider">Invoice</p>
            </div>
            <div className="flex items-center space-x-5">
              <div className="h-14 w-14 rounded-2xl bg-[#F0F4FF] flex items-center justify-center">
                <FileText className="h-7 w-7 text-[#426cb6]" />
              </div>
              <div>
                <p className="text-[13px] text-slate-400 font-bold leading-none mb-1">Total invoice</p>
                <p className="text-[28px] font-bold text-[#1E293B] leading-none">45.3L</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alert Card Box (Downsized appropriately) */}
      <div className="w-full max-w-[340px] font-sans">
        <Card className="bg-[#FFF9F3] border border-[#DEBE9C]/30 rounded-2xl shadow-xl shadow-slate-200/10 relative p-0 overflow-hidden">
          <CardContent className="p-6">
            <div className="flex justify-between items-center mb-6">
              <p className="text-[14px] font-bold text-slate-400 uppercase tracking-wider">Alert</p>
              <div className="h-6 w-6 bg-[#C61111] rounded-full flex items-center justify-center text-white text-[11px] font-bold shadow-sm">
                3
              </div>
            </div>
            <div className="flex items-center space-x-4 mb-8">
              <div className="h-[70px] w-[70px] rounded-full bg-[#FFDFB9] flex items-center justify-center flex-shrink-0 shadow-inner">
                 <div className="h-10 w-10 bg-[#D98A2F] rounded-lg relative flex items-center justify-center shadow-sm">
                    <span className="text-white text-[20px] font-extrabold">!</span>
                 </div>
              </div>
              <div className="space-y-0.5">
                <h3 className="text-[17px] font-extrabold text-[#1E293B]">Payment failed</h3>
                <div className="flex flex-wrap items-center gap-x-2 text-[13px] text-slate-400 font-bold">
                  <span>₹4,560 failed</span>
                  <span className="text-slate-300">24/06/2026</span>
                </div>
              </div>
            </div>
            <Button className="w-full h-11 bg-[#426cb6] hover:bg-[#345899] text-white rounded-lg text-[15px] font-bold shadow-sm transition-all active:scale-[0.98] border-none font-sans">
              Details
            </Button>
          </CardContent>
        </Card>
      </div>
      
      {/* Recent transactions section (Reduced Radius) */}
      <div className="mt-8 space-y-6 font-sans">
        <div className="flex justify-between items-center">
          <h2 className="text-[26px] font-bold text-[#1E293B] tracking-tight">Recent transactions</h2>
          <div className="flex items-center space-x-4">
            <div className="relative group">
              <Search className="h-5 w-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#426cb6] transition-colors" />
              <Input 
                 placeholder="Search" 
                 className="pl-12 w-[300px] h-11 border-slate-100 bg-white rounded-xl shadow-sm text-sm focus-visible:ring-[#426cb6]/10 font-sans"
              />
            </div>
            <button className="h-11 w-11 bg-white border border-slate-100 rounded-xl shadow-sm flex items-center justify-center text-slate-400 hover:text-[#426cb6] transition-all active:scale-[0.94]">
              <Filter className="h-5.5 w-5.5" />
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-50">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-[#F8FAFC]">
                  <th className="px-8 py-4.5 text-[13px] font-bold text-slate-400 uppercase tracking-wider">State</th>
                  <th className="px-8 py-4.5 text-[13px] font-bold text-slate-400 uppercase tracking-wider">Transactions ID</th>
                  <th className="px-8 py-4.5 text-[13px] font-bold text-slate-400 uppercase tracking-wider">User ID</th>
                  <th className="px-8 py-4.5 text-[13px] font-bold text-slate-400 uppercase tracking-wider">Amount</th>
                  <th className="px-8 py-4.5 text-[13px] font-bold text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="px-8 py-4.5 text-[13px] font-bold text-slate-400 uppercase tracking-wider">Date</th>
                  <th className="px-8 py-4.5 text-[13px] font-bold text-slate-400 uppercase tracking-wider">Method</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {recentTransactions.map((tx, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-5">
                      <div className="h-9 w-9 rounded-lg bg-emerald-50 flex items-center justify-center">
                        <TrendingUp className="h-5 w-5 text-emerald-500" />
                      </div>
                    </td>
                    <td className="px-8 py-5 text-[14.5px] font-bold text-slate-700">{tx.id}</td>
                    <td className="px-8 py-5 text-[14.5px] font-semibold text-slate-400">{tx.userId}</td>
                    <td className="px-8 py-5 text-[14.5px] font-bold text-slate-800">{tx.amount}</td>
                    <td className="px-8 py-5">
                      <Badge className="bg-[#E6F8F0] text-[#10B981] hover:bg-[#D1F2E4] border-none font-bold text-[12px] px-4 py-1 rounded-full">
                        {tx.status}
                      </Badge>
                    </td>
                    <td className="px-8 py-5 text-[14.5px] font-semibold text-slate-400">{tx.date}</td>
                    <td className="px-8 py-5 text-[14.5px] font-bold text-slate-800">{tx.method}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
