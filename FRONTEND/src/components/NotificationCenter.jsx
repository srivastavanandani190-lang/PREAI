import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

// Initial pre-populated notifications combining Interview events & Feature announcements
const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif_security_password',
    type: 'feature',
    title: 'Security Alert: Account Password Updated',
    message: 'Your account password was updated successfully. Your new credentials are encrypted and active for future logins.',
    timestamp: new Date().toISOString(),
    isRead: false,
    actionUrl: '/setting',
    actionText: 'Security Settings',
    category: 'Features'
  },
  {
    id: 'notif_1',
    type: 'interview',
    title: 'Mock Interview Evaluation Ready',
    message: 'Your Software Engineering mock interview session has been analyzed. Score: 86/100 (Mastered).',
    timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(), // 15 mins ago
    isRead: false,
    actionUrl: '/history',
    actionText: 'View Analysis',
    category: 'Interviews'
  },
  {
    id: 'notif_2',
    type: 'feature',
    title: 'New Feature: 25-Question Domain Banks',
    message: 'Google Gemini AI interviewer expanded with 25 authentic technical questions across 7 engineering domains!',
    timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(), // 45 mins ago
    isRead: false,
    actionUrl: '/mockinterview',
    actionText: 'Try AI Interview',
    category: 'Features'
  },
  {
    id: 'notif_3',
    type: 'interview',
    title: 'Skill Practice Recommendation',
    message: 'AI noticed potential improvement in System Design consistent hashing. Recommended 10-min review session.',
    timestamp: new Date(Date.now() - 3 * 3600 * 1000).toISOString(), // 3 hours ago
    isRead: false,
    actionUrl: '/mockinterview?domain=System%20Design',
    actionText: 'Start Prep',
    category: 'Interviews'
  },
  {
    id: 'notif_4',
    type: 'feature',
    title: 'Voice-Based AI Interviewer Live',
    message: 'Experience hands-free, real-time voice speech recognition and audio synthesis with Google Gemini 1.5 Flash.',
    timestamp: new Date(Date.now() - 12 * 3600 * 1000).toISOString(), // 12 hours ago
    isRead: true,
    actionUrl: '/mockinterview',
    actionText: 'Launch Voice AI',
    category: 'Features'
  },
  {
    id: 'notif_5',
    type: 'interview',
    title: 'Domain Readiness Milestone',
    message: 'Congratulations! Your overall readiness score across 7 engineering fields reached 82/100.',
    timestamp: new Date(Date.now() - 24 * 3600 * 1000).toISOString(), // 1 day ago
    isRead: true,
    actionUrl: '/history',
    actionText: 'Check Analytics',
    category: 'Interviews'
  }
];

