import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, Mail, Lock } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="min-h-screen w-full lg:grid lg:grid-cols-2 bg-white font-sans">
      {/* Left side: Image */}
      <div className="hidden lg:block relative h-full">
        <Image
          src="/assets/Login image.png"
          alt="Login background"
          fill
          className="object-cover"
          priority
          quality={100}
        />
      </div>

      {/* Right side: Login Form */}
      <div className="relative flex flex-col items-center justify-center p-8 lg:p-12 bg-white">
        {/* Logo - Positioned top-left of right pane */}
        <div className="absolute top-10 left-7 lg:top-12 lg:left-7">
          <Image
            src="/assets/Paylio logo.svg"
            alt="Paylio Logo"
            width={120}
            height={40}
            priority
            className="h-12 w-auto"
          />
        </div>

        <div className="mx-auto w-full max-w-[400px] flex flex-col justify-center">
          <div className="mb-10 text-center">
            <h1 className="text-[28px] lg:text-[32px] font-extrabold tracking-tight text-[#1E293B] leading-tight">
              Welcome back
            </h1>
          </div>

          <form action="/dashboard" className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-[15px] font-bold text-[#1E293B] ml-1">
                E mail
              </Label>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 pointer-events-none">
                  <Mail className="h-5.5 w-5.5 text-slate-300 group-focus-within:text-[#426cb6] transition-colors" />
                </div>
                <input
                  id="email"
                  type="email"
                  placeholder="Paylio@gmail.com"
                  className="w-full h-[56px] pl-14 pr-6 rounded-xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-[#426cb6]/10 focus:border-[#426cb6] text-[#1E293B] bg-white text-[15.5px] transition-all placeholder:text-slate-300 font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-[15px] font-bold text-[#1E293B] ml-1">
                Password
              </Label>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 pointer-events-none">
                  <Lock className="h-5.5 w-5.5 text-slate-300 group-focus-within:text-[#426cb6] transition-colors" />
                </div>
                <input
                  id="password"
                  type="password"
                  placeholder="Password"
                  className="w-full h-[56px] pl-14 pr-12 rounded-xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-[#426cb6]/10 focus:border-[#426cb6] text-[#1E293B] bg-white text-[15.5px] transition-all placeholder:text-slate-300 font-medium"
                />
                <button
                  type="button"
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                  aria-label="Toggle password visibility"
                >
                  <Eye className="h-5.5 w-5.5" />
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-[56px] !mt-8 text-[17px] font-bold bg-[#426cb6] hover:bg-[#345899] text-white rounded-xl shadow-xl shadow-[#426cb6]/20 transition-all active:scale-[0.98] border-none"
            >
              Sign in
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
