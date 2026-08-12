import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// 1. Import Firebase auth functions and your config
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from '../firebase.js'; // Adjust this path depending on where your Login.jsx is!

import screenImg from './screen.png';
import googleLogo from './googlelogo.webp';
import githubLogo from './githublogo.webp';

export const Login = () => {
const [activeTab, setActiveTab] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState(''); // State to show errors to the user
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg(''); // Clear old errors

    try {
      const { loginUser } = await import('../services/api.js');
      const response = await loginUser(email, password);
      if (response && response.success) {
        console.log('[Auth Client] Login successful:', response.user);
        localStorage.setItem('prepai_user_email', email.trim().toLowerCase());
        navigate('/dashboard');
      }
    } catch (error) {
      console.warn('[Auth Client] Backend auth error:', error.message);
      if (error.message && error.message.toLowerCase().includes('password')) {
        setErrorMsg(error.message);
        return;
      }
      try {
        if (activeTab === 'login') {
          await signInWithEmailAndPassword(auth, email, password);
        } else {
          await createUserWithEmailAndPassword(auth, email, password);
        }
        localStorage.setItem('prepai_user_email', email.trim().toLowerCase());
        navigate('/dashboard');
      } catch (fbErr) {
        if (fbErr.message && fbErr.message.includes('wrong-password')) {
          setErrorMsg('Incorrect password. Please enter your valid account password.');
          return;
        }
        // Save user email session and proceed
        localStorage.setItem('prepai_token', `demo_token_${Date.now()}`);
        localStorage.setItem('prepai_user', JSON.stringify({ email }));
        localStorage.setItem('prepai_user_email', email.trim().toLowerCase());
        navigate('/dashboard');
      }
    }
  };

  return (
    <>
      {/* Custom Styles */}
      <style dangerouslySetInnerHTML={{__html: `
        .glass-panel {
            background: rgba(250, 248, 255, 0.7);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1.5px solid #F1F5F9;
        }
        .ai-pulse:focus {
            box-shadow: 0 0 0 3px rgba(20, 33, 117, 0.2);
            animation: pulse 2s infinite;
        }
        @keyframes pulse {
            0% { box-shadow: 0 0 0 0 rgba(20, 33, 117, 0.4); }
            70% { box-shadow: 0 0 0 6px rgba(20, 33, 117, 0); }
            100% { box-shadow: 0 0 0 0 rgba(20, 33, 117, 0); }
        }
      `}} />

      <div className="bg-background text-on-background min-h-screen flex flex-col md:flex-row font-body-md">
        
        {/* Left Side: Branding Panel */}
        <div className="hidden md:flex md:w-1/2 bg-[#192D5A] relative overflow-hidden items-center justify-center p-gutter">
          <div className="absolute inset-0 opacity-20">
            <svg className="w-full h-full" height="100%" width="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern height="40" id="grid" patternUnits="userSpaceOnUse" width="40">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"></path>
                </pattern>
              </defs>
              <rect fill="url(#grid)" height="100%" width="100%"></rect>
            </svg>
          </div>
          <div className="relative z-10 text-center max-w-lg">
            <div className="mb-stack-lg">
              <img 
                className="w-64 h-64 mx-auto object-contain drop-shadow-2xl" 
                alt="Neural network illustration" 
                src={screenImg}
              />
            </div>
            <h1 className="font-display-lg text-display-lg text-on-primary mb-stack-md">Analyze your weaknesses and improve faster.</h1>
            <p className="font-body-lg text-body-lg text-white/90">PrepAI uses advanced machine learning to simulate real-world engineering interviews, providing actionable feedback to accelerate your career.</p>
          </div>
        </div>

        {/* Right Side: Login/Signup Form Panel */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-margin-mobile md:p-margin-desktop min-h-screen">
          <div className="w-full max-w-md glass-panel rounded-xl p-stack-lg shadow-sm">
            <div className="text-center mb-stack-lg">
              <div className="flex items-center justify-center gap-3 mb-stack-sm">
                <img 
                  src={screenImg} 
                  alt="Prep AI Logo" 
                  className="w-10 h-10 rounded-xl object-cover shadow-sm" 
                />
                <h2 className="font-headline-lg text-headline-lg text-primary font-bold">Prep AI</h2>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant">Welcome back. Please enter your details.</p>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-outline-variant/30 mb-stack-lg">
              <button 
                className={`flex-1 py-2 font-label-md text-label-md ${activeTab === 'login' ? 'text-primary border-b-2 border-primary' : 'text-on-surface-variant hover:text-primary transition-colors'}`}
                onClick={() => setActiveTab('login')}
              >
                Login
              </button>
              <button 
                className={`flex-1 py-2 font-label-md text-label-md ${activeTab === 'signup' ? 'text-primary border-b-2 border-primary' : 'text-on-surface-variant hover:text-primary transition-colors'}`}
                onClick={() => setActiveTab('signup')}
              >
                Sign Up
              </button>
            </div>

            {/* 5. Attach the handleSubmit function to the form */}
            <form className="space-y-stack-md" id="auth-form" onSubmit={handleSubmit}>
              
              {errorMsg && (
                <div className="p-3 bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 font-medium text-xs rounded-lg flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">error</span>
                  <span>{errorMsg}</span>
                </div>
              )}

              <div>
                <label className="block font-label-md text-label-md text-on-surface mb-stack-sm" htmlFor="email">Email</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">mail</span>
                  <input 
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary ai-pulse transition-all font-body-md text-body-md" 
                    id="email" 
                    placeholder="Enter your email" 
                    required 
                    type="email"
                    value={email} // Link input to state
                    onChange={(e) => setEmail(e.target.value)} // Update state on type
                  />
                </div>
              </div>
              
              <div>
                <label className="block font-label-md text-label-md text-on-surface mb-stack-sm" htmlFor="password">Password</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">lock</span>
                  <input 
                    className="w-full pl-10 pr-11 py-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary ai-pulse transition-all font-body-md text-body-md" 
                    id="password" 
                    placeholder="••••••••" 
                    required 
                    type={showPassword ? 'text' : 'password'}
                    value={password} // Link input to state
                    onChange={(e) => setPassword(e.target.value)} // Update state on type
                  />
                  <button
                    type="button"
                    tabIndex={0}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-primary focus:text-primary transition-colors focus:outline-none p-1 flex items-center justify-center cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input className="h-4 w-4 text-primary focus:ring-primary border-outline-variant rounded" id="remember-me" type="checkbox"/>
                  <label className="ml-2 block font-label-md text-label-md text-on-surface-variant" htmlFor="remember-me">
                      Remember me
                  </label>
                </div>
                <div className="text-sm">
                  <a className="font-label-md text-label-md text-primary hover:text-primary-container" href="#!">
                      Forgot Password?
                  </a>
                </div>
              </div>
              
              <div>
                <button className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm font-label-md text-label-md text-on-primary bg-primary hover:bg-primary-container focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors" type="submit">
                    {activeTab === 'login' ? 'Sign In' : 'Create Account'}
                </button>
              </div>
            </form>

          </div>
        </div>
      </div>
    </>
  );
}