export const NotificationCenter = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('all'); // 'all', 'interview', 'feature'
  const [notifications, setNotifications] = useState(() => {
    try {
      const saved = localStorage.getItem('prepai_notifications');
      return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
    } catch {
      return INITIAL_NOTIFICATIONS;
    }
  });
  const [toast, setToast] = useState(null);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Save to localStorage whenever notifications state changes
  useEffect(() => {
    try {
      localStorage.setItem('prepai_notifications', JSON.stringify(notifications));
    } catch (e) {
      console.warn('Failed to save notifications to localStorage:', e);
    }
  }, [notifications]);

  // Listen for custom real-time notification events dispatched across the app
  useEffect(() => {
    const handleNewNotif = (e) => {
      const { title, message, type = 'interview', actionUrl = '/history', actionText = 'View Details' } = e.detail || {};
      const newNotif = {
        id: `notif_${Date.now()}`,
        type,
        title: title || 'New Notification',
        message: message || 'You have a new update from PrepAI.',
        timestamp: new Date().toISOString(),
        isRead: false,
        actionUrl,
        actionText,
        category: type === 'feature' ? 'Features' : 'Interviews'
      };

      setNotifications(prev => [newNotif, ...prev]);

      // Trigger floating live toast
      setToast(newNotif);
      setTimeout(() => {
        setToast(prev => (prev?.id === newNotif.id ? null : prev));
      }, 5000);
    };

    window.addEventListener('prepai-notification', handleNewNotif);
    return () => window.removeEventListener('prepai-notification', handleNewNotif);
  }, []);

  // Periodic real-time feature tip simulation (every 90s if unread count is low)
  useEffect(() => {
    const interval = setInterval(() => {
      const featureTips = [
        {
          title: 'Tip: Interactive Domain Cards',
          message: 'Did you know? Clicking any domain card on your History page instantly filters your analytics and launches targeted mocks.',
          actionUrl: '/history',
          actionText: 'Explore History'
        },
        {
          title: 'Tip: Gemini 1.5 Flash Speed',
          message: 'Our backend uses Gemini 1.5 Flash for sub-second interview responses and real-time speech evaluation.',
          actionUrl: '/mockinterview',
          actionText: 'Test Speed'
        },
        {
          title: 'New Question Bank: Mechanical & Embedded',
          message: '25 new questions added covering FEA distortion energy, ISR bare-metal barriers, and CAN bus arbitration.',
          actionUrl: '/mockinterview?domain=Embedded%20Systems',
          actionText: 'Try Embedded Mock'
        }
      ];

      // Random chance to push a feature tip if popup isn't currently open
      if (Math.random() > 0.4) {
        const tip = featureTips[Math.floor(Math.random() * featureTips.length)];
        window.dispatchEvent(new CustomEvent('prepai-notification', {
          detail: { ...tip, type: 'feature' }
        }));
      }
    }, 90000);

    return () => clearInterval(interval);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const markAsRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const handleNotificationClick = (notif) => {
    markAsRead(notif.id);
    setIsOpen(false);
    if (notif.actionUrl) {
      navigate(notif.actionUrl);
    }
  };

  const filteredNotifications = notifications.filter(n => {
    if (activeTab === 'interview') return n.type === 'interview';
    if (activeTab === 'feature') return n.type === 'feature';
    return true;
  });

  const formatTime = (isoString) => {
    try {
      const diffMs = Date.now() - new Date(isoString).getTime();
      const mins = Math.floor(diffMs / 60000);
      if (mins < 1) return 'Just now';
      if (mins < 60) return `${mins}m ago`;
      const hours = Math.floor(mins / 60);
      if (hours < 24) return `${hours}h ago`;
      const days = Math.floor(hours / 24);
      return `${days}d ago`;
    } catch {
      return 'Recent';
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      
      {/* Bell Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-gray-700 hover:text-blue-800 hover:bg-blue-50 p-2 rounded-full transition-all flex items-center justify-center relative outline-none cursor-pointer"
        title="Notifications & Feature Updates"
      >
        <span className="material-symbols-outlined text-[22px]">notifications</span>
        
        {/* Unread Red Badge */}
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-rose-500 text-white text-[10px] font-black items-center justify-center">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          </span>
        )}
      </button>

      {/* Notifications Dropdown Panel */}
      {isOpen && (
        <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-white dark:bg-[#004F98] border border-gray-200 dark:border-[#004F98] rounded-3xl shadow-2xl z-50 overflow-hidden animate-in fade-in duration-200">
          
          {/* Header */}
          <div className="p-4 border-b border-gray-100 dark:border-blue-900/40 flex items-center justify-between bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-950 text-white">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-blue-300">notifications_active</span>
              <h3 className="font-extrabold text-sm tracking-tight">Notifications</h3>
              {unreadCount > 0 && (
                <span className="bg-blue-500/40 text-blue-200 border border-blue-400/40 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {unreadCount} new
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="text-[11px] text-blue-200 hover:text-white font-medium hover:underline cursor-pointer"
                >
                  Mark read
                </button>
              )}
              <button
                onClick={clearAll}
                className="text-[11px] text-blue-300 hover:text-white font-medium hover:underline cursor-pointer"
              >
                Clear all
              </button>
            </div>
          </div>

          {/* Filter Tabs (Transparent Background - Underline Indicator Only) */}
          <div className="flex border-b border-gray-200 dark:border-blue-900/50 bg-transparent px-3 pt-2 text-xs font-bold gap-2">
            <button
              onClick={() => setActiveTab('all')}
              className={`flex-1 pb-2 pt-1 transition-all cursor-pointer text-center bg-transparent border-b-2 ${
                activeTab === 'all'
                  ? 'border-blue-600 dark:border-blue-400 text-blue-700 dark:text-white font-extrabold'
                  : 'border-transparent text-gray-500 dark:text-blue-100/70 hover:text-blue-700 dark:hover:text-white'
              }`}
            >
              All ({notifications.length})
            </button>
            <button
              onClick={() => setActiveTab('interview')}
              className={`flex-1 pb-2 pt-1 transition-all cursor-pointer text-center bg-transparent border-b-2 ${
                activeTab === 'interview'
                  ? 'border-blue-600 dark:border-blue-400 text-blue-700 dark:text-white font-extrabold'
                  : 'border-transparent text-gray-500 dark:text-blue-100/70 hover:text-blue-700 dark:hover:text-white'
              }`}
            >
              Interviews ({notifications.filter(n => n.type === 'interview').length})
            </button>
            <button
              onClick={() => setActiveTab('feature')}
              className={`flex-1 pb-2 pt-1 transition-all cursor-pointer text-center bg-transparent border-b-2 ${
                activeTab === 'feature'
                  ? 'border-blue-600 dark:border-blue-400 text-blue-700 dark:text-white font-extrabold'
                  : 'border-transparent text-gray-500 dark:text-blue-100/70 hover:text-blue-700 dark:hover:text-white'
              }`}
            >
              Features ({notifications.filter(n => n.type === 'feature').length})
            </button>
          </div>

          {/* Notification List */}
          <div className="max-h-80 overflow-y-auto divide-y divide-gray-100 dark:divide-blue-900/30">
            {filteredNotifications.length === 0 ? (
              <div className="py-8 text-center px-4">
                <span className="material-symbols-outlined text-gray-300 dark:text-blue-200/50 text-4xl mb-1">notifications_off</span>
                <p className="text-xs font-bold text-gray-700 dark:text-white">No notifications in this tab</p>
                <p className="text-[11px] text-gray-500 dark:text-blue-100 mt-0.5">Interview evaluation events and feature updates will appear here.</p>
              </div>
            ) : (
              filteredNotifications.map((notif) => (
                <div
                  key={notif.id}
                  onClick={() => handleNotificationClick(notif)}
                  className={`p-3.5 transition-colors cursor-pointer flex gap-3 relative group ${
                    !notif.isRead
                      ? 'bg-blue-50/60 dark:bg-blue-950/40 hover:bg-blue-100/70 dark:hover:bg-blue-900/50'
                      : 'hover:bg-gray-50 dark:hover:bg-blue-950/20'
                  }`}
                >
                  {/* Category Icon */}
                  <div className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 shadow-xs ${
                    notif.type === 'interview'
                      ? 'bg-blue-100 dark:bg-blue-900/60 text-blue-800 dark:text-blue-200 border border-blue-200 dark:border-blue-700/50'
                      : 'bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-200 border border-amber-200 dark:border-amber-700/50'
                  }`}>
                    <span className="material-symbols-outlined text-lg">
                      {notif.type === 'interview' ? 'video_camera_front' : 'auto_awesome'}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <h4 className={`text-xs truncate ${!notif.isRead ? 'text-gray-900 dark:text-white font-extrabold' : 'text-gray-700 dark:text-slate-200 font-bold'}`}>
                        {notif.title}
                      </h4>
                      <span className="text-[10px] text-gray-400 dark:text-slate-400 font-medium shrink-0">
                        {formatTime(notif.timestamp)}
                      </span>
                    </div>

                    <p className="text-[11px] text-gray-600 dark:text-slate-300 mt-0.5 line-clamp-2 leading-snug">
                      {notif.message}
                    </p>

                    {/* Action CTA Button */}
                    {notif.actionText && (
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-blue-700 dark:text-blue-300 hover:text-blue-900 dark:hover:text-blue-200 mt-1.5">
                        <span>{notif.actionText}</span>
                        <span className="material-symbols-outlined text-[12px]">chevron_right</span>
                      </span>
                    )}
                  </div>

                  {/* Unread indicator dot */}
                  {!notif.isRead && (
                    <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400 shrink-0 self-center"></span>
                  )}
                </div>
              ))
            )}
          </div>

          {/* Footer Quick Action */}
          <div className="p-2.5 bg-gray-50 dark:bg-[#180b38] border-t border-gray-100 dark:border-blue-900/40 text-center">
            <button
              onClick={() => {
                window.dispatchEvent(new CustomEvent('prepai-notification', {
                  detail: {
                    title: 'Live Real-Time Notification',
                    message: 'Simulated real-time interview evaluation event received!',
                    type: 'interview',
                    actionUrl: '/history',
                    actionText: 'View Session'
                  }
                }));
              }}
              className="text-xs font-bold text-blue-700 dark:text-blue-300 hover:text-blue-900 dark:hover:text-white transition-colors flex items-center justify-center gap-1.5 w-full cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">notifications_active</span>
              <span>Test Live Notification Event</span>
            </button>
          </div>

        </div>
      )}

      {/* Floating Live Toast Popup */}
      {toast && (
        <div className="fixed top-20 right-6 z-50 bg-gray-900 text-white p-4 rounded-2xl shadow-2xl border border-blue-500/40 max-w-sm w-full animate-in slide-in-from-top-5 duration-300 flex items-start gap-3">
          <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-white text-lg">
              {toast.type === 'interview' ? 'video_camera_front' : 'auto_awesome'}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-white">{toast.title}</p>
            <p className="text-[11px] text-gray-300 mt-0.5 line-clamp-2 leading-relaxed">{toast.message}</p>
            <button
              onClick={() => {
                setToast(null);
                if (toast.actionUrl) navigate(toast.actionUrl);
              }}
              className="mt-2 text-[10px] font-extrabold text-blue-300 hover:text-white uppercase tracking-wider flex items-center gap-1"
            >
              <span>{toast.actionText || 'View'}</span>
              <span className="material-symbols-outlined text-[12px]">arrow_forward</span>
            </button>
          </div>
          <button
            onClick={() => setToast(null)}
            className="text-gray-400 hover:text-white p-1"
          >
            <span className="material-symbols-outlined text-sm">close</span>
          </button>
        </div>
      )}

    </div>
  );
};
