import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { NotificationCenter } from './NotificationCenter.jsx';
import { ThemeToggle } from './ThemeToggle.jsx';
import { t } from '../services/languageService.js';
import screenLogo from './screen.png';
import { useProfileStore } from '../store/useProfileStore.js';

export const Mockinterview = () => {
  const navigate = useNavigate();
  
  const [, setLangState] = useState(Date.now());

  const DEFAULT_AVATAR = "https://lh3.googleusercontent.com/aida-public/AB6AXuAMtCqUAKugToIuYPJIDYDiZzHMVINA7cjxJ7g4MbGbkZdNxiGWWy-b08kOc2ayaW4K24GXRTq--A24RxpnnnSeW2ZkHvj2FGtWI_fcX6bdt7mh9_2xo8tutL08csba9oMSHIvSYnhE2_OjtwsMUCHRKiW2NScG_fA2sEcCDiTxUkRfDjZzQnNFqxdij7AJ5t8wDRHq07iBFONpIhcemrPexvpaiDYlpuqVF0x_8CA8pcdQ78cksLpo";

  const [userAvatar, setUserAvatar] = useState(() => {
    try { return localStorage.getItem('prepai_user_avatar') || DEFAULT_AVATAR; } catch { return DEFAULT_AVATAR; }
  });

  useEffect(() => {
    const handleLangChange = () => setLangState(Date.now());
    const handleProfileUpdate = (e) => {
      if (e.detail?.avatarUrl) {
        
      }
    };
    window.addEventListener('prepai-language-change', handleLangChange);
    window.addEventListener('prepai-user-profile-update', handleProfileUpdate);
    return () => {
      window.removeEventListener('prepai-language-change', handleLangChange);
      window.removeEventListener('prepai-user-profile-update', handleProfileUpdate);
    };
  }, []);

  const [selectedDomain, setSelectedDomain] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('domain') || 'Software Engineering';
  });
  const [difficulty, setDifficulty] = useState('Easy');
  const [interviewType, setInterviewType] = useState('Technical');
  const [resumeFile, setResumeFile] = useState(null);
  const [isReviewing, setIsReviewing] = useState(false);
  const [reviewResult, setReviewResult] = useState(null);
  const [uploadWarning, setUploadWarning] = useState(null);

  // Helper function to check card selection
  const isSelected = (domain) => selectedDomain === domain;

  // Logic to dynamically update Quick Select cards based on dropdown selection
  const defaultDomains = ['Software Engineering', 'Data Science', 'Embedded Systems'];
  
  // If the selected domain is one of the defaults, show the standard 4. 
  // Otherwise, swap the 4th card with the newly selected custom domain.
  const displayDomains = defaultDomains.includes(selectedDomain)
    ? ['Software Engineering', 'Data Science', 'Embedded Systems', 'Mechanical Engineering']
    : [...defaultDomains, selectedDomain];

  // Helper to map dynamic domains to icons and descriptions
  const getDomainInfo = (domain) => {
    switch(domain) {
      case 'Software Engineering': return { icon: 'code', desc: 'Algorithms, System Design, Web' };
      case 'Data Science': return { icon: 'query_stats', desc: 'ML, Statistics, Data Eng' };
      case 'Embedded Systems': return { icon: 'memory', desc: 'C/C++, Microcontrollers' };
      case 'Mechanical Engineering': return { icon: 'precision_manufacturing', desc: 'CAD, Thermodynamics' };
      case 'Aerospace Engineering': return { icon: 'rocket_launch', desc: 'Aerodynamics, Propulsion' };
      case 'Cybersecurity': return { icon: 'security', desc: 'Network Sec, Cryptography' };
      case 'Cloud Engineering': return { icon: 'cloud', desc: 'AWS, Azure, DevOps' };
      default: return { icon: 'engineering', desc: 'Specialized Engineering Domain' };
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] font-sans">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .glass-card {
              background: rgba(255, 255, 255, 0.7);
              backdrop-filter: blur(20px);
              -webkit-backdrop-filter: blur(20px);
              border: 1px solid rgba(255, 255, 255, 0.5);
              box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
            }

            .pulse-border:focus-within, .pulse-border:hover {
              box-shadow: 0 0 0 4px rgba(30, 11, 59, 0.1);
              animation: pulse-ring 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
            }

            @keyframes pulse-ring {
              0% { box-shadow: 0 0 0 0 rgba(168, 85, 247, 0.3); }
              70% { box-shadow: 0 0 0 6px rgba(168, 85, 247, 0); }
              100% { box-shadow: 0 0 0 0 rgba(168, 85, 247, 0); }
            }

            @keyframes shimmer {
              100% { transform: translateX(100%); }
            }
          `,
        }}
      />

    
    {/* TopNavBar */}
    
    
    

      {/* --- MAIN CONTENT --- */}
      <div className="pt-24 px-6 pb-12 max-w-[1400px] mx-auto flex flex-col gap-8">
        
        {/* SECTION 1: DOMAIN CONFIGURATION (FULL WIDTH TOP) */}
        <section className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col w-full">
          
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-blue-600 text-3xl">work</span>
            Interview Setup
          </h3>

          {/* Top Bar: Search & Parameters */}
          <div className="flex flex-col xl:flex-row gap-8 mb-8">
            
            {/* Search / Dropdown (Takes up remaining space) */}
            <div className="w-full flex-1">
              <label htmlFor="domain-search" className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                Select Interview Domain
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                  <span className="material-symbols-outlined text-gray-400 text-xl">search</span>
                </div>
                <select
                  id="domain-search"
                  value={selectedDomain}
                  onChange={(e) => setSelectedDomain(e.target.value)}
                  className="bg-white border-2 border-gray-100 text-gray-900 text-base rounded-2xl focus:ring-blue-600 focus:border-blue-600 block w-full pl-12 p-3.5 outline-none transition-all shadow-sm cursor-pointer appearance-none font-bold hover:border-blue-200"
                >
                  <option value="Software Engineering">Software Engineering</option>
                  <option value="Data Science">Data Science</option>
                  <option value="Embedded Systems">Embedded Systems</option>
                  <option value="Mechanical Engineering">Mechanical Engineering</option>
                  <optgroup label="Other Disciplines">
                    <option value="Aerospace Engineering">Aerospace Engineering</option>
                    <option value="Cloud Engineering">Cloud Engineering</option>
                    <option value="Cybersecurity">Cybersecurity</option>
                  </optgroup>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                  <span className="material-symbols-outlined text-gray-400">expand_more</span>
                </div>
              </div>
            </div>

            {/* Toggles (Difficulty & Type) */}
            <div className="flex flex-col sm:flex-row gap-6 w-full xl:w-auto xl:justify-end">
              {/* Difficulty Toggle */}
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Difficulty</label>
                <div className="flex bg-gray-50 p-1.5 rounded-2xl border border-gray-100 shadow-inner h-[56px] items-center">
                  {['Easy', 'Medium', 'Hard'].map((level) => (
                    <button
                      key={level}
                      onClick={() => setDifficulty(level)}
                      className={`px-6 py-2 rounded-xl text-sm font-bold transition-all duration-300 ${difficulty === level ? 'bg-[#004F98] text-white shadow-md' : 'text-gray-500 hover:text-gray-900'}`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Interview Type Toggle */}
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Type</label>
                <div className="flex bg-gray-50 p-1.5 rounded-2xl border border-gray-100 shadow-inner h-[56px] items-center">
                  {['Technical', 'HR / Behavioral'].map((type) => (
                    <button
                      key={type}
                      onClick={() => setInterviewType(type)}
                      className={`px-6 py-2 rounded-xl text-sm font-bold transition-all duration-300 ${interviewType === type ? 'bg-[#004F98] text-white shadow-md' : 'text-gray-500 hover:text-gray-900'}`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <hr className="border-gray-100 mb-6" />

          {/* Quick Select Cards (Dynamically Renders based on dropdown selection) */}
          <h4 className="text-sm font-bold text-gray-500 mb-4">Quick Select Domains:</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {displayDomains.map((domain) => {
              const info = getDomainInfo(domain);
              const active = isSelected(domain);

              return (
                <div 
                  key={domain}
                  onClick={() => setSelectedDomain(domain)}
                  className={`p-5 rounded-2xl border-2 cursor-pointer transition-all hover:-translate-y-1 flex flex-col h-full ${active ? 'border-blue-600 bg-blue-50 shadow-md' : 'border-gray-100 bg-white hover:border-blue-300 hover:shadow-sm'}`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-xl ${active ? 'bg-blue-200 text-blue-800' : 'bg-gray-100 text-gray-600'}`}>
                      <span className="material-symbols-outlined text-[24px] block">{info.icon}</span>
                    </div>
                    {active && <span className="material-symbols-outlined text-blue-600 text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>}
                  </div>
                  <h4 className="text-base font-bold text-gray-900">{domain}</h4>
                  <p className="text-xs text-gray-500 mt-1 font-medium leading-relaxed">{info.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 2: RESUME UPLOAD & CTA (FULL WIDTH BOTTOM) */}
        <section className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col relative overflow-hidden group w-full">
          {/* Decorative top border */}
          <div className="absolute top-0 left-0 w-full h-1.5 bg-blue-600"></div>
          
          <div className="max-w-4xl mx-auto w-full text-center mt-4">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Provide Context</h3>
            <p className="text-base text-gray-500 mb-8 leading-relaxed max-w-2xl mx-auto">
              Upload your resume to allow the AI to tailor questions based on your specific experience and listed projects[cite: 1].
            </p>

            {/* Upload Warning Banner */}
            {uploadWarning && (
              <div className="mb-6 p-4 bg-amber-50 border-2 border-amber-300 text-amber-900 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-sm animate-pulse">
                <span className="material-symbols-outlined text-amber-600">warning</span>
                <span>{uploadWarning}</span>
              </div>
            )}

            {/* Drag & Drop Area */}
            <div 
              onClick={() => document.getElementById('resume-file-input')?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                  setResumeFile(e.dataTransfer.files[0]);
                  setUploadWarning(null);
                }
              }}
              className="border-2 border-dashed border-blue-200 rounded-3xl p-10 text-center bg-blue-50/30 hover:bg-blue-50/80 transition-colors cursor-pointer group pulse-border flex flex-col items-center justify-center w-full mb-8 min-h-[200px]"
            >
              <input
                id="resume-file-input"
                type="file"
                accept=".pdf,.docx"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    setResumeFile(e.target.files[0]);
                    setUploadWarning(null);
                  }
                }}
              />
              <div className="w-16 h-16 rounded-full bg-[#004F98] mx-auto flex items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-md shadow-blue-900/20">
                <span className="material-symbols-outlined text-white text-3xl">
                  {resumeFile ? 'task' : 'upload_file'}
                </span>
              </div>
              <h4 className="text-lg font-bold text-[#004F98] mb-2 tracking-tight">
                {resumeFile ? `Selected: ${resumeFile.name}` : 'Drag & Drop Resume'}
              </h4>
              <p className="text-sm font-medium text-gray-500">
                {resumeFile ? `${(resumeFile.size / (1024 * 1024)).toFixed(2)} MB PDF/DOCX Loaded` : 'PDF, DOCX up to 5MB'}
              </p>
              <button 
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  document.getElementById('resume-file-input')?.click();
                }}
                className="mt-5 text-base font-bold text-blue-700 underline hover:text-[#004F98]"
              >
                {resumeFile ? 'Change File' : 'Browse Files'}
              </button>

              {/* Review Resume using AI Button */}
              <div className="mt-6 flex flex-col items-center gap-3 w-full">
                <button
                  type="button"
                  onClick={async (e) => {
                    e.stopPropagation();
                    if (!resumeFile) {
                      setUploadWarning('Please upload your resume file (PDF or DOCX) first before clicking AI review.');
                      setReviewResult(null);
                      return;
                    }
                    setUploadWarning(null);
                    setIsReviewing(true);
                    try {
                      const { reviewResumeWithAI } = await import('../services/api.js');
                      const res = await reviewResumeWithAI(selectedDomain, resumeFile);
                      if (res && res.review) {
                        setReviewResult(res.review);
                      }
                    } catch (err) {
                      console.error('Review error:', err);
                    } finally {
                      setIsReviewing(false);
                    }
                  }}
                  disabled={isReviewing}
                  className="bg-gradient-to-r from-blue-700 to-indigo-800 hover:from-blue-800 hover:to-indigo-900 text-white font-bold px-6 py-3.5 rounded-2xl shadow-lg flex items-center gap-2 transition-all cursor-pointer transform hover:scale-105"
                >
                  <span className="material-symbols-outlined text-yellow-300">auto_awesome</span>
                  <span>{isReviewing ? 'Analyzing Resume with AI...' : 'Review Resume using AI'}</span>
                </button>
              </div>
            </div>

            {/* AI Resume Analysis Result Card */}
            {reviewResult && (
              <div className="mb-8 p-6 rounded-3xl bg-white border border-blue-200 shadow-xl text-left animate-fadeIn">
                <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700">
                      <span className="material-symbols-outlined">analytics</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900">AI Resume Evaluation Report</h4>
                      <p className="text-xs text-gray-500">Tailored for {selectedDomain} role</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-2xl border border-blue-100">
                    <span className="text-xs font-bold text-gray-500">ATS Score:</span>
                    <span className="text-lg font-extrabold text-blue-700">{reviewResult.atsScore}/100</span>
                  </div>
                </div>

                <p className="text-sm text-gray-700 mb-6 bg-blue-50/50 p-3.5 rounded-xl border border-blue-100">
                  {reviewResult.summary}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {/* Strengths */}
                  <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100">
                    <h5 className="font-bold text-sm text-emerald-900 mb-3 flex items-center gap-2">
                      <span className="material-symbols-outlined text-emerald-600 text-base">check_circle</span>
                      Key Strengths
                    </h5>
                    <ul className="space-y-2">
                      {reviewResult.strengths?.map((item, idx) => (
                        <li key={idx} className="text-xs font-medium text-emerald-800 flex items-start gap-2">
                          <span className="text-emerald-500">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Areas to Improve */}
                  <div className="bg-amber-50/50 p-4 rounded-2xl border border-amber-100">
                    <h5 className="font-bold text-sm text-amber-900 mb-3 flex items-center gap-2">
                      <span className="material-symbols-outlined text-amber-600 text-base">tips_and_updates</span>
                      Suggested Improvements
                    </h5>
                    <ul className="space-y-2">
                      {reviewResult.improvements?.map((item, idx) => (
                        <li key={idx} className="text-xs font-medium text-amber-800 flex items-start gap-2">
                          <span className="text-amber-500">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tailored Questions Preview */}
                {reviewResult.tailoredQuestions && (
                  <div className="bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100">
                    <h5 className="font-bold text-sm text-indigo-900 mb-3 flex items-center gap-2">
                      <span className="material-symbols-outlined text-indigo-600 text-base">psychology</span>
                      Tailored Questions Preview (What AI will ask you)
                    </h5>
                    <div className="space-y-2">
                      {reviewResult.tailoredQuestions.map((q, idx) => (
                        <div key={idx} className="text-xs font-medium text-indigo-900 bg-white p-2.5 rounded-xl border border-indigo-100 flex items-start gap-2">
                          <span className="font-bold text-indigo-600">Q{idx+1}:</span>
                          <span>{q}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Start Button */}
            <div className="max-w-md mx-auto w-full">
              <button
                onClick={async () => {
                  try {
                    const { initializeInterviewSession } = await import('../services/api.js');
                    const res = await initializeInterviewSession(selectedDomain, difficulty, interviewType, resumeFile, 'guest_user');
                    if (res && res.sessionId) {
                      window.location.href = `/liveinterview?sessionId=${res.sessionId}&domain=${encodeURIComponent(selectedDomain)}&difficulty=${encodeURIComponent(difficulty)}&type=${encodeURIComponent(interviewType)}`;
                    } else {
                      window.location.href = `/liveinterview?domain=${encodeURIComponent(selectedDomain)}&difficulty=${encodeURIComponent(difficulty)}&type=${encodeURIComponent(interviewType)}`;
                    }
                  } catch (err) {
                    console.warn('Initialization fallback:', err);
                    window.location.href = `/liveinterview?domain=${encodeURIComponent(selectedDomain)}&difficulty=${encodeURIComponent(difficulty)}&type=${encodeURIComponent(interviewType)}`;
                  }
                }}
                className="w-full bg-[#004F98] hover:bg-[#2d1255] text-white py-5 px-6 rounded-2xl shadow-[0_10px_20px_rgba(30,11,59,0.2)] transition-all transform hover:-translate-y-1 active:translate-y-0 active:scale-[0.98] flex items-center justify-center gap-3 relative overflow-hidden group cursor-pointer"
              >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
                <span className="text-xl font-bold tracking-tight z-10">Start AI Interview</span>
                <span className="material-symbols-outlined z-10" style={{ fontVariationSettings: "'FILL' 1" }}>
                  psychology
                </span>
              </button>
              <p className="text-center font-medium text-gray-400 text-sm mt-4">
                Session will take approx. 15-30 minutes
              </p>
            </div>
          </div>
        </section>

      </div>
    
      
    </div>
  );
};