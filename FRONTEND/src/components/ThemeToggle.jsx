import React, { useState, useEffect } from 'react';

export const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(() => {
    try {
      const savedTheme = localStorage.getItem('prepai_theme');
      if (savedTheme) {
        return savedTheme === 'dark';
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      document.body.classList.add('dark');
      document.body.style.backgroundColor = '#090417';
      document.body.style.color = '#f8fafc';
      localStorage.setItem('prepai_theme', 'dark');
    } else {
      root.classList.remove('dark');
      document.body.classList.remove('dark');
      document.body.style.backgroundColor = '#f8fafc';
      document.body.style.color = '#0f172a';
      localStorage.setItem('prepai_theme', 'light');
    }

    // Dispatch global theme change event
    window.dispatchEvent(new CustomEvent('prepai-theme-change', { detail: { isDark } }));
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(prev => !prev);
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full transition-all flex items-center justify-center cursor-pointer outline-none text-gray-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/40 hover:text-blue-900 dark:hover:text-blue-100 active:scale-95"
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      aria-label="Toggle light/dark theme"
    >
      <span className="material-symbols-outlined text-[22px] transition-transform duration-300 transform dark:rotate-180">
        {isDark ? 'light_mode' : 'dark_mode'}
      </span>
    </button>
  );
};
