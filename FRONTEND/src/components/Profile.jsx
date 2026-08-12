import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { NotificationCenter } from './NotificationCenter.jsx';
import { ThemeToggle } from './ThemeToggle.jsx';
import { t } from '../services/languageService.js';
import screenLogo from './screen.png';
import { useProfileStore } from '../store/useProfileStore.js';

const COUNTRIES_LIST = [
  "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan",
  "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia",
  "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cambodia", "Cameroon",
  "Canada", "Chile", "China", "Colombia", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czech Republic", "Denmark",
  "Djibouti", "Dominican Republic", "Ecuador", "Egypt", "El Salvador", "Estonia", "Ethiopia", "Fiji", "Finland",
  "France", "Georgia", "Germany", "Ghana", "Greece", "Guatemala", "Honduras", "Hong Kong", "Hungary", "Iceland",
  "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", "Jamaica", "Japan", "Jordan", "Kazakhstan",
  "Kenya", "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Libya", "Liechtenstein", "Lithuania", "Luxembourg",
  "Madagascar", "Malaysia", "Maldives", "Mali", "Malta", "Mexico", "Moldova", "Monaco", "Mongolia", "Montenegro",
  "Morocco", "Mozambique", "Myanmar", "Namibia", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Nigeria",
  "North Macedonia", "Norway", "Oman", "Pakistan", "Palestine", "Panama", "Paraguay", "Peru", "Philippines", "Poland",
  "Portugal", "Qatar", "Romania", "Russia", "Rwanda", "Saudi Arabia", "Senegal", "Serbia", "Singapore", "Slovakia",
  "Slovenia", "South Africa", "South Korea", "Spain", "Sri Lanka", "Sudan", "Sweden", "Switzerland", "Syria",
  "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Tunisia", "Turkey", "Turkmenistan", "Uganda", "Ukraine",
  "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan", "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe"
];

