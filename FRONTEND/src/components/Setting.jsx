import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { NotificationCenter } from './NotificationCenter.jsx';
import { ThemeToggle } from './ThemeToggle.jsx';
import { t } from '../services/languageService.js';
import screenLogo from './screen.png';
import { useProfileStore } from '../store/useProfileStore.js';

const DEFAULT_AVATAR = "https://lh3.googleusercontent.com/aida-public/AB6AXuAMtCqUAKugToIuYPJIDYDiZzHMVINA7cjxJ7g4MbGbkZdNxiGWWy-b08kOc2ayaW4K24GXRTq--A24RxpnnnSeW2ZkHvj2FGtWI_fcX6bdt7mh9_2xo8tutL08csba9oMSHIvSYnhE2_OjtwsMUCHRKiW2NScG_fA2sEcCDiTxUkRfDjZzQnNFqxdij7AJ5t8wDRHq07iBFONpIhcemrPexvpaiDYlpuqVF0x_8CA8pcdQ78cksLpo";

export const Setting = () => {
  
  const [activeTab, setActiveTab] = useState('account');
  const [saveBanner, setSaveBanner] = useState('');
  const fileInputRef = useRef(null);

  // Account Information State
  const profile = useProfileStore(state => state.profile);
  const updateProfile = useProfileStore(state => state.updateProfile);

  const [firstName, setFirstName] = useState(() => {
    try { return localStorage.getItem('prepai_user_firstName') || 'Alex'; } catch { return 'Alex'; }
  });

  const [lastName, setLastName] = useState(() => {
    try { return localStorage.getItem('prepai_user_lastName') || 'Johnson'; } catch { return 'Johnson'; }
  });

  const [email, setEmail] = useState(() => {
    try { return localStorage.getItem('prepai_user_email') || 'alex.johnson@example.com'; } catch { return 'alex.johnson@example.com'; }
  });

  // Professional & Coding Platform Profiles State
  const [linkedin, setLinkedin] = useState(() => {
    try { return localStorage.getItem('prepai_user_linkedin') || 'https://linkedin.com/in/alexmorgan'; } catch { return 'https://linkedin.com/in/alexmorgan'; }
  });

  const [github, setGithub] = useState(() => {
    try { return localStorage.getItem('prepai_user_github') || 'https://github.com/alexmorgan'; } catch { return 'https://github.com/alexmorgan'; }
  });

  const [leetcode, setLeetcode] = useState(() => {
    try { return localStorage.getItem('prepai_user_leetcode') || 'https://leetcode.com/alexmorgan'; } catch { return 'https://leetcode.com/alexmorgan'; }
  });

  const [gfg, setGfg] = useState(() => {
    try { return localStorage.getItem('prepai_user_gfg') || 'https://geeksforgeeks.org/user/alexmorgan'; } catch { return 'https://geeksforgeeks.org/user/alexmorgan'; }
  });

  const [selectedTheme, setSelectedTheme] = useState(() => {
    try {
      return localStorage.getItem('prepai_theme') || (document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    } catch {
      return 'light';
    }
  });

  const [selectedLanguage, setSelectedLanguage] = useState(() => {
    try {
      return localStorage.getItem('prepai_language') || 'English (US)';
    } catch {
      return 'English (US)';
    }
  });

  const [selectedRegion, setSelectedRegion] = useState(() => {
    try {
      return localStorage.getItem('prepai_region') || 'North America (US East)';
    } catch {
      return 'North America (US East)';
    }
  });

  // Security & Password Change State
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [modalError, setModalError] = useState('');
  const [isSubmittingPassword, setIsSubmittingPassword] = useState(false);
  const [lastPasswordChangeText, setLastPasswordChangeText] = useState(() => {
    try { return localStorage.getItem('prepai_last_password_change') || '3 months ago'; } catch { return '3 months ago'; }
  });

  const handleChangePasswordSubmit = async (e) => {
    e.preventDefault();
    setModalError('');

    if (newPassword.trim().length < 4) {
      setModalError('New password must be at least 4 characters long.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setModalError('New password and confirmation password do not match.');
      return;
    }

    setIsSubmittingPassword(true);

    try {
      const { changePassword } = await import('../services/api.js');
      await changePassword(email, currentPassword, newPassword);

      localStorage.setItem('prepai_last_password_change', 'Just now');
      setLastPasswordChangeText('Just now');

      window.dispatchEvent(new CustomEvent('prepai-notification', {
        detail: {
          title: 'Password Updated',
          message: `Password changed successfully for account ${email}. Use your new password on next login.`,
          type: 'security',
          actionUrl: '/setting',
          actionText: 'Security Settings'
        }
      }));

      setSaveBanner(`✓ Password changed successfully for ${email}!`);
      setIsPasswordModalOpen(false);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => setSaveBanner(''), 4000);
    } catch (err) {
      console.error('Password change error:', err);
      setModalError(err.message || 'Failed to update password. Please check current password.');
    } finally {
      setIsSubmittingPassword(false);
    }
  };

  const [, setLangState] = useState(Date.now());

  useEffect(() => {
    const handleThemeChange = (e) => {
      setSelectedTheme(e.detail?.isDark ? 'dark' : 'light');
    };
    const handleLangChange = () => setLangState(Date.now());

    const handleProfileUpdate = (e) => {
      if (e.detail?.avatarUrl) {
        updateProfile({ avatarUrl: e.detail.avatarUrl });
      }
    };
    window.addEventListener('prepai-theme-change', handleThemeChange);
    window.addEventListener('prepai-language-change', handleLangChange);
    window.addEventListener('prepai-user-profile-update', handleProfileUpdate);
    return () => {
      window.removeEventListener('prepai-theme-change', handleThemeChange);
      window.removeEventListener('prepai-language-change', handleLangChange);
      window.removeEventListener('prepai-user-profile-update', handleProfileUpdate);
    };
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('Image file size must be less than 5MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        updateProfile({ avatarUrl: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSelectTheme = (mode) => {
    setSelectedTheme(mode);
    const root = document.documentElement;
    if (mode === 'dark') {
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
    window.dispatchEvent(new CustomEvent('prepai-theme-change', { detail: { isDark: mode === 'dark' } }));
  };

  const handleLanguageSelect = (lang) => {
    setSelectedLanguage(lang);
    try {
      localStorage.setItem('prepai_language', lang);
      window.dispatchEvent(new CustomEvent('prepai-language-change', { detail: { language: lang } }));
    } catch (err) {
      console.warn('Language save error:', err);
    }
  };

  const handleSaveChanges = () => {
    try {
      const cleanFirstName = firstName.trim() || 'Alex';
      const cleanLastName = lastName.trim() || 'Johnson';
      const cleanEmail = email.trim() || 'alex.johnson@example.com';

      // Save Account & Platform details to localStorage
      localStorage.setItem('prepai_user_firstName', cleanFirstName);
      localStorage.setItem('prepai_user_lastName', cleanLastName);
      localStorage.setItem('prepai_user_email', cleanEmail);
      
      localStorage.setItem('prepai_user_linkedin', linkedin.trim());
      localStorage.setItem('prepai_user_github', github.trim());
      localStorage.setItem('prepai_user_leetcode', leetcode.trim());
      localStorage.setItem('prepai_user_gfg', gfg.trim());

      // Save App preferences
      localStorage.setItem('prepai_theme', selectedTheme);
      localStorage.setItem('prepai_language', selectedLanguage);
      localStorage.setItem('prepai_region', selectedRegion);

      // Dispatch global user profile update event across the application
      window.dispatchEvent(new CustomEvent('prepai-user-profile-update', {
        detail: {
          firstName: cleanFirstName,
          lastName: cleanLastName,
          email: cleanEmail,
          avatarUrl: profile.avatarUrl,
          linkedin: linkedin.trim(),
          github: github.trim(),
          leetcode: leetcode.trim(),
          gfg: gfg.trim()
        }
      }));

      // Dispatch global language change event
      window.dispatchEvent(new CustomEvent('prepai-language-change', { detail: { language: selectedLanguage } }));

      // Dispatch real-time notification
      window.dispatchEvent(new CustomEvent('prepai-notification', {
        detail: {
          title: 'Account Settings Saved',
          message: `Account details for ${cleanFirstName} ${cleanLastName} (${cleanEmail}) saved successfully!`,
          type: 'feature',
          actionUrl: '/setting',
          actionText: 'View Settings'
        }
      }));

      setSaveBanner(`✓ Changes saved! Account updated for ${cleanFirstName} ${cleanLastName}.`);
      setTimeout(() => setSaveBanner(''), 4000);
    } catch (err) {
      console.error('Error saving settings:', err);
    }
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{__html: `
        .glass-panel {
            background: rgba(255, 255, 255, 0.7);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.4);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
        }
      `}} />

      {/* TopNavBar */}
      

      {/* Main Content Layout */}
      <div className="pt-24 px-6 pb-12 max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Settings Sidebar Menu */}
          <div className="w-full md:w-64 shrink-0">
            <div className="bg-surface rounded-2xl p-4 border border-outline-variant/20 shadow-sm sticky top-24">
              <h2 className="text-lg font-bold text-on-surface px-4 py-2 mb-2">Settings</h2>
              <nav className="space-y-1">
                <button
                  onClick={() => setActiveTab('account')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-label-md text-label-md transition-all text-left ${activeTab === 'account' ? 'bg-primary text-on-primary shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-low'}`}
                >
                  <span className="material-symbols-outlined">person</span>
                  <span>Account</span>
                </button>

                <button
                  onClick={() => setActiveTab('security')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-label-md text-label-md transition-all text-left ${activeTab === 'security' ? 'bg-primary text-on-primary shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-low'}`}
                >
                  <span className="material-symbols-outlined">security</span>
                  <span>Security</span>
                </button>

                <button
                  onClick={() => setActiveTab('notifications')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-label-md text-label-md transition-all text-left ${activeTab === 'notifications' ? 'bg-primary text-on-primary shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-low'}`}
                >
                  <span className="material-symbols-outlined">notifications</span>
                  <span>Notifications</span>
                </button>

                <button
                  onClick={() => setActiveTab('preferences')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-label-md text-label-md transition-all text-left ${activeTab === 'preferences' ? 'bg-primary text-on-primary shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-low'}`}
                >
                  <span className="material-symbols-outlined">palette</span>
                  <span>App Preferences</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Main Settings Panel */}
          <div className="flex-1 space-y-8">
            
            {/* Account Section */}
            {(activeTab === 'account' || activeTab === 'all') && (
              <section className="bg-surface dark:bg-[#12092b] rounded-2xl p-6 shadow-[0_10px_30px_rgba(0,0,0,0.03)] border border-outline-variant/20 dark:border-blue-900/60 relative overflow-hidden" id="account">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-primary-container/30 flex items-center justify-center text-primary dark:text-white">
                    <span className="material-symbols-outlined">person</span>
                  </div>
                  <h2 className="font-headline-md text-headline-md text-on-surface dark:text-white">Account Information</h2>
                </div>

                <div className="flex items-center gap-6 mb-8 pb-6 border-b border-outline-variant/20">
                  <div className="relative group">
                    <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-blue-500/40 shadow-md bg-blue-900/20">
                      <img 
                        alt="User avatar" 
                        className="w-full h-full object-cover" 
                        src={profile.avatarUrl} 
                      />
                    </div>
                    <button 
                      type="button"
                      onClick={() => fileInputRef.current && fileInputRef.current.click()}
                      className="absolute bottom-0 right-0 w-7 h-7 bg-blue-600 hover:bg-blue-700 text-white rounded-full flex items-center justify-center shadow-md transition-all cursor-pointer"
                      title="Upload new profile picture"
                    >
                      <span className="material-symbols-outlined text-[14px]">edit</span>
                    </button>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">{firstName || 'User'} {lastName || ''}</h3>
                    <p className="text-sm text-gray-600 dark:text-slate-300">{email || 'email@example.com'}</p>
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      accept="image/*" 
                      className="hidden" 
                      onChange={handleImageUpload} 
                    />
                    <div className="flex items-center gap-3 mt-2">
                      <button 
                        type="button" 
                        onClick={() => fileInputRef.current && fileInputRef.current.click()}
                        className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                      >
                        Change Photo
                      </button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant dark:text-white uppercase tracking-wider mb-2">First Name</label>
                    <input 
                      value={firstName} 
                      onChange={(e) => setFirstName(e.target.value)}
                      className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none text-on-surface dark:text-white dark:bg-[#1a0e3b]" 
                      type="text" 
                      placeholder="Enter First Name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant dark:text-white uppercase tracking-wider mb-2">Last Name</label>
                    <input 
                      value={lastName} 
                      onChange={(e) => setLastName(e.target.value)}
                      className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none text-on-surface dark:text-white dark:bg-[#1a0e3b]" 
                      type="text" 
                      placeholder="Enter Last Name"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-on-surface-variant dark:text-white uppercase tracking-wider mb-2">Email Address</label>
                    <input 
                      value={email} 
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none text-on-surface dark:text-white dark:bg-[#1a0e3b]" 
                      type="email" 
                      placeholder="Enter Email Address"
                    />
                  </div>

                  {/* Professional & Coding Platforms Section */}
                  <div className="md:col-span-2 border-t border-outline-variant/20 pt-6 mt-2">
                    <h4 className="text-sm font-bold text-on-surface dark:text-white mb-1 flex items-center gap-2">
                      <span className="material-symbols-outlined text-blue-500 dark:text-blue-300 text-lg">link</span>
                      <span>Professional & Coding Profiles</span>
                    </h4>
                    <p className="text-xs text-on-surface-variant dark:text-slate-400 mb-4">Connect your professional and competitive coding profiles for enhanced AI feedback.</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* LinkedIn */}
                      <div>
                        <label className="block text-xs font-bold text-on-surface-variant dark:text-white uppercase tracking-wider mb-1.5 flex items-center gap-1">
                          <span className="material-symbols-outlined text-base text-blue-500">link</span>
                          <span>LinkedIn Profile URL</span>
                        </label>
                        <input 
                          value={linkedin} 
                          onChange={(e) => setLinkedin(e.target.value)}
                          className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none text-on-surface dark:text-white dark:bg-[#1a0e3b]" 
                          type="url" 
                          placeholder="https://linkedin.com/in/yourprofile"
                        />
                      </div>

                      {/* GitHub */}
                      <div>
                        <label className="block text-xs font-bold text-on-surface-variant dark:text-white uppercase tracking-wider mb-1.5 flex items-center gap-1">
                          <span className="material-symbols-outlined text-base text-blue-400">code</span>
                          <span>GitHub Profile URL</span>
                        </label>
                        <input 
                          value={github} 
                          onChange={(e) => setGithub(e.target.value)}
                          className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none text-on-surface dark:text-white dark:bg-[#1a0e3b]" 
                          type="url" 
                          placeholder="https://github.com/yourusername"
                        />
                      </div>

                      {/* LeetCode */}
                      <div>
                        <label className="block text-xs font-bold text-on-surface-variant dark:text-white uppercase tracking-wider mb-1.5 flex items-center gap-1">
                          <span className="material-symbols-outlined text-base text-amber-500">terminal</span>
                          <span>LeetCode Profile URL</span>
                        </label>
                        <input 
                          value={leetcode} 
                          onChange={(e) => setLeetcode(e.target.value)}
                          className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none text-on-surface dark:text-white dark:bg-[#1a0e3b]" 
                          type="url" 
                          placeholder="https://leetcode.com/yourusername"
                        />
                      </div>

                      {/* GeeksforGeeks */}
                      <div>
                        <label className="block text-xs font-bold text-on-surface-variant dark:text-white uppercase tracking-wider mb-1.5 flex items-center gap-1">
                          <span className="material-symbols-outlined text-base text-emerald-500">integration_instructions</span>
                          <span>GeeksforGeeks Profile URL</span>
                        </label>
                        <input 
                          value={gfg} 
                          onChange={(e) => setGfg(e.target.value)}
                          className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none text-on-surface dark:text-white dark:bg-[#1a0e3b]" 
                          type="url" 
                          placeholder="https://geeksforgeeks.org/user/yourusername"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Security Section */}
            {(activeTab === 'security' || activeTab === 'all') && (
              <section className="bg-surface dark:bg-[#12092b] rounded-2xl p-6 shadow-[0_10px_30px_rgba(0,0,0,0.03)] border border-outline-variant/20 dark:border-blue-900/60 relative overflow-hidden" id="security">
                <div className="absolute top-0 left-0 w-1 h-full bg-tertiary"></div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-tertiary-container/30 flex items-center justify-center text-tertiary dark:text-white">
                    <span className="material-symbols-outlined">security</span>
                  </div>
                  <h2 className="font-headline-md text-headline-md text-on-surface dark:text-white">Security</h2>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/30">
                    <div>
                      <h4 className="font-label-md text-label-md font-bold text-on-surface dark:text-white">Password</h4>
                      <p className="font-body-md text-body-md text-on-surface-variant dark:text-slate-300 text-sm mt-1">Last changed {lastPasswordChangeText}</p>
                    </div>
                    <button 
                      onClick={() => setIsPasswordModalOpen(true)}
                      className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs shadow-md transition-all cursor-pointer flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-sm">key</span>
                      <span>Change Password</span>
                    </button>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/30">
                    <div>
                      <h4 className="font-label-md text-label-md font-bold text-on-surface dark:text-white">Two-Factor Authentication</h4>
                      <p className="font-body-md text-body-md text-on-surface-variant dark:text-slate-300 text-sm mt-1">Add an extra layer of security to your account.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input defaultChecked className="sr-only peer" type="checkbox" />
                      <div className="w-11 h-6 bg-surface-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                </div>
              </section>
            )}

            {/* Change Password Interactive Modal */}
            {isPasswordModalOpen && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                <div className="bg-[#004F98] border border-[#004F98] rounded-2xl p-6 w-full max-w-md shadow-2xl relative">
                  <div className="flex items-center justify-between mb-4 border-b border-gray-100 dark:border-blue-900/40 pb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-300 flex items-center justify-center">
                        <span className="material-symbols-outlined text-xl">lock_reset</span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">Change Account Password</h3>
                    </div>
                    <button 
                      onClick={() => { setIsPasswordModalOpen(false); setModalError(''); }}
                      className="text-gray-400 hover:text-gray-600 dark:hover:text-white text-xl p-1 rounded-lg transition-colors cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>

                  {modalError && (
                    <div className="mb-4 p-3 bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs font-medium rounded-xl flex items-center gap-2">
                      <span className="material-symbols-outlined text-base">error</span>
                      <span>{modalError}</span>
                    </div>
                  )}

                  <form onSubmit={handleChangePasswordSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-600 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                        Current Password (Optional if new account)
                      </label>
                      <input 
                        type="password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        placeholder="Enter current password"
                        className="w-full bg-gray-50 dark:bg-[#1a0e3b] border border-gray-200 dark:border-blue-900/40 rounded-xl p-3 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500/30"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-600 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                        New Password
                      </label>
                      <input 
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Enter new password (min 4 characters)"
                        required
                        className="w-full bg-gray-50 dark:bg-[#1a0e3b] border border-gray-200 dark:border-blue-900/40 rounded-xl p-3 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500/30"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-600 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                        Confirm New Password
                      </label>
                      <input 
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter new password"
                        required
                        className="w-full bg-gray-50 dark:bg-[#1a0e3b] border border-gray-200 dark:border-blue-900/40 rounded-xl p-3 text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500/30"
                      />
                    </div>

                    <div className="flex justify-end gap-3 pt-3 border-t border-gray-100 dark:border-blue-900/40">
                      <button 
                        type="button"
                        onClick={() => { setIsPasswordModalOpen(false); setModalError(''); }}
                        className="px-4 py-2 rounded-xl border border-gray-300 dark:border-blue-900/50 text-gray-700 dark:text-slate-200 font-bold text-sm hover:bg-gray-100 dark:hover:bg-blue-900/30 transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button 
                        type="submit"
                        disabled={isSubmittingPassword}
                        className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md transition-all cursor-pointer flex items-center gap-2"
                      >
                        {isSubmittingPassword ? 'Saving...' : 'Update Password'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Notifications Section */}
            {(activeTab === 'notifications' || activeTab === 'all') && (
              <section className="bg-surface dark:bg-[#12092b] rounded-2xl p-6 shadow-[0_10px_30px_rgba(0,0,0,0.03)] border border-outline-variant/20 dark:border-blue-900/60 relative overflow-hidden" id="notifications">
                <div className="absolute top-0 left-0 w-1 h-full bg-secondary"></div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-secondary-container/30 flex items-center justify-center text-secondary dark:text-white">
                    <span className="material-symbols-outlined">notifications_active</span>
                  </div>
                  <h2 className="font-headline-md text-headline-md text-on-surface dark:text-white">Notifications</h2>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-xl hover:bg-surface-container-low transition-colors border border-transparent hover:border-outline-variant/20">
                    <div className="flex items-center gap-4">
                      <span className="material-symbols-outlined text-outline">calendar_clock</span>
                      <div>
                        <h4 className="font-label-md text-label-md font-bold text-on-surface dark:text-white">Interview Reminders</h4>
                        <p className="font-body-md text-body-md text-on-surface-variant dark:text-gray-300 text-sm">Get notified before scheduled sessions.</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input defaultChecked className="rounded border-outline text-primary focus:ring-primary h-4 w-4" type="checkbox" />
                        <span className="text-sm font-label-md text-on-surface-variant dark:text-white">Email</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input defaultChecked className="rounded border-outline text-primary focus:ring-primary h-4 w-4" type="checkbox" />
                        <span className="text-sm font-label-md text-on-surface-variant dark:text-white">Push</span>
                      </label>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-xl hover:bg-surface-container-low transition-colors border border-transparent hover:border-outline-variant/20">
                    <div className="flex items-center gap-4">
                      <span className="material-symbols-outlined text-outline">assessment</span>
                      <div>
                        <h4 className="font-label-md text-label-md font-bold text-on-surface dark:text-white">Feedback Alerts</h4>
                        <p className="font-body-md text-body-md text-on-surface-variant dark:text-gray-300 text-sm">When AI completes analysis.</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input defaultChecked className="rounded border-outline text-primary focus:ring-primary h-4 w-4" type="checkbox" />
                        <span className="text-sm font-label-md text-on-surface-variant dark:text-white">Email</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input defaultChecked className="rounded border-outline text-primary focus:ring-primary h-4 w-4" type="checkbox" />
                        <span className="text-sm font-label-md text-on-surface-variant dark:text-white">Push</span>
                      </label>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* App Preferences Section */}
            {(activeTab === 'preferences' || activeTab === 'all') && (
              <section className="bg-surface dark:bg-[#12092b] rounded-2xl p-6 shadow-[0_10px_30px_rgba(0,0,0,0.03)] border border-outline-variant/20 dark:border-blue-900/60 relative overflow-hidden" id="preferences">
                <div className="absolute top-0 left-0 w-1 h-full bg-tertiary-container"></div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-tertiary-fixed/40 flex items-center justify-center text-tertiary-container dark:text-white">
                    <span className="material-symbols-outlined">palette</span>
                  </div>
                  <h2 className="font-headline-md text-headline-md text-on-surface dark:text-white">App Preferences</h2>
                </div>
                
                <div className="mb-8">
                  <h4 className="font-label-md text-label-md font-bold text-on-surface dark:text-white mb-4">Theme Selection</h4>
                  <div className="grid grid-cols-2 gap-6 max-w-md">
                    
                    {/* Light Mode Option */}
                    <button
                      onClick={() => handleSelectTheme('light')}
                      className={`flex flex-col items-center gap-2 p-3 rounded-2xl border-2 transition-all cursor-pointer text-left ${
                        selectedTheme === 'light'
                          ? 'border-blue-600 dark:border-blue-400 bg-blue-50/80 dark:bg-blue-900/30 shadow-md scale-[1.02]'
                          : 'border-gray-200 dark:border-blue-900/40 hover:border-blue-300'
                      }`}
                    >
                      <div className="w-full aspect-video rounded-xl border border-gray-300 bg-[#F8F9FA] shadow-xs overflow-hidden relative">
                        <div className="absolute inset-x-2 top-2 h-2 bg-[#E9ECEF] rounded-sm"></div>
                        <div className="absolute inset-x-2 top-6 h-8 bg-white rounded-sm border border-[#DEE2E6]"></div>
                      </div>
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="material-symbols-outlined text-amber-500 text-lg">light_mode</span>
                        <span className={`font-label-md text-sm font-bold ${selectedTheme === 'light' ? 'text-blue-700 dark:text-blue-300' : 'text-on-surface-variant dark:text-gray-300'}`}>
                          Light
                        </span>
                      </div>
                    </button>

                    {/* Dark Mode Option */}
                    <button
                      onClick={() => handleSelectTheme('dark')}
                      className={`flex flex-col items-center gap-2 p-3 rounded-2xl border-2 transition-all cursor-pointer text-left ${
                        selectedTheme === 'dark'
                          ? 'border-blue-600 dark:border-blue-400 bg-blue-50/80 dark:bg-blue-900/30 shadow-md scale-[1.02]'
                          : 'border-gray-200 dark:border-blue-900/40 hover:border-blue-300'
                      }`}
                    >
                      <div className="w-full aspect-video rounded-xl border border-gray-700 bg-[#12092b] shadow-xs overflow-hidden relative">
                        <div className="absolute inset-x-2 top-2 h-2 bg-[#23134d] rounded-sm"></div>
                        <div className="absolute inset-x-2 top-6 h-8 bg-[#1a0e3b] rounded-sm border border-blue-900/40"></div>
                      </div>
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="material-symbols-outlined text-blue-400 text-lg">dark_mode</span>
                        <span className={`font-label-md text-sm font-bold ${selectedTheme === 'dark' ? 'text-blue-700 dark:text-blue-300' : 'text-on-surface-variant dark:text-gray-300'}`}>
                          Dark
                        </span>
                      </div>
                    </button>

                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-6">
                  <div className="flex-1">
                    <label className="block font-label-md text-label-md font-bold text-on-surface dark:text-white mb-2" htmlFor="language">
                      Language
                    </label>
                    <select
                      value={selectedLanguage}
                      onChange={(e) => handleLanguageSelect(e.target.value)}
                      className="w-full rounded-xl border-outline-variant/50 dark:border-blue-900/40 bg-surface-container-lowest dark:bg-[#1a0e3b] text-on-surface dark:text-white font-body-md focus:ring-primary focus:border-primary shadow-xs p-3 border cursor-pointer outline-none"
                      id="language"
                    >
                      <option value="English (US)">English (US)</option>
                      <option value="Spanish (ES)">Spanish (ES)</option>
                      <option value="French (FR)">French (FR)</option>
                      <option value="German (DE)">German (DE)</option>
                      <option value="Hindi (IN)">Hindi (IN)</option>
                      <option value="Japanese (JP)">Japanese (JP)</option>
                    </select>
                  </div>
                  <div className="flex-1">
                    <label className="block font-label-md text-label-md font-bold text-on-surface dark:text-white mb-2" htmlFor="region">
                      Region (Data Center)
                    </label>
                    <select
                      value={selectedRegion}
                      onChange={(e) => setSelectedRegion(e.target.value)}
                      className="w-full rounded-xl border-outline-variant/50 dark:border-blue-900/40 bg-surface-container-lowest dark:bg-[#1a0e3b] text-on-surface dark:text-white font-body-md focus:ring-primary focus:border-primary shadow-xs p-3 border cursor-pointer outline-none"
                      id="region"
                    >
                      <option value="North America (US East)">North America (US East - N. Virginia)</option>
                      <option value="North America (US West)">North America (US West - Oregon)</option>
                      <option value="Europe (Frankfurt)">Europe (Frankfurt)</option>
                      <option value="Europe (London)">Europe (London)</option>
                      <option value="Asia Pacific (Tokyo)">Asia Pacific (Tokyo)</option>
                      <option value="India (Mumbai)">India (Mumbai)</option>
                      <option value="South America (São Paulo)">South America (São Paulo)</option>
                    </select>
                  </div>
                </div>
              </section>
            )}

            {/* Success Banner */}
            {saveBanner && (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 font-bold text-sm rounded-2xl flex items-center justify-between animate-in fade-in duration-200">
                <span>{saveBanner}</span>
                <span className="material-symbols-outlined text-lg">check_circle</span>
              </div>
            )}

            {/* Save Action */}
            <div className="flex justify-end pt-2 pb-8">
              <button
                onClick={handleSaveChanges}
                className="bg-primary text-on-primary font-label-md text-label-md py-3 px-8 rounded-xl hover:bg-primary-container hover:text-on-primary-container transition-all shadow-[0_4px_14px_0_rgba(51,3,85,0.39)] cursor-pointer flex items-center gap-2 font-bold"
              >
                <span className="material-symbols-outlined text-base">save</span>
                <span>Save Changes</span>
              </button>
            </div>

          </div>
        </div>
      </div>
    
      
    </>
  );
};