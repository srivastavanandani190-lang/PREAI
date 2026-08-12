import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useProfileStore } from '../store/useProfileStore.js';
import { NotificationCenter } from './NotificationCenter.jsx';
import { t } from '../services/languageService.js';
import screenLogo from './screen.png';

export const TopNavBar = () => {
  const navigate = useNavigate();
  const profile = useProfileStore(state => state.profile);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Handle clicking outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full h-16 z-40 bg-surface/60 backdrop-blur-md border-b border-outline-variant/30 shadow-sm flex items-center px-gutter transition-all duration-300">
      
      {/* LEFT SIDE: Logo & Title (Takes up 1/3 of space) */}
      <div className="flex items-center gap-3 w-1/3">
        <Link to="/dashboard" className="flex items-center gap-3">
          <img 
            src={screenLogo} 
            alt="Prep AI Logo" 
            className="h-10 w-10 object-cover rounded-xl shadow-sm" 
          />
          <h1 className="font-extrabold text-xl md:text-2xl text-gray-900 dark:text-white tracking-tight leading-tight">
            <span className="prep-logo-text text-gray-900 dark:text-white font-extrabold">Prep</span> <span className="text-blue-600 dark:text-blue-500 font-extrabold">AI</span>
          </h1>
        </Link>
      </div>

      {/* CENTER: Empty space (Takes up 1/3 of space, centered) */}
      <div className="flex justify-center w-1/3">
      </div>
      
      {/* RIGHT SIDE: Actions & Profile (Takes up 1/3 of space, aligned right) */}
      <div className="flex items-center justify-end gap-4 w-1/3">
        
        
        {/* Real-time Notifications */}
        <NotificationCenter />

        {/* Start Interview Button */}
        <Link to="/mockinterview" className="bg-deep-navy text-white px-6 py-2.5 rounded-full font-label-md text-label-md hover:bg-deep-navy-hover hover:shadow-lg transition-all shadow-md focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 inline-block text-center hidden md:block whitespace-nowrap">
          {t('startInterview')}
        </Link>
        
        {/* Profile Dropdown Container */}
        <div className="relative ml-2" ref={dropdownRef}>
          
          {/* Profile Icon (Trigger) */}
          <div 
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="w-10 h-10 rounded-full bg-surface-container-highest overflow-hidden border border-outline-variant/30 cursor-pointer hover:ring-2 hover:ring-primary/50 transition-all"
          >
            <img 
              alt="User profile summary" 
              className="w-full h-full object-cover" 
              src={profile?.avatarUrl || "https://lh3.googleusercontent.com/aida-public/AB6AXuAMtCqUAKugToIuYPJIDYDiZzHMVINA7cjxJ7g4MbGbkZdNxiGWWy-b08kOc2ayaW4K24GXRTq--A24RxpnnnSeW2ZkHvj2FGtWI_fcX6bdt7mh9_2xo8tutL08csba9oMSHIvSYnhE2_OjtwsMUCHRKiW2NScG_fA2sEcCDiTxUkRfDjZzQnNFqxdij7AJ5t8wDRHq07iBFONpIhcemrPexvpaiDYlpuqVF0x_8CA8pcdQ78cksLpo"} 
            />
          </div>

          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <div className="profile-dropdown-menu absolute right-0 mt-3 w-64 bg-deep-navy border border-deep-navy rounded-xl shadow-2xl z-50 flex flex-col py-3 px-2 transition-all">
              
              <div className="flex flex-col gap-1">
                <Link onClick={() => setIsDropdownOpen(false)} to="/dashboard" className="flex items-center gap-3 px-4 py-3 text-white hover:text-white hover:bg-deep-navy-hover transition-colors duration-200 rounded-lg active:scale-[0.98]">
                  <span className="material-symbols-outlined" data-icon="dashboard">dashboard</span>
                  <span className="font-label-md text-label-md">{t('dashboard')}</span>
                </Link>
                
                <Link onClick={() => setIsDropdownOpen(false)} to="/mockinterview" className="flex items-center gap-3 px-4 py-3 text-white hover:text-white hover:bg-deep-navy-hover transition-colors duration-200 rounded-lg active:scale-[0.98]">
                  <span className="material-symbols-outlined" data-icon="forum">forum</span>
                  <span className="font-label-md text-label-md">{t('mockInterviews')}</span>
                </Link>
                

                <Link onClick={() => setIsDropdownOpen(false)} to="/history" className="flex items-center gap-3 px-4 py-3 text-white hover:text-white hover:bg-deep-navy-hover transition-colors duration-200 rounded-lg active:scale-[0.98]">
                  <span className="material-symbols-outlined font-label-md text-label-md">history</span>
                  <span className="font-label-md text-label-md">{t('history')}</span>
                </Link>
                
                <Link onClick={() => setIsDropdownOpen(false)} to="/setting" className="flex items-center gap-3 px-4 py-3 text-white hover:text-white hover:bg-deep-navy-hover transition-colors duration-200 rounded-lg active:scale-[0.98]">
                  <span className="material-symbols-outlined" data-icon="settings">settings</span>
                  <span className="font-label-md text-label-md">{t('settings')}</span>
                </Link>
              </div>
              
              {/* Divider */}
              <div className="my-2 border-t border-gray-100 dark:border-blue-900/40"></div>
              
              <div className="flex flex-col gap-1">
                <Link onClick={() => setIsDropdownOpen(false)} to="/profile" className="flex items-center gap-3 px-4 py-3 text-white hover:text-white hover:bg-deep-navy-hover transition-colors duration-200 rounded-lg active:scale-[0.98]">
                  <span className="material-symbols-outlined" data-icon="account_circle">account_circle</span>
                  <span className="font-label-md text-label-md">{t('profile')}</span>
                </Link>
                
                <button 
                  type="button"
                  onClick={() => {
                    setIsDropdownOpen(false);
                    window.dispatchEvent(new CustomEvent('open-ai-chat'));
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 text-white hover:text-white hover:bg-deep-navy-hover transition-colors duration-200 rounded-lg active:scale-[0.98] text-left cursor-pointer"
                >
                  <span className="material-symbols-outlined text-blue-500 dark:text-blue-400">help_outline</span>
                  <span className="font-label-md text-label-md">{t('helpSupport')}</span>
                </button>

                <button 
                  type="button"
                  onClick={async () => {
                    setIsDropdownOpen(false);
                    const { logoutUser } = await import('../services/api.js');
                    await logoutUser();
                    navigate('/', { replace: true });
                  }} 
                  className="w-full flex items-center gap-3 px-4 py-3 text-[#E04F5F] hover:bg-deep-navy-hover transition-colors duration-200 rounded-lg active:scale-[0.98] text-left cursor-pointer font-bold"
                >
                  <span className="material-symbols-outlined" data-icon="logout">logout</span>
                  <span className="font-label-md text-label-md">{t('logout')}</span>
                </button>
              </div>

            </div>
          )}
        </div>

      </div>
    </nav>
  );
};
