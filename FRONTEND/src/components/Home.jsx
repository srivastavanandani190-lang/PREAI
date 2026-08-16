import React from 'react';
import { Link } from 'react-router-dom';
import screenLogo from "./screen.png";
import bgimage from "./brain_hero.png";

export function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#0c051a] relative overflow-hidden">
      
      {/* Background Graphic/Glow Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-blue-900/30 rounded-full blur-[120px]"></div>
        <div className="absolute top-[40%] right-[10%] w-[600px] h-[600px] bg-indigo-900/20 rounded-full blur-[150px]"></div>
      </div>

      {/* Top NavBar - White Background */}
      <nav className="fixed top-0 left-0 w-full h-16 z-50 bg-white border-b border-gray-200 shadow-sm flex justify-between items-center px-6 md:px-12">
       <div className="flex items-center gap-3">
          <img 
            src={screenLogo} 
            alt="Prep AI Logo" 
            className="h-10.5 w-10.5 object-cover rounded-xl" 
          />
          <span className="text-2xl font-bold text-gray-900 tracking-tight">
            <span className="prep-logo-text text-gray-900 font-bold">Prep</span> <span className="text-blue-600 font-bold">AI</span>
          </span>
        </div>
        
        {/* Updated Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-base font-bold text-gray-800 hover:text-blue-700 transition-colors tracking-wide">
  Features
</a>
       <a href="#pricing" className="text-base font-bold text-gray-800 hover:text-blue-700 transition-colors tracking-wide">
  Pricing
</a>
          <Link 
            to="/login" 
            className="text-base font-bold text-gray-800 hover:text-blue-700 transition-colors tracking-wide"
          >
            Login
          </Link>
        </div>
      </nav>

      <main className="flex-grow pt-24 pb-16 px-6 md:px-12 max-w-[1400px] mx-auto w-full relative z-10">
        
        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-12 md:py-20">
          
          {/* Left Content */}
          <div className="flex flex-col items-start text-left space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
              Practice real interviews with AI. <br />
              <span className="bg-gradient-to-r from-[#00B0FF] to-[#1E88E5] text-transparent bg-clip-text">Master your engineering placements.</span>
            </h1>
            <p className="text-base md:text-lg text-gray-300 max-w-xl leading-relaxed">
              Experience high-stress, technical interview scenarios simulated by advanced AI models. Get real-time feedback, algorithmic analysis, and perfect your delivery before the actual interview.
            </p>
            <Link 
              to="/login" 
              className="mt-4 bg-[#192D5A] border border-blue-500/50 text-white px-8 py-3.5 rounded-full font-bold text-lg hover:bg-[#132244] transition-all shadow-[0_0_20px_rgba(25,45,90,0.3)] hover:shadow-[0_0_30px_rgba(25,45,90,0.5)] flex items-center justify-center gap-3 group"
            >
              Start Practicing for Free
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </Link>
          </div>

          {/* Right Content / Illustration Area */}
          <div className="relative w-full h-[300px] md:h-[500px] flex justify-center items-center group">
             {/* Glowing blue orb behind the image */}
             <div className="absolute w-64 h-64 md:w-96 md:h-96 bg-blue-500/20 rounded-full blur-[100px] group-hover:bg-blue-500/30 transition-all duration-700"></div>
             
             <img 
               src={bgimage} 
               alt="AI Dashboard Isometric Illustration" 
               className="relative z-10 w-full h-full object-contain drop-shadow-[0_0_40px_rgba(59,130,246,0.6)] [mask-image:radial-gradient(circle,black_50%,transparent_90%)] transition-transform duration-700 hover:scale-105"
             />
          </div>
        </section>

        {/* Feature Cards Grid */}
        <section className="py-12 mt-8 flex flex-col items-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-10">Comprehensive Preparation Tools</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl">
            
            {/* Card 1 */}
            <div className="bg-[#180b2d]/80 backdrop-blur-md rounded-2xl p-6 border border-blue-500/30 hover:border-blue-400/60 shadow-[0_4px_30px_rgba(139,92,246,0.1)] hover:shadow-[0_4px_40px_rgba(139,92,246,0.25)] transition-all duration-300 flex items-start gap-5">
              <div className="bg-blue-900/50 p-3 rounded-xl border border-blue-500/40 flex-shrink-0">
                <svg className="w-8 h-8 text-[#d8b4fe]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.82 1.608-2.002a51.114 51.114 0 003.42-.822c.997-.282 1.722-1.12 1.722-2.126V9.5c0-2.21-1.354-4.11-3.25-5.111-1.53-.807-3.32-1.139-5-1.139s-3.47.332-5 1.14C5.855 5.389 4.5 7.29 4.5 9.5v3.352c0 1.006.724 1.844 1.722 2.126a51.114 51.114 0 003.42.822c.95.182 1.608 1.02 1.608 2.002v.192"></path></svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Mock Interviews</h3>
                <p className="text-sm text-gray-400 leading-relaxed">Short interviews in real AI interview scenarios simulated for your Mock Interviews.</p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-[#180b2d]/80 backdrop-blur-md rounded-2xl p-6 border border-blue-500/30 hover:border-blue-400/60 shadow-[0_4px_30px_rgba(139,92,246,0.1)] hover:shadow-[0_4px_40px_rgba(139,92,246,0.25)] transition-all duration-300 flex items-start gap-5">
              <div className="bg-blue-900/50 p-3 rounded-xl border border-blue-500/40 flex-shrink-0">
                 <svg className="w-8 h-8 text-[#d8b4fe]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"></path></svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Real-time Feedback</h3>
                <p className="text-sm text-gray-400 leading-relaxed">Algorithmic tree-streams, algorithm metrics and check-timer feedback.</p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-[#180b2d]/80 backdrop-blur-md rounded-2xl p-6 border border-blue-500/30 hover:border-blue-400/60 shadow-[0_4px_30px_rgba(139,92,246,0.1)] hover:shadow-[0_4px_40px_rgba(139,92,246,0.25)] transition-all duration-300 flex items-start gap-5">
              <div className="bg-blue-900/50 p-3 rounded-xl border border-blue-500/40 flex-shrink-0">
                <svg className="w-8 h-8 text-[#d8b4fe]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Algorithmic Analysis</h3>
                <p className="text-sm text-gray-400 leading-relaxed">Complete algorithmic interconnected data nodes, and in algorithmic analysis.</p>
              </div>
            </div>

          </div>
        </section>


{/* Features Section - Deep Dive */}
        <section className="py-24 relative z-10" id="features">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            
            <div className="text-center mb-16 space-y-4">
              <div className="inline-block bg-blue-900/30 border border-blue-500/30 text-blue-300 px-4 py-1.5 rounded-full text-sm font-bold tracking-widest uppercase mb-2">
                Under The Hood
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
                Not just mock interviews. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B0FF] to-[#1E88E5]">
                  A complete behavioral & technical autopsy.
                </span>
              </h2>
              <p className="text-base md:text-lg text-gray-400 max-w-3xl mx-auto mt-4">
                Our AI doesn't just listen to your answers. It compiles your code, analyzes your eye contact, measures your cognitive load, and stress-tests your system designs in real-time.
              </p>
            </div>

            {/* Bento Box Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Feature 1: Large Card (Spans 2 columns on desktop) */}
              <div className="md:col-span-2 group relative bg-[#010103]/80 hover:bg-[#004F98]/90 backdrop-blur-md rounded-3xl p-8 border border-blue-500 overflow-hidden transition-all duration-500 hover:border-blue-400 hover:shadow-[0_0_50px_rgba(59,130,246,0.2)]">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-[80px] group-hover:bg-blue-600/20 transition-all duration-500"></div>
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <div className="bg-blue-900/40 w-14 h-14 rounded-2xl flex items-center justify-center border border-blue-500/30 mb-6 group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-7 h-7 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">Live Code Execution & AST Parsing</h3>
                    <p className="text-gray-400 leading-relaxed max-w-xl">
                      We don't just check if your code runs. Our engine builds an Abstract Syntax Tree (AST) of your solution to analyze your <strong>Time (Big-O) and Space complexity</strong> in milliseconds. Get roasted for using nested loops when a Hash Map would do.
                    </p>
                  </div>
                </div>
              </div>

              {/* Feature 2: Standard Card */}
              <div className="group relative bg-[#010103]/80 hover:bg-[#004F98]/90 backdrop-blur-md rounded-3xl p-8 border border-blue-500 overflow-hidden transition-all duration-500 hover:border-blue-400 hover:shadow-[0_0_50px_rgba(59,130,246,0.2)]">
                <div className="relative z-10">
                  <div className="bg-blue-900/40 w-14 h-14 rounded-2xl flex items-center justify-center border border-blue-500/30 mb-6 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-7 h-7 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">Micro-Expression Tracking</h3>
                  <p className="text-gray-400 leading-relaxed text-sm">
                    Using advanced computer vision, we track your eye contact, posture, and facial confidence. Eliminate nervous ticks before you meet a real recruiter.
                  </p>
                </div>
              </div>

              {/* Feature 3: Standard Card */}
              <div className="group relative bg-[#010103]/80 hover:bg-[#004F98]/90 backdrop-blur-md rounded-3xl p-8 border border-blue-500 overflow-hidden transition-all duration-500 hover:border-blue-400 hover:shadow-[0_0_50px_rgba(59,130,246,0.2)]">
                <div className="relative z-10">
                  <div className="bg-blue-900/40 w-14 h-14 rounded-2xl flex items-center justify-center border border-blue-500/30 mb-6 group-hover:scale-110 transition-transform duration-300">
                     <svg className="w-7 h-7 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">Dynamic Resume Parsing</h3>
                  <p className="text-gray-400 leading-relaxed text-sm">
                    Upload your PDF. Our NLP model reads your projects and generates hyper-specific, hostile drill-down questions about the exact tech stack you claimed to use.
                  </p>
                </div>
              </div>

              {/* Feature 4: Large Card (Spans 2 columns on desktop) */}
              <div className="md:col-span-2 group relative bg-[#010103]/80 hover:bg-[#004F98]/90 backdrop-blur-md rounded-3xl p-8 border border-blue-500 overflow-hidden transition-all duration-500 hover:border-blue-400 hover:shadow-[0_0_60px_rgba(59,130,246,0.3)]">
                <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-[100px] group-hover:bg-blue-600/20 transition-all duration-500"></div>
                <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center h-full">
                  <div className="flex-1">
                    <div className="bg-blue-900/40 w-14 h-14 rounded-2xl flex items-center justify-center border border-blue-500/30 mb-6 group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-7 h-7 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">System Design Architecture Canvas</h3>
                    <p className="text-gray-400 leading-relaxed mb-4">
                      Tackle LLD and HLD rounds with a built-in whiteboard. The AI evaluates your database choices, caching layers, and load balancer placement, scoring your architecture for scalability and fault tolerance in real-time.
                    </p>
                    <ul className="grid grid-cols-2 gap-2 mt-4">
                      <li className="text-sm font-bold text-blue-300 flex items-center gap-2">
                         <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span> CAP Theorem checks
                      </li>
                      <li className="text-sm font-bold text-blue-300 flex items-center gap-2">
                         <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span> Database Sharding
                      </li>
                      <li className="text-sm font-bold text-blue-300 flex items-center gap-2">
                         <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span> Concurrency control
                      </li>
                      <li className="text-sm font-bold text-blue-300 flex items-center gap-2">
                         <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span> Latency estimation
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>



        {/* Pricing Section */}
        <section className="py-20 mt-12 flex flex-col items-center relative z-10" id="pricing">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">Simple, Transparent Pricing</h2>
            <p className="text-base text-gray-400 max-w-2xl mx-auto">
              Choose the perfect plan to accelerate your engineering career and ace your technical placements.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl items-center">
            
            {/* Starter Plan */}
            <div className="group relative bg-[#010103]/80 backdrop-blur-md rounded-3xl p-8 border border-blue-500 transition-all duration-300 flex flex-col h-full hover:bg-[#004F98]/90 hover:border-blue-400 hover:shadow-[0_0_40px_rgba(59,130,246,0.3)] hover:-translate-y-4">
              <h3 className="text-xl font-bold text-white mb-2">Starter</h3>
              <p className="text-sm text-gray-400 mb-6">Perfect for getting a feel for AI interviews.</p>
              
              {/* Price Container with Hover Pulse */}
              <div className="mb-6 group-hover:animate-pulse transition-all duration-300">
                <span className="text-4xl font-extrabold text-white">Free</span>
              </div>
              
              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-center gap-3 text-sm text-gray-300 group-hover:text-white transition-colors duration-300">
                  <svg className="w-5 h-5 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  2 AI Mock Interviews per month
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-300 group-hover:text-white transition-colors duration-300">
                  <svg className="w-5 h-5 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  Basic algorithmic feedback
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-300 group-hover:text-white transition-colors duration-300">
                  <svg className="w-5 h-5 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  Standard difficulty levels
                </li>
              </ul>
              <Link to="/login" className="block text-center w-full py-3 rounded-xl font-bold text-white border border-blue-500/50 transition-all duration-300 group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-indigo-600 group-hover:border-transparent group-hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]">
                Get Started
              </Link>
            </div>

            {/* Pro Plan */}
            <div className="group relative bg-[#010103]/80 backdrop-blur-md rounded-3xl p-8 border border-blue-500 transition-all duration-300 flex flex-col h-full hover:bg-[#004F98]/90 hover:border-blue-400 hover:shadow-[0_0_40px_rgba(59,130,246,0.3)] hover:-translate-y-4">
              {/* Badge fades in on hover */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Most Popular
              </div>
              
              <h3 className="text-xl font-bold text-white mb-2">Pro</h3>
              <p className="text-sm text-gray-400 mb-6 group-hover:text-gray-300 transition-colors duration-300">Everything you need to master your placements.</p>
              
              {/* Price Container with Hover Pulse */}
              <div className="mb-6 flex items-baseline gap-2 group-hover:animate-pulse transition-all duration-300">
                <span className="text-4xl font-extrabold text-white">₹999</span>
                <span className="text-gray-400 text-sm">/month</span>
              </div>
              
              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-center gap-3 text-sm text-gray-300 group-hover:text-white transition-colors duration-300">
                  <svg className="w-5 h-5 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  Unlimited AI Mock Interviews
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-300 group-hover:text-white transition-colors duration-300">
                  <svg className="w-5 h-5 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  Advanced metrics & check-timer feedback
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-300 group-hover:text-white transition-colors duration-300">
                  <svg className="w-5 h-5 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  Resume parsing for custom questions
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-300 group-hover:text-white transition-colors duration-300">
                  <svg className="w-5 h-5 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  System Design & Database rounds
                </li>
              </ul>
              <Link to="/login" className="block text-center w-full py-3 rounded-xl font-bold text-white border border-blue-500/50 transition-all duration-300 group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-indigo-600 group-hover:border-transparent group-hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]">
                Start Pro Trial
              </Link>
            </div>

            {/* Elite Plan */}
            <div className="group relative bg-[#010103]/80 backdrop-blur-md rounded-3xl p-8 border border-blue-500 transition-all duration-300 flex flex-col h-full hover:bg-[#004F98]/90 hover:border-blue-400 hover:shadow-[0_0_40px_rgba(59,130,246,0.3)] hover:-translate-y-4">
              <h3 className="text-xl font-bold text-white mb-2">Elite</h3>
              <p className="text-sm text-gray-400 mb-6">Intensive preparation for top-tier tech giants.</p>
              
              {/* Price Container with Hover Pulse */}
              <div className="mb-6 flex items-baseline gap-2 group-hover:animate-pulse transition-all duration-300">
                <span className="text-4xl font-extrabold text-white">₹2499</span>
                <span className="text-gray-400 text-sm">/month</span>
              </div>
              
              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-center gap-3 text-sm text-gray-300 group-hover:text-white transition-colors duration-300">
                  <svg className="w-5 h-5 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  Everything in Pro plan
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-300 group-hover:text-white transition-colors duration-300">
                  <svg className="w-5 h-5 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  Live peer review matching
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-300 group-hover:text-white transition-colors duration-300">
                  <svg className="w-5 h-5 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  Priority AI processing speed
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-300 group-hover:text-white transition-colors duration-300">
                  <svg className="w-5 h-5 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  1-on-1 expert resume review
                </li>
              </ul>
              <Link to="/login" className="block text-center w-full py-3 rounded-xl font-bold text-white border border-blue-500/50 transition-all duration-300 group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-indigo-600 group-hover:border-transparent group-hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]">
                Go Elite
              </Link>
            </div>

          </div>
        </section>

      </main>
      </div>
      );
      }
