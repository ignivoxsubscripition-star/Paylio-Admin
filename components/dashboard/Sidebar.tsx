"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  Users2,
  ArrowLeftRight,
  FileText,
  Trophy,
  UserX,
  Settings
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutGrid },
  { title: "Users", href: "/dashboard/users", icon: Users2 },
  { title: "Transactions", href: "/dashboard/transactions", icon: ArrowLeftRight },
  { title: "Invoice", href: "/dashboard/invoice", icon: FileText },
  { title: "Pay-outs", href: "/dashboard/payouts", icon: Trophy },
  { title: "Complaints", href: "/dashboard/complaints", icon: UserX },
  { title: "Settings", href: "/dashboard/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-72 h-screen fixed left-0 top-0 bg-white border-r border-slate-100/60 flex flex-col z-20 transition-all duration-300">
      {/* Brand Section (Simplified without collapse button) */}
      <div className="px-10 py-12 flex items-center justify-start">
        <Link href="/dashboard" className="flex items-center">
          <Image
            src="/assets/Paylio logo.svg"
            alt="Paylio Logo"
            width={105}
            height={34}
            className="h-8 w-auto transition-opacity"
            priority
          />
        </Link>
      </div>

      {/* Navigation Space */}
      <nav className="flex-1 px-5 space-y-2 pt-4">
        {navItems.map((item) => {
          const isActive =
            item.href === "/dashboard"
              ? pathname === item.href
              : pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;
          return (
            <Link
              key={item.title}
              href={item.href}
              className={cn(
                "flex items-center px-5 py-3.5 text-[15px] font-bold rounded-xl transition-all duration-300 group active:scale-[0.98]",
                isActive
                  ? "bg-[#EAEFFF] text-[#1E293B]"
                  : "text-[#1E293B]/70 hover:bg-slate-50 hover:text-[#1E293B]"
              )}
            >
              <Icon
                className={cn(
                  "mr-4 h-5 w-5 flex-shrink-0 transition-all duration-300",
                  isActive ? "text-[#426cb6]" : "text-slate-400 group-hover:text-[#1E293B]"
                )}
              />
              <span className="whitespace-nowrap">{item.title}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
