'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Briefcase, 
  Compass, 
  User, 
  Settings, 
  LogOut, 
  Bell, 
  Menu, 
  X, 
  BadgeCheck,
  ChevronRight
} from 'lucide-react';

interface SidebarLinkProps {
  href: string;
  icon: React.ReactNode;
  label: string;
  active: boolean;
}

function SidebarLink({ href, icon, label, active }: SidebarLinkProps) {
  return (
    <Link 
      href={href}
      className={`flex items-center justify-between py-3 px-4 rounded-xl text-sm font-medium transition-all duration-200 ${
        active 
          ? 'bg-brand-indigo/10 text-brand-indigo-light border-l-2 border-brand-indigo' 
          : 'text-navy-400 hover:text-white hover:bg-white/[0.02] border-l-2 border-transparent'
      }`}
    >
      <div className="flex items-center gap-3.5">
        <span className={active ? 'text-brand-indigo-light' : 'text-navy-400 group-hover:text-white'}>
          {icon}
        </span>
        <span>{label}</span>
      </div>
      {active && <ChevronRight className="w-4 h-4 text-brand-indigo-light/70" />}
    </Link>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { href: '/student/feed', label: 'Find Internships', icon: <Compass className="w-5 h-5" /> },
    { href: '/student/applications', label: 'My Applications', icon: <Briefcase className="w-5 h-5" /> },
    { href: '/student/profile', label: 'My Profile', icon: <User className="w-5 h-5" /> },
    { href: '/student/settings', label: 'Settings', icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <div className="flex min-h-screen bg-navy-950 text-white font-sans">
      {/* Decorative ambient background glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brand-indigo/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-brand-cyan/10 blur-[150px] pointer-events-none" />

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-72 shrink-0 border-r border-white/5 bg-navy-900/60 backdrop-blur-xl p-6 relative z-30">
        {/* Brand logo */}
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-indigo to-brand-cyan flex items-center justify-center shadow-lg glow-indigo">
            <Briefcase className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-white to-brand-cyan-light bg-clip-text text-transparent">
              Ascendra
            </span>
            <span className="font-bold text-lg tracking-tight text-brand-indigo-light ml-1">Hub</span>
          </div>
        </div>

        {/* Sidebar Links */}
        <nav className="flex-1 space-y-1.5">
          {navigation.map((item) => (
            <SidebarLink
              key={item.href}
              href={item.href}
              icon={item.icon}
              label={item.label}
              active={pathname?.startsWith(item.href)}
            />
          ))}
        </nav>

        {/* User Card */}
        <div className="border-t border-white/5 pt-6 mt-6">
          <div className="flex items-center gap-3.5 p-2 rounded-xl hover:bg-white/[0.02] transition-colors cursor-pointer">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-indigo/60 to-brand-cyan/60 flex items-center justify-center font-bold text-white text-sm border border-white/10">
                NK
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-navy-950" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate text-white">Nilaxi K.</p>
              <div className="flex items-center gap-1 mt-0.5">
                <BadgeCheck className="w-3.5 h-3.5 text-brand-cyan" />
                <span className="text-[10px] font-medium tracking-wide uppercase text-brand-cyan-light">
                  Verified Student
                </span>
              </div>
            </div>
            <LogOut className="w-4 h-4 text-navy-400 hover:text-rose-400 transition-colors shrink-0" />
          </div>
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex flex-col flex-1 min-w-0 relative z-10">
        {/* Mobile Header / Desktop Topbar */}
        <header className="flex items-center justify-between lg:justify-end h-16 px-6 border-b border-white/5 bg-navy-900/30 backdrop-blur-md sticky top-0 z-20">
          {/* Mobile menu trigger & brand name */}
          <div className="flex items-center gap-3 lg:hidden">
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="p-1.5 rounded-lg text-navy-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-brand-indigo to-brand-cyan flex items-center justify-center">
                <Briefcase className="w-4 h-4 text-white" />
              </div>
              <span className="font-extrabold text-sm tracking-tight">Ascendra</span>
              <span className="font-bold text-sm tracking-tight text-brand-indigo-light">Hub</span>
            </div>
          </div>

          {/* Top Bar Actions */}
          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-xl text-navy-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-brand-cyan" />
            </button>
            <div className="hidden lg:flex items-center gap-2 pl-2 border-l border-white/5">
              <span className="text-xs text-navy-400">Current workspace:</span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-brand-indigo/10 text-brand-indigo-light border border-brand-indigo/20">
                Student Portal
              </span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
          {children}
        </main>
      </div>

      {/* Mobile Sidebar overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden bg-navy-950/80 backdrop-blur-sm">
          <div className="w-72 bg-navy-900 border-r border-white/5 p-6 flex flex-col animate-in slide-in-from-left duration-250">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-indigo to-brand-cyan flex items-center justify-center">
                  <Briefcase className="w-4.5 h-4.5 text-white" />
                </div>
                <span className="font-extrabold tracking-tight">Ascendra</span>
                <span className="font-bold tracking-tight text-brand-indigo-light">Hub</span>
              </div>
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 rounded-lg text-navy-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 space-y-1.5">
              {navigation.map((item) => (
                <div key={item.href} onClick={() => setMobileMenuOpen(false)}>
                  <SidebarLink
                    href={item.href}
                    icon={item.icon}
                    label={item.label}
                    active={pathname?.startsWith(item.href)}
                  />
                </div>
              ))}
            </nav>

            <div className="border-t border-white/5 pt-6 mt-6">
              <div className="flex items-center gap-3 p-2">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-indigo/60 to-brand-cyan/60 flex items-center justify-center font-bold text-white text-sm">
                  NK
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate text-white">Nilaxi K.</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <BadgeCheck className="w-3.5 h-3.5 text-brand-cyan" />
                    <span className="text-[10px] font-medium tracking-wide uppercase text-brand-cyan-light">
                      Verified
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}
    </div>
  );
}
