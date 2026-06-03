"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch by waiting until mounted
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="flex bg-surface-container-high rounded-lg p-1 border border-glass-stroke">
        <div className="px-3 py-1.5 text-sm font-medium opacity-50">Theme</div>
      </div>
    );
  }

  return (
    <div className="flex bg-surface-container-high rounded-lg p-1 border border-glass-stroke">
      <button
        onClick={() => setTheme('light')}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
          theme === 'light' 
            ? 'bg-surface shadow-sm text-primary' 
            : 'text-text-dim hover:text-on-surface hover:bg-surface-container-highest'
        }`}
      >
        <span className="material-symbols-outlined text-[18px]">light_mode</span>
        Light
      </button>
      
      <button
        onClick={() => setTheme('dark')}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
          theme === 'dark' 
            ? 'bg-surface shadow-sm text-primary' 
            : 'text-text-dim hover:text-on-surface hover:bg-surface-container-highest'
        }`}
      >
        <span className="material-symbols-outlined text-[18px]">dark_mode</span>
        Dark
      </button>

      <button
        onClick={() => setTheme('system')}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
          theme === 'system' 
            ? 'bg-surface shadow-sm text-primary' 
            : 'text-text-dim hover:text-on-surface hover:bg-surface-container-highest'
        }`}
      >
        <span className="material-symbols-outlined text-[18px]">desktop_windows</span>
        System
      </button>
    </div>
  );
}
