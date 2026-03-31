"use client";

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const data = [
  { time: "12:00", value: 5000 },
  { time: "01:00", value: 160000 },
  { time: "02:00", value: 140000 },
  { time: "03:00", value: 110000 },
  { time: "04:00", value: 80000 },
  { time: "05:00", value: 70000 },
  { time: "06:00", value: 50000 },
  { time: "07:00", value: 100000 },
  { time: "08:00", value: 30000 },
  { time: "09:00", value: 80000 },
  { time: "10:00", value: 130000 },
  { time: "11:00", value: 170000 },
];

export function ChartCard() {
  return (
    <Card className="rounded-2xl border-none shadow-sm shadow-slate-200/50 bg-white p-2 font-sans">
      <CardHeader className="flex flex-row items-center justify-between px-8 pt-8 pb-10">
        <div className="space-y-1">
          <div className="flex items-center space-x-3">
            <h2 className="text-[15px] font-medium text-slate-500 tracking-tight">Collected</h2>
            <Badge className="bg-emerald-50 text-emerald-600 hover:bg-emerald-100 border-none font-bold text-[13px] px-3 py-1 rounded-full whitespace-nowrap">
              ↑ 36.8%
            </Badge>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-4xl font-bold text-slate-900 tracking-tight">₹4,560</span>
            <span className="text-sm font-medium text-slate-400">Today</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="h-[320px] p-0 pr-8 pl-8">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 0, right: 0, left: 10, bottom: 20 }}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#426cb6" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#426cb6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={true} horizontal={true} stroke="#F1F5F9" />
            <XAxis
              dataKey="time"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "#94a3b8", fontWeight: 500 }}
              dy={15}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              width={60}
              tick={{ fontSize: 12, fill: "#94a3b8", fontWeight: 500 }}
              tickFormatter={(value) => `₹ ${value / 1000}K`}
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
              formatter={(value: any) => [`₹ ${value.toLocaleString()}`, 'Collected']}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#426cb6"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorValue)"
              activeDot={{ r: 7, fill: "#426cb6", stroke: "#fff", strokeWidth: 3 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