export const Profile = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [, setLangState] = useState(Date.now());

  const DEFAULT_AVATAR = screenLogo;

  const [streakStats, setStreakStats] = useState({
    totalInterviews: 5,
    streakDays: 5,
    weeklyActivity: [
      { day: 'W', active: true, isToday: false },
      { day: 'T', active: true, isToday: false },
      { day: 'F', active: true, isToday: false },
      { day: 'S', active: true, isToday: false },
      { day: 'S', active: true, isToday: false },
      { day: 'M', active: true, isToday: false },
      { day: 'T', active: false, isToday: true }
    ]
  });

  useEffect(() => {
    const handleLangChange = () => setLangState(Date.now());
    window.addEventListener('prepai-language-change', handleLangChange);
    return () => {
      window.removeEventListener('prepai-language-change', handleLangChange);
    };
  }, []);

  const avatarFileInputRef = useRef(null);
  const resumeFileInputRef = useRef(null);
  const [saveBanner, setSaveBanner] = useState('');
  const profile = useProfileStore(state => state.profile);
  const updateProfile = useProfileStore(state => state.updateProfile);

  const [fullName, setFullName] = useState(profile.fullName || '');
  const [targetRole, setTargetRole] = useState(profile.targetRole || '');
  const [email, setEmail] = useState(profile.email || '');
  const [phone, setPhone] = useState(profile.phone || '');
  const [location, setLocation] = useState((profile.city || '') + (profile.stateName ? ', ' + profile.stateName : ''));
  const [city, setCity] = useState(profile.city || '');
  const [stateName, setStateName] = useState(profile.stateName || '');
  const [pincode, setPincode] = useState(profile.pincode || '');
  const [country, setCountry] = useState(profile.country || '');
  const [showCountrySuggestions, setShowCountrySuggestions] = useState(false);
  const filteredCountries = country.trim().length >= 2
    ? COUNTRIES_LIST.filter(c => c.toLowerCase().includes(country.trim().toLowerCase()))
    : [];
  const [age, setAge] = useState(profile.age || '');
  const [sex, setSex] = useState(profile.sex || '');
  const [linkedin, setLinkedin] = useState(profile.linkedin || '');
  const [github, setGithub] = useState(profile.github || '');
  const [leetcode, setLeetcode] = useState(profile.leetcode || '');
  const [gfg, setGfg] = useState(profile.gfg || '');
  const [summary, setSummary] = useState(profile.summary || '');

  const [resumeFileName, setResumeFileName] = useState(() => {
    try { return localStorage.getItem('prepai_user_resume_name') || 'Resume.pdf'; } catch { return 'Resume.pdf'; }
  });
  const [resumeLastUpdated, setResumeLastUpdated] = useState(() => {
    try { return localStorage.getItem('prepai_user_resume_updated') || '2 days ago'; } catch { return '2 days ago'; }
  });

  useEffect(() => {
    setFullName(profile.fullName || '');
    setTargetRole(profile.targetRole || '');
    setEmail(profile.email || '');
    setPhone(profile.phone || '');
    setCity(profile.city || '');
    setStateName(profile.stateName || '');
    setPincode(profile.pincode || '');
    setCountry(profile.country || '');
    setAge(profile.age || '');
    setSex(profile.sex || '');
    setLinkedin(profile.linkedin || '');
    setGithub(profile.github || '');
    setLeetcode(profile.leetcode || '');
    setGfg(profile.gfg || '');
    setSummary(profile.summary || '');
  }, [profile]);

  const handleAvatarUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { alert('Image file size must be under 5MB.'); return; }
      const reader = new FileReader();
      reader.onloadend = () => { updateProfile({ avatarUrl: reader.result }); };
      reader.readAsDataURL(file);
    }
  };

  const handleResumeUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) { alert('Resume file size must be under 10MB.'); return; }
      const reader = new FileReader();
      reader.onloadend = () => {
        setResumeFileName(file.name);
        setResumeLastUpdated('Just now');
        localStorage.setItem('prepai_user_resume_name', file.name);
        localStorage.setItem('prepai_user_resume_updated', 'Just now');
        localStorage.setItem('prepai_user_resume_data', reader.result);
        setSaveBanner('✓ Resume uploaded successfully: ' + file.name);
        setTimeout(() => setSaveBanner(''), 4000);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleResumeDownload = () => {
    try {
      const storedData = localStorage.getItem('prepai_user_resume_data');
      const storedName = localStorage.getItem('prepai_user_resume_name') || resumeFileName || 'Resume.pdf';
      if (storedData) {
        const a = document.createElement('a');
        a.href = storedData;
        a.download = storedName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } else {
        const content = 'Resume: ' + fullName + '\nRole: ' + targetRole + '\nEmail: ' + email;
        const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = storedName.replace(/\.pdf$/i, '.txt');
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }
      setSaveBanner('✓ Downloading: ' + storedName);
      setTimeout(() => setSaveBanner(''), 4000);
    } catch (err) {
      console.error('Failed to download resume:', err);
      alert('Error downloading resume file.');
    }
  };

  const handleSaveContext = async (e) => {
    if (e) e.preventDefault();
    try {
      localStorage.setItem('prepai_user_linkedin', linkedin.trim());
      localStorage.setItem('prepai_user_github', github.trim());
      localStorage.setItem('prepai_user_leetcode', leetcode.trim());
      localStorage.setItem('prepai_user_gfg', gfg.trim());
      localStorage.setItem('prepai_user_summary', summary.trim());
      localStorage.setItem('prepai_user_resume_name', resumeFileName);
      localStorage.setItem('prepai_user_resume_updated', resumeLastUpdated);

      await updateProfile({ linkedin: linkedin.trim(), github: github.trim(), leetcode: leetcode.trim(), gfg: gfg.trim(), summary: summary.trim() });

      window.dispatchEvent(new CustomEvent('prepai-notification', {
        detail: { title: 'Professional Context Updated', message: 'Platform profiles saved for AI tailoring.', type: 'success' }
      }));
      setSaveBanner('✓ Professional & Coding Profiles saved successfully!');
      setTimeout(() => setSaveBanner(''), 4000);
    } catch (err) {
      console.error('Failed to save context:', err);
      setSaveBanner('⚠️ Error saving. Please try again.');
      setTimeout(() => setSaveBanner(''), 4000);
    }
  };

  const handleSaveProfile = async (e) => {
    if (e) e.preventDefault();
    try {
      const parts = fullName.trim().split(' ');
      const fn = parts[0] || 'Nandani';
      const ln = parts.slice(1).join(' ') || 'Johnson';
      const fullLocationStr = [city.trim(), stateName.trim(), pincode.trim(), country.trim()].filter(Boolean).join(', ');
      localStorage.setItem('prepai_user_fullName', fullName.trim());
      localStorage.setItem('prepai_user_firstName', fn);
      localStorage.setItem('prepai_user_lastName', ln);
      localStorage.setItem('prepai_user_targetRole', targetRole.trim());
      localStorage.setItem('prepai_user_email', email.trim());
      localStorage.setItem('prepai_user_phone', phone.trim());
      localStorage.setItem('prepai_user_city', city.trim());
      localStorage.setItem('prepai_user_state', stateName.trim());
      localStorage.setItem('prepai_user_pincode', pincode.trim());
      localStorage.setItem('prepai_user_country', country.trim());
      localStorage.setItem('prepai_user_location', fullLocationStr);
      setLocation(fullLocationStr);
      localStorage.setItem('prepai_user_age', age.trim());
      localStorage.setItem('prepai_user_sex', sex);
      localStorage.setItem('prepai_user_linkedin', linkedin.trim());
      localStorage.setItem('prepai_user_github', github.trim());
      localStorage.setItem('prepai_user_leetcode', leetcode.trim());
      localStorage.setItem('prepai_user_gfg', gfg.trim());
      localStorage.setItem('prepai_user_summary', summary.trim());

      await updateProfile({
        fullName: fullName.trim(), targetRole: targetRole.trim(), email: email.trim(),
        phone: phone.trim(), city: city.trim(), stateName: stateName.trim(),
        pincode: pincode.trim(), country: country.trim(), age: age.trim(), sex,
        linkedin: linkedin.trim(), github: github.trim(), leetcode: leetcode.trim(),
        gfg: gfg.trim(), summary: summary.trim()
      });

      window.dispatchEvent(new CustomEvent('prepai-notification', {
        detail: { title: 'Profile Settings Saved', message: 'Profile for ' + fullName.trim() + ' updated!', type: 'feature', actionUrl: '/profile', actionText: 'View Profile' }
      }));
      setSaveBanner('✓ Profile changes saved successfully for ' + fullName.trim() + '!');
      setTimeout(() => setSaveBanner(''), 4000);
    } catch (err) {
      console.error('Error saving profile:', err);
      setSaveBanner('⚠️ Error saving profile. Please try again.');
      setTimeout(() => setSaveBanner(''), 4000);
    }
  };

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const chartRef = useRef(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  return (
    <>
      <style dangerouslySetInnerHTML={{
        __html: `
          .glass-panel {
              background: rgba(255, 255, 255, 0.6);
              backdrop-filter: blur(20px);
              -webkit-backdrop-filter: blur(20px);
              border: 1px solid rgba(255, 255, 255, 0.3);
              box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          }
          .minimal-panel {
              background-color: #ffffff;
              border: 1.5px solid #F1F5F9;
          }
          .accent-border-positive {
              border-top: 4px solid #b8f63b;
          }
          .accent-border-neutral {
              border-top: 4px solid #bcc3ff;
          }
        `}} />
      


      {/* Mobile Nav Overlay */}
      <div
        onClick={toggleMenu}
        className={`fixed inset-0 bg-on-background/20 backdrop-blur-sm z-40 md:hidden transition-opacity ${isMobileMenuOpen ? 'block' : 'hidden'}`}
        id="mobile-overlay"
      ></div>

      {/* Main Content */}
      <main className="pt-16 min-h-screen pb-12 w-full flex-grow">
        <div className="w-full px-margin-mobile md:px-margin-desktop py-stack-lg flex flex-col gap-stack-lg">
          {/* Page Header */}
          <div>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary tracking-tight">{t('profileSettings')}</h1>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">Manage your personal information and professional context for AI interview tailoring.</p>
          </div>

          {/* Success / Status Banner Notification */}
          {saveBanner && (
            <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 px-5 py-3.5 rounded-xl font-body-md text-sm font-semibold flex items-center justify-between shadow-sm animate-in fade-in slide-in-from-top-2 duration-300">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-emerald-500 text-xl">check_circle</span>
                <span>{saveBanner}</span>
              </div>
              <button 
                type="button"
                onClick={() => setSaveBanner('')}
                className="text-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-200 p-1 rounded-lg transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>
          )}

          {/* Main Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-stack-lg">
            {/* Left Column (Identity & Badges) */}
            <div className="lg:col-span-4 flex flex-col gap-stack-md">
              {/* Profile Card */}
              <div className="bg-surface-container-lowest rounded-xl p-6 floating-card border border-outline-variant/30 flex flex-col items-center text-center relative overflow-hidden">
                {/* Decorative bg element */}
                <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-secondary-container to-transparent opacity-50 pointer-events-none"></div>
                <div className="relative group mt-4 mb-4">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-surface shadow-sm relative z-10 bg-surface-variant">
                    <img alt="User Profile Image" className="w-full h-full object-cover" src={profile.avatarUrl} />
                  </div>
                  <Link to="/setting" className="absolute bottom-0 right-0 w-8 h-8 bg-primary text-on-primary rounded-full flex items-center justify-center shadow-md hover:bg-primary-container transition-colors z-20 group-hover:scale-110 active:scale-95 border-2 border-surface" title="Edit Profile Settings">
                    <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>edit</span>
                  </Link>
                </div>
                <h2 className="font-headline-md text-headline-md text-on-background mb-1">{profile.fullName}</h2>
                <p className="font-body-md text-body-md text-on-surface-variant mb-1">{profile.email}</p>
                <div className="w-full h-px bg-outline-variant/30 my-2"></div>
                <div className="w-full flex justify-between items-center py-2 px-2 hover:bg-surface-container-low rounded-md transition-colors cursor-pointer">
                  <span className="font-label-md text-label-md text-on-surface-variant">{t('memberSince')}</span>
                  <span className="font-label-md text-label-md text-on-background">Oct 2023</span>
                </div>
                <div className="w-full flex justify-between items-center py-2 px-2 hover:bg-surface-container-low rounded-md transition-colors cursor-pointer">
                  <span className="font-label-md text-label-md text-on-surface-variant">{t('interviewsCompleted')}</span>
                  <span className="font-label-md text-label-md text-primary font-bold">{streakStats.totalInterviews}</span>
                </div>
              </div>

              {/* Dynamic Preparation Streak Widget */}
              <div className="bg-surface-container-lowest rounded-xl p-6 floating-card border border-outline-variant/30">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-label-md text-label-md text-on-background uppercase tracking-widest">{t('preparationStreak')}</h3>
                  <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
                </div>
                <div className="flex items-end gap-2 mb-4">
                  <span className="font-display-lg text-display-lg text-primary leading-none">{streakStats.streakDays}</span>
                  <span className="font-body-md text-body-md text-on-surface-variant pb-1">
                    {streakStats.streakDays === 1 ? 'Day Active' : 'Days Active'} ({streakStats.totalInterviews} Total Sessions)
                  </span>
                </div>
                <div className="flex justify-between items-center w-full mt-6">
                  {streakStats.weeklyActivity.map((item, idx) => (
                    <React.Fragment key={idx}>
                      <div className="flex flex-col items-center gap-2">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-sm relative ${
                          item.active 
                            ? 'bg-primary text-on-primary font-bold' 
                            : 'bg-surface-container border border-outline-variant/50 text-on-surface-variant'
                        }`}>
                          {item.isToday && <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-secondary rounded-full border border-surface"></span>}
                          {item.active ? (
                            <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                          ) : (
                            <span className="text-[11px] opacity-60">•</span>
                          )}
                        </div>
                        <span className={`font-label-md text-[10px] ${item.isToday ? 'text-primary font-bold' : 'text-on-surface-variant'}`}>{item.day}</span>
                      </div>
                      {idx < streakStats.weeklyActivity.length - 1 && (
                        <div className={`w-full h-1 rounded-full mx-1 ${item.active && streakStats.weeklyActivity[idx+1]?.active ? 'bg-primary' : 'bg-outline-variant/30'}`}></div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column (Forms & Details) */}
            <div className="lg:col-span-8 flex flex-col gap-stack-lg">
              
              {/* Save Success Banner */}
              {saveBanner && (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 font-bold text-sm rounded-xl flex items-center justify-between animate-in fade-in duration-200 shadow-sm">
                  <span>{saveBanner}</span>
                  <span className="material-symbols-outlined text-lg">check_circle</span>
                </div>
              )}

              {/* Personal Information Form */}
              <form onSubmit={handleSaveProfile} className="bg-surface-container-lowest rounded-xl p-6 lg:p-8 floating-card border border-outline-variant/30">
                <div className="flex justify-between items-center mb-6 border-b border-outline-variant/30 pb-4">
                  <div>
                    <h2 className="font-headline-md text-headline-md text-on-background">Personal Information</h2>
                    <p className="text-xs text-on-surface-variant mt-0.5">Your personal identity and demographics</p>
                  </div>
                  <button type="submit" className="bg-primary text-on-primary font-label-md text-label-md px-5 py-2 rounded-lg hover:bg-primary-container hover:text-on-primary-container transition-all shadow-sm flex items-center gap-2 cursor-pointer font-bold">
                    <span className="material-symbols-outlined text-base">save</span>
                    <span>Save Changes</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
                  {/* Field: Full Name */}
                  <div className="flex flex-col gap-2">
                    <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="fullName">Full Name</label>
                    <div className="relative input-glow rounded-lg">
                      <input 
                        className="w-full bg-[#004F98] border border-[#004F98] rounded-lg py-2.5 px-4 text-body-md font-body-md text-white placeholder:text-blue-200 focus:outline-none transition-all" 
                        id="fullName" 
                        type="text" 
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter full name"
                      />
                    </div>
                  </div>

                  {/* Field: Target Role */}
                  <div className="flex flex-col gap-2">
                    <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="targetRole">Current Target Role</label>
                    <div className="relative input-glow rounded-lg">
                      <input 
                        className="w-full bg-[#004F98] border border-[#004F98] rounded-lg py-2.5 px-4 text-body-md font-body-md text-white placeholder:text-blue-200 focus:outline-none transition-all" 
                        id="targetRole" 
                        type="text" 
                        value={targetRole}
                        onChange={(e) => setTargetRole(e.target.value)}
                        placeholder="e.g. Senior Backend Engineer"
                      />
                    </div>
                  </div>

                  {/* Field: Email */}
                  <div className="flex flex-col gap-2">
                    <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="email">Email Address</label>
                    <div className="relative input-glow rounded-lg">
                      <span className="material-symbols-outlined absolute left-3 top-3 text-white text-[20px]">mail</span>
                      <input 
                        className="w-full bg-[#004F98] border border-[#004F98] rounded-lg py-2.5 pl-10 pr-4 text-body-md font-body-md text-white placeholder:text-blue-200 focus:outline-none transition-all" 
                        id="email" 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter email address"
                      />
                    </div>
                  </div>

                  {/* Field: Phone */}
                  <div className="flex flex-col gap-2">
                    <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="phone">Phone Number</label>
                    <div className="relative input-glow rounded-lg">
                      <span className="material-symbols-outlined absolute left-3 top-3 text-white text-[20px]">phone</span>
                      <input 
                        className="w-full bg-[#004F98] border border-[#004F98] rounded-lg py-2.5 pl-10 pr-4 text-body-md font-body-md text-white placeholder:text-blue-200 focus:outline-none transition-all" 
                        id="phone" 
                        type="tel" 
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter phone number"
                      />
                    </div>
                  </div>

                  {/* NEW Field: Age */}
                  <div className="flex flex-col gap-2">
                    <label className="font-label-md text-label-md text-on-surface-variant flex items-center gap-1" htmlFor="age">
                      <span className="material-symbols-outlined text-[18px]">cake</span>
                      <span>Age</span>
                    </label>
                    <div className="relative input-glow rounded-lg">
                      <input 
                        className="w-full bg-[#004F98] border border-[#004F98] rounded-lg py-2.5 px-4 text-body-md font-body-md text-white placeholder:text-blue-200 focus:outline-none transition-all" 
                        id="age" 
                        type="number" 
                        min="16" 
                        max="100"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        placeholder="Enter age (e.g. 28)"
                      />
                    </div>
                  </div>

                  {/* NEW Field: Sex / Gender */}
                  <div className="flex flex-col gap-2">
                    <label className="font-label-md text-label-md text-on-surface-variant flex items-center gap-1" htmlFor="sex">
                      <span className="material-symbols-outlined text-[18px]">wc</span>
                      <span>Sex / Gender</span>
                    </label>
                    <div className="relative input-glow rounded-lg">
                      <select 
                        className="w-full bg-[#004F98] border border-[#004F98] rounded-lg py-2.5 px-4 text-body-md font-body-md text-white focus:outline-none transition-all cursor-pointer outline-none" 
                        id="sex"
                        value={sex}
                        onChange={(e) => setSex(e.target.value)}
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Non-Binary">Non-Binary</option>
                        <option value="Prefer not to say">Prefer not to say</option>
                      </select>
                    </div>
                  </div>

                  {/* Address Breakdown: City / District */}
                  <div className="flex flex-col gap-2">
                    <label className="font-label-md text-label-md text-on-surface-variant flex items-center gap-1" htmlFor="city">
                      <span className="material-symbols-outlined text-[18px]">location_city</span>
                      <span>City / District</span>
                    </label>
                    <div className="relative input-glow rounded-lg">
                      <input 
                        className="w-full bg-[#004F98] border border-[#004F98] rounded-lg py-2.5 px-4 text-body-md font-body-md text-white placeholder:text-blue-200 focus:outline-none transition-all" 
                        id="city" 
                        type="text" 
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g. San Francisco or Mumbai"
                      />
                    </div>
                  </div>

                  {/* Address Breakdown: State / Province */}
                  <div className="flex flex-col gap-2">
                    <label className="font-label-md text-label-md text-on-surface-variant flex items-center gap-1" htmlFor="stateName">
                      <span className="material-symbols-outlined text-[18px]">map</span>
                      <span>State / Province</span>
                    </label>
                    <div className="relative input-glow rounded-lg">
                      <input 
                        className="w-full bg-[#004F98] border border-[#004F98] rounded-lg py-2.5 px-4 text-body-md font-body-md text-white placeholder:text-blue-200 focus:outline-none transition-all" 
                        id="stateName" 
                        type="text" 
                        value={stateName}
                        onChange={(e) => setStateName(e.target.value)}
                        placeholder="e.g. California or Maharashtra"
                      />
                    </div>
                  </div>

                  {/* Address Breakdown: PIN Code / Zip Code */}
                  <div className="flex flex-col gap-2">
                    <label className="font-label-md text-label-md text-on-surface-variant flex items-center gap-1" htmlFor="pincode">
                      <span className="material-symbols-outlined text-[18px]">pin</span>
                      <span>PIN Code / Zip Code</span>
                    </label>
                    <div className="relative input-glow rounded-lg">
                      <input 
                        className="w-full bg-[#004F98] border border-[#004F98] rounded-lg py-2.5 px-4 text-body-md font-body-md text-white placeholder:text-blue-200 focus:outline-none transition-all" 
                        id="pincode" 
                        type="text" 
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                        placeholder="e.g. 94105 or 400001"
                      />
                    </div>
                  </div>

                  {/* Address Breakdown: Country (with Autocomplete Suggestions) */}
                  <div className="flex flex-col gap-2 relative">
                    <label className="font-label-md text-label-md text-on-surface-variant flex items-center gap-1" htmlFor="country">
                      <span className="material-symbols-outlined text-[18px]">public</span>
                      <span>Country</span>
                    </label>
                    <div className="relative input-glow rounded-lg">
                      <input 
                        className="w-full bg-[#004F98] border border-[#004F98] rounded-lg py-2.5 px-4 text-body-md font-body-md text-white placeholder:text-blue-200 focus:outline-none transition-all" 
                        id="country" 
                        type="text" 
                        value={country}
                        onChange={(e) => {
                          setCountry(e.target.value);
                          setShowCountrySuggestions(true);
                        }}
                        onFocus={() => setShowCountrySuggestions(true)}
                        onBlur={() => setTimeout(() => setShowCountrySuggestions(false), 200)}
                        placeholder="Type 2-3 letters (e.g. Ind, Uni, Can...)"
                        autoComplete="off"
                      />

                      {/* Autocomplete Suggestions Dropdown Menu */}
                      {showCountrySuggestions && filteredCountries.length > 0 && (
                        <div className="absolute left-0 right-0 top-full mt-1.5 bg-white dark:bg-[#160c33] border border-gray-200 dark:border-blue-900/60 rounded-xl shadow-2xl z-50 max-h-52 overflow-y-auto py-1.5 animate-in fade-in duration-150">
                          <div className="px-3 py-1 text-[11px] font-bold text-gray-400 dark:text-blue-300/60 uppercase tracking-wider border-b border-gray-100 dark:border-blue-900/30 mb-1">
                            Suggested Countries ({filteredCountries.length})
                          </div>
                          {filteredCountries.map((cName) => (
                            <div
                              key={cName}
                              onMouseDown={() => {
                                setCountry(cName);
                                setShowCountrySuggestions(false);
                              }}
                              className="px-4 py-2 text-sm text-gray-800 dark:text-slate-100 hover:bg-blue-50 dark:hover:bg-blue-900/40 hover:text-white transition-colors cursor-pointer flex items-center gap-2"
                            >
                              <span className="material-symbols-outlined text-base text-blue-500">public</span>
                              <span>{cName}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                </div>
              </form>

              {/* Professional Context */}
              <div className="bg-surface-container-lowest rounded-xl p-6 lg:p-8 floating-card border border-outline-variant/30">
                <div className="mb-6 border-b border-outline-variant/30 pb-4">
                  <h2 className="font-headline-md text-headline-md text-on-background">Professional Context</h2>
                  <p className="font-body-md text-body-md text-on-surface-variant text-sm mt-1">This context is provided to the AI agent to tailor your interview questions.</p>
                </div>

                <div className="flex flex-col gap-6">
                  {/* Resume Management */}
                  <div className="flex flex-col gap-2">
                    <span className="font-label-md text-label-md text-on-surface-variant">Resume</span>
                    <input 
                      type="file" 
                      ref={resumeFileInputRef} 
                      accept=".pdf,.doc,.docx,.txt" 
                      className="hidden" 
                      onChange={handleResumeUpload} 
                    />
                    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                      <div className="flex-1 flex items-center gap-4 p-4 rounded-lg border border-outline-variant/50 bg-surface-container-low dark:bg-[#1a0e3b] w-full">
                        <div className="w-10 h-10 rounded bg-secondary/10 text-secondary flex items-center justify-center">
                          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>description</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-label-md text-label-md text-on-background dark:text-white truncate font-bold">{resumeFileName}</p>
                          <p className="font-body-md text-[12px] text-on-surface-variant dark:text-slate-300 mt-0.5">Last updated {resumeLastUpdated}</p>
                        </div>
                        <button 
                          type="button"
                          onClick={handleResumeDownload}
                          className="text-on-surface-variant hover:text-primary p-2 rounded-full hover:bg-surface-container transition-colors cursor-pointer"
                          title="Download Resume"
                        >
                          <span className="material-symbols-outlined text-[20px]">download</span>
                        </button>
                      </div>
                      <button 
                        type="button"
                        onClick={() => resumeFileInputRef.current && resumeFileInputRef.current.click()}
                        className="px-4 py-3 rounded-lg border border-dashed border-primary text-primary font-label-md text-label-md hover:bg-primary/5 transition-colors flex items-center gap-2 whitespace-nowrap w-full sm:w-auto justify-center cursor-pointer font-bold"
                      >
                        <span className="material-symbols-outlined text-[18px]">upload</span>
                        <span>Update Resume</span>
                      </button>
                    </div>
                  </div>

                  {/* Professional & Coding Platform Profiles Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* LinkedIn Link */}
                    <div className="flex flex-col gap-2">
                      <label className="font-label-md text-label-md text-on-surface-variant flex items-center gap-1.5" htmlFor="linkedin">
                        <span className="material-symbols-outlined text-[18px] text-blue-500">link</span>
                        <span>LinkedIn Profile URL</span>
                      </label>
                      <div className="relative input-glow rounded-lg">
                        <span className="material-symbols-outlined absolute left-3 top-3 text-white text-[20px]">link</span>
                        <input 
                          className="w-full bg-[#004F98] border border-[#004F98] rounded-lg py-2.5 pl-10 pr-4 text-body-md font-body-md text-white placeholder:text-blue-200 focus:outline-none transition-all" 
                          id="linkedin" 
                          type="url" 
                          value={linkedin}
                          onChange={(e) => setLinkedin(e.target.value)}
                          placeholder="https://linkedin.com/in/yourprofile"
                        />
                      </div>
                    </div>

                    {/* GitHub Link */}
                    <div className="flex flex-col gap-2">
                      <label className="font-label-md text-label-md text-on-surface-variant flex items-center gap-1.5" htmlFor="github">
                        <span className="material-symbols-outlined text-[18px] text-blue-400">code</span>
                        <span>GitHub Profile URL</span>
                      </label>
                      <div className="relative input-glow rounded-lg">
                        <span className="material-symbols-outlined absolute left-3 top-3 text-white text-[20px]">code</span>
                        <input 
                          className="w-full bg-[#004F98] border border-[#004F98] rounded-lg py-2.5 pl-10 pr-4 text-body-md font-body-md text-white placeholder:text-blue-200 focus:outline-none transition-all" 
                          id="github" 
                          type="url" 
                          value={github}
                          onChange={(e) => setGithub(e.target.value)}
                          placeholder="https://github.com/yourusername"
                        />
                      </div>
                    </div>

                    {/* LeetCode Link */}
                    <div className="flex flex-col gap-2">
                      <label className="font-label-md text-label-md text-on-surface-variant flex items-center gap-1.5" htmlFor="leetcode">
                        <span className="material-symbols-outlined text-[18px] text-amber-500">terminal</span>
                        <span>LeetCode Profile URL</span>
                      </label>
                      <div className="relative input-glow rounded-lg">
                        <span className="material-symbols-outlined absolute left-3 top-3 text-white text-[20px]">terminal</span>
                        <input 
                          className="w-full bg-[#004F98] border border-[#004F98] rounded-lg py-2.5 pl-10 pr-4 text-body-md font-body-md text-white placeholder:text-blue-200 focus:outline-none transition-all" 
                          id="leetcode" 
                          type="url" 
                          value={leetcode}
                          onChange={(e) => setLeetcode(e.target.value)}
                          placeholder="https://leetcode.com/yourusername"
                        />
                      </div>
                    </div>

                    {/* GeeksforGeeks (GFG) Link */}
                    <div className="flex flex-col gap-2">
                      <label className="font-label-md text-label-md text-on-surface-variant flex items-center gap-1.5" htmlFor="gfg">
                        <span className="material-symbols-outlined text-[18px] text-emerald-500">integration_instructions</span>
                        <span>GeeksforGeeks (GFG) Profile URL</span>
                      </label>
                      <div className="relative input-glow rounded-lg">
                        <span className="material-symbols-outlined absolute left-3 top-3 text-white text-[20px]">integration_instructions</span>
                        <input 
                          className="w-full bg-[#004F98] border border-[#004F98] rounded-lg py-2.5 pl-10 pr-4 text-body-md font-body-md text-white placeholder:text-blue-200 focus:outline-none transition-all" 
                          id="gfg" 
                          type="url" 
                          value={gfg}
                          onChange={(e) => setGfg(e.target.value)}
                          placeholder="https://geeksforgeeks.org/user/yourusername"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Experience Summary */}
                  <div className="flex flex-col gap-2">
                    <label className="font-label-md text-label-md text-on-surface-variant flex justify-between" htmlFor="summary">
                      <span>Experience Summary</span>
                      <span className="font-body-md text-[12px] font-normal opacity-70">Used for AI context initialization</span>
                    </label>
                    <div className="relative input-glow rounded-lg h-32">
                      <textarea 
                        className="w-full h-full bg-surface-container-low border border-outline-variant/50 rounded-lg py-3 px-4 text-body-md font-body-md text-on-background dark:text-white dark:bg-[#1a0e3b] focus:outline-none transition-all resize-none" 
                        id="summary" 
                        value={summary}
                        onChange={(e) => setSummary(e.target.value)}
                        placeholder="Summarize your engineering background and key technical domains..."
                      ></textarea>
                    </div>
                  </div>

                  <div className="flex justify-end mt-2">
                    <button 
                      type="button"
                      onClick={handleSaveContext}
                      className="bg-primary text-on-primary font-label-md text-label-md px-6 py-2.5 rounded-lg hover:bg-primary/90 transition-all shadow-sm active:scale-95 cursor-pointer font-bold flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-base">save</span>
                      <span>Save Context</span>
                    </button>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </div>
      </main>
    
      
    </>
  );
};