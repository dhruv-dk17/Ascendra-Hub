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
      className={`flex items-center justify-between py-3 px-4 rounded-xl text-sm font-medium cursor-pointer transition-all duration-200 group ${
        active 
          ? 'bg-primary/10 text-primary border-l-2 border-primary font-semibold' 
          : 'text-text-dim hover:text-on-surface hover:bg-on-surface/5 border-l-2 border-transparent'
      }`}
    >
      <div className="flex items-center gap-3.5">
        <span className={active ? 'text-primary' : 'text-text-dim group-hover:text-on-surface transition-colors'}>
          {icon}
        </span>
        <span>{label}</span>
      </div>
      {active && <ChevronRight className="w-4 h-4 text-primary/70" />}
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
    <div className="flex min-h-screen bg-background text-on-surface font-sans relative overflow-hidden">
      {/* Premium ambient light streaks */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-brand-indigo/5 blur-[180px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-brand-cyan/5 blur-[180px] pointer-events-none" />

      {/* Desktop Sidebar (frosted glass) */}
      <aside className="hidden lg:flex flex-col w-72 shrink-0 border-r border-outline-variant/30 bg-surface-container-low/60 backdrop-blur-xl p-6 relative z-30">
        {/* Brand logo with gradient heading */}
        <div className="flex items-center gap-3 mb-10 px-2 select-none">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-indigo to-brand-cyan flex items-center justify-center shadow-lg glow-indigo">
            <Briefcase className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-heading font-extrabold text-lg tracking-tight text-on-surface">
              Ascendra
            </span>
            <span className="font-heading font-bold text-lg tracking-tight text-primary ml-0.5">Hub</span>
          </div>
        </div>

        {/* Sidebar Links */}
        <nav className="flex-1 space-y-1" aria-label="Sidebar Navigation">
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
        <div className="border-t border-outline-variant/30 pt-6 mt-6">
          <div className="flex items-center gap-3.5 p-2 rounded-xl hover:bg-on-surface/5 transition-colors cursor-pointer group">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-indigo/60 to-brand-cyan/60 flex items-center justify-center font-heading font-bold text-white text-sm border border-white/10">
                NK
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-background" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-heading font-bold truncate text-on-surface">Nilaxi K.</p>
              <div className="flex items-center gap-1 mt-0.5">
                <BadgeCheck className="w-3.5 h-3.5 text-brand-cyan shrink-0" />
                <span className="text-[9px] font-mono-data tracking-wider uppercase text-brand-cyan-light">
                  Verified Student
                </span>
              </div>
            </div>
            <button 
              className="p-1 rounded-lg text-text-dim hover:text-rose-500 hover:bg-rose-500/10 cursor-pointer transition-all"
              aria-label="Sign out"
            >
              <LogOut className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex flex-col flex-1 min-w-0 relative z-10">
        {/* Floating Top Header */}
        <header className="flex items-center justify-between lg:justify-end h-16 px-6 border-b border-outline-variant/30 bg-surface-container-low/20 backdrop-blur-md sticky top-0 z-20">
          {/* Mobile hamburger and brand */}
          <div className="flex items-center gap-3 lg:hidden">
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 rounded-lg text-text-dim hover:text-on-surface hover:bg-on-surface/5 transition-colors cursor-pointer"
              aria-label="Open side navigation menu"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-2 select-none">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-brand-indigo to-brand-cyan flex items-center justify-center">
                <Briefcase className="w-4 h-4 text-white" />
              </div>
              <span className="font-heading font-extrabold text-sm tracking-tight text-on-surface">Ascendra</span>
              <span className="font-heading font-bold text-sm tracking-tight text-primary ml-0.5">Hub</span>
            </div>
          </div>

          {/* Header Controls */}
          <div className="flex items-center gap-4">
            <button 
              className="relative p-2 rounded-xl text-text-dim hover:text-on-surface hover:bg-on-surface/5 transition-all cursor-pointer"
              aria-label="View notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
            </button>
            <div className="hidden lg:flex items-center gap-2 pl-2 border-l border-outline-variant/30 select-none">
              <span className="text-xs text-text-dim">Portal:</span>
              <span className="text-[10px] font-mono-data tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/15">
                Student Feed
              </span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
          {children}
        </main>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden bg-black/60 backdrop-blur-sm">
          <div className="w-72 bg-surface-container-low border-r border-outline-variant/30 p-6 flex flex-col animate-in slide-in-from-left duration-250">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-indigo to-brand-cyan flex items-center justify-center">
                  <Briefcase className="w-4.5 h-4.5 text-white" />
                </div>
                <span className="font-heading font-extrabold tracking-tight text-on-surface">Ascendra</span>
                <span className="font-heading font-bold tracking-tight text-primary ml-0.5">Hub</span>
              </div>
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-lg text-text-dim hover:text-on-surface cursor-pointer"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 space-y-1" aria-label="Mobile Navigation">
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

            <div className="border-t border-outline-variant/30 pt-6 mt-6">
              <div className="flex items-center gap-3 p-2">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-indigo/60 to-brand-cyan/60 flex items-center justify-center font-heading font-bold text-white text-sm">
                  NK
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-heading font-bold truncate text-on-surface">Nilaxi K.</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <BadgeCheck className="w-3.5 h-3.5 text-brand-cyan shrink-0" />
                    <span className="text-[9px] font-mono-data tracking-wider uppercase text-brand-cyan-light">
                      Verified Student
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex-1 cursor-pointer" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}
    </div>
  );
}
