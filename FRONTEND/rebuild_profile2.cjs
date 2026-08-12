const fs = require('fs');

let c = fs.readFileSync('src/components/Profile.jsx', 'utf8');

// Find where clean JSX block starts: the TopNavBar comment
const jsxMarker = "      {/* TopNavBar */}\r\n      <nav";
const jsxIdx = c.indexOf(jsxMarker);
console.log('JSX block found at char:', jsxIdx);

// Get just the JSX from there to end
const jsxBlock = c.substring(jsxIdx);

// Build the complete new file with clean handlers + the original JSX
const freshFile = `import React, { useEffect, useRef, useState } from 'react';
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
        const content = 'Resume: ' + fullName + '\\nRole: ' + targetRole + '\\nEmail: ' + email;
        const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = storedName.replace(/\\.pdf$/i, '.txt');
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
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <>
      <style dangerouslySetInnerHTML={{
        __html: \`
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
        \`}} />
`;

// Now append the JSX from the nav element onwards
const navIdx = c.indexOf('<nav className="fixed top-0');
if (navIdx === -1) {
  console.error('Could not find nav element!');
  process.exit(1);
}
const jsxFromNav = c.substring(navIdx);

const finalFile = freshFile + '      ' + jsxFromNav;

fs.writeFileSync('src/components/Profile.jsx', finalFile);
console.log('Profile.jsx rebuilt successfully. Lines:', finalFile.split('\n').length);
