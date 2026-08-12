import React from 'react';
import { Link } from 'react-router-dom';
import screenLogo from './screen.png';

export const Footer = () => {
  return (
    <footer className="w-full bg-[#010103] text-white py-12 px-8 lg:px-16 font-sans mt-auto z-10 relative overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <svg className="w-full h-full" height="100%" width="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern height="40" id="grid-footer" patternUnits="userSpaceOnUse" width="40">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5"></path>
            </pattern>
          </defs>
          <rect fill="url(#grid-footer)" height="100%" width="100%"></rect>
        </svg>
      </div>

      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-gray-800/60 relative z-10">
        
        {/* Column 1: Identity & Description */}
        <div className="flex flex-col items-start text-left">
          <div className="flex items-center gap-3 mb-6">
            <img 
              src={screenLogo} 
              alt="Prep AI Logo" 
              className="h-12 w-12 object-cover rounded-xl shadow-sm" 
            />
            <span className="text-3xl font-extrabold text-white tracking-tight">
              Prep <span className="text-blue-500">AI</span>
            </span>
          </div>
          <p className="text-sm text-white leading-relaxed mb-8 pr-4">
            Master technical and behavioral interviews with real-time AI voice feedback, domain-specific evaluation, and personalized career growth tracks.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0a2020] border border-[#0d3f3f] text-[#20b2aa] text-xs font-bold shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#20b2aa] animate-pulse"></span>
            All Systems Operational
          </div>
        </div>

        {/* Column 2: NAVIGATION */}
        <div className="flex flex-col items-start text-left">
          <h3 className="text-white font-extrabold text-sm tracking-wider uppercase mb-6">
            NAVIGATION
          </h3>
          <ul className="space-y-4 w-full">
            <li>
              <Link to="/" className="flex items-center gap-3 text-sm text-white hover:text-blue-400 transition-colors group">
                <span className="material-symbols-outlined text-[20px] text-white group-hover:text-blue-400 transition-colors">home</span>
                Home
              </Link>
            </li>
            <li>
              <Link to="/dashboard" className="flex items-center gap-3 text-sm text-white hover:text-blue-400 transition-colors group">
                <span className="material-symbols-outlined text-[20px] text-white group-hover:text-blue-400 transition-colors">grid_view</span>
                Overview Dashboard
              </Link>
            </li>
            <li>
              <Link to="/history" className="flex items-center gap-3 text-sm text-white hover:text-blue-400 transition-colors group">
                <span className="material-symbols-outlined text-[20px] text-white group-hover:text-blue-400 transition-colors">history</span>
                Past Sessions
              </Link>
            </li>
            <li>
              <Link to="/setting" className="flex items-center gap-3 text-sm text-white hover:text-blue-400 transition-colors group">
                <span className="material-symbols-outlined text-[20px] text-white group-hover:text-blue-400 transition-colors">settings</span>
                Account Settings
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: SUPPORT & LEGAL */}
        <div className="flex flex-col items-start text-left">
          <h3 className="text-white font-extrabold text-sm tracking-wider uppercase mb-6">
            SUPPORT & LEGAL
          </h3>
          <ul className="space-y-4 w-full">
            <li>
              <a href="#" className="flex items-center gap-3 text-sm text-white hover:text-blue-400 transition-colors group">
                <span className="material-symbols-outlined text-[20px] text-white group-hover:text-blue-400 transition-colors">help_outline</span>
                Help Center & FAQs
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center gap-3 text-sm text-white hover:text-blue-400 transition-colors group">
                <span className="material-symbols-outlined text-[20px] text-white group-hover:text-blue-400 transition-colors">shield</span>
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center gap-3 text-sm text-white hover:text-blue-400 transition-colors group">
                <span className="material-symbols-outlined text-[20px] text-white group-hover:text-blue-400 transition-colors">gavel</span>
                Terms & Conditions
              </a>
            </li>
            <li>
              <button onClick={() => window.dispatchEvent(new CustomEvent('open-ai-chat'))} className="flex items-center gap-3 text-sm text-white hover:text-blue-400 transition-colors group cursor-pointer bg-transparent border-none p-0">
                <span className="material-symbols-outlined text-[20px] text-white group-hover:text-blue-400 transition-colors">chat</span>
                Contact Support
              </button>
            </li>
            <li>
              <a href="mailto:help@propel.com" className="flex items-center gap-3 text-sm text-white hover:text-blue-400 transition-colors group">
                <span className="material-symbols-outlined text-[20px] text-white group-hover:text-blue-400 transition-colors">mail</span>
                help@propel.com
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: CONNECT & HELP */}
        <div className="flex flex-col items-start text-left">
          <h3 className="text-white font-extrabold text-sm tracking-wider uppercase mb-6">
            CONNECT & HELP
          </h3>
          <p className="text-sm text-white leading-relaxed mb-6">
            Join our candidate community and follow updates on AI interview preparation.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/20 flex items-center justify-center text-white hover:bg-[#1B2D5A] hover:border-[#1B2D5A] transition-all cursor-pointer shadow-sm">
              <span className="material-symbols-outlined text-lg">code</span>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/20 flex items-center justify-center text-white hover:bg-[#1B2D5A] hover:border-[#1B2D5A] transition-all cursor-pointer shadow-sm">
              <span className="material-symbols-outlined text-lg">description</span>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/20 flex items-center justify-center text-white hover:bg-[#1B2D5A] hover:border-[#1B2D5A] transition-all cursor-pointer shadow-sm">
              <span className="material-symbols-outlined text-lg">chat</span>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/20 flex items-center justify-center text-white hover:bg-[#1B2D5A] hover:border-[#1B2D5A] transition-all cursor-pointer shadow-sm">
              <span className="material-symbols-outlined text-lg">groups</span>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/20 flex items-center justify-center text-white hover:bg-[#1B2D5A] hover:border-[#1B2D5A] transition-all cursor-pointer shadow-sm">
              <span className="material-symbols-outlined text-lg">play_circle</span>
            </div>
          </div>

          {/* AI Assistant Button */}
          <button 
            onClick={() => window.dispatchEvent(new CustomEvent('open-ai-chat'))}
            className="w-full py-3.5 rounded-xl bg-[#1B2D5A] hover:bg-[#253f7c] text-white font-bold text-sm transition-all flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-base text-white">auto_awesome</span>
            Need Help? Ask AI Assistant
          </button>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-[1400px] mx-auto w-full pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white relative z-10">
        <p>
          &copy; 2026 Prep AI Inc. All rights reserved. Powered by Voice AI Engine & Gemini API
        </p>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
          <button onClick={() => window.dispatchEvent(new CustomEvent('open-ai-chat'))} className="hover:text-blue-400 transition-colors bg-transparent border-none p-0 cursor-pointer text-xs text-white">AI Help Assistant</button>
        </div>
      </div>
    </footer>
  );
};
