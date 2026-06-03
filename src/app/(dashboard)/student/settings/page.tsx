'use client';

import React, { useState } from 'react';
import { Settings, Bell, Lock, Shield, Eye, CheckCircle2 } from 'lucide-react';

export default function SettingsPage() {
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [matchNotifications, setMatchNotifications] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2.5">
          <Settings className="w-5 h-5 text-brand-indigo" />
          Support & Settings
        </h1>
        <p className="text-xs text-navy-400 mt-1">Configure your portal alerts and privacy preferences</p>
      </div>

      <div className="space-y-6">
        {/* Notifications Settings */}
        <div className="p-6 rounded-2xl glass-panel space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-white/5 pb-3">
            <Bell className="w-4 h-4 text-brand-cyan" />
            Alert Preferences
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-white">Email Notifications</p>
                <p className="text-[10px] text-navy-400 mt-0.5">Receive notifications when an application status updates</p>
              </div>
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
                className="w-4 h-4 rounded accent-brand-indigo cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-white">Match Recommendations</p>
                <p className="text-[10px] text-navy-400 mt-0.5">Get notified weekly about new internships aligning with your skills</p>
              </div>
              <input
                type="checkbox"
                checked={matchNotifications}
                onChange={(e) => setMatchNotifications(e.target.checked)}
                className="w-4 h-4 rounded accent-brand-indigo cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="p-6 rounded-2xl glass-panel space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-white/5 pb-3">
            <Lock className="w-4 h-4 text-brand-cyan" />
            Security & Privacy
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-white">Profile Visibility</p>
                <p className="text-[10px] text-navy-400 mt-0.5">Allow verified companies to search and view your portfolio directly</p>
              </div>
              <span className="text-[10px] font-bold text-brand-cyan-light bg-brand-cyan/10 border border-brand-cyan/20 px-2 py-0.5 rounded-full select-none cursor-default">
                ENABLED
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-white">Two-Factor Authentication</p>
                <p className="text-[10px] text-navy-400 mt-0.5">Secure your student account with an extra verification step</p>
              </div>
              <button className="text-[10px] font-bold text-navy-400 hover:text-white px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 transition-all cursor-pointer">
                SETUP 2FA
              </button>
            </div>
          </div>
        </div>

        {/* Save Bar */}
        <div className="flex items-center justify-between gap-4">
          <div>
            {saved && (
              <span className="text-xs text-emerald-400 flex items-center gap-1.5 animate-in fade-in duration-200">
                <CheckCircle2 className="w-4 h-4" />
                Settings saved successfully!
              </span>
            )}
          </div>
          <button
            onClick={handleSave}
            className="px-6 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-brand-indigo to-brand-cyan hover:shadow-lg transition-all active:scale-[0.98] cursor-pointer"
          >
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
}
