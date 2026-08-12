import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useProfileStore } from '../store/useProfileStore.js';
import { NotificationCenter } from './NotificationCenter.jsx';
import { ThemeToggle } from './ThemeToggle.jsx';
import { t } from '../services/languageService.js';
import screenLogo from './screen.png';

export const Dashboard = () => {
  const chartRef = useRef(null);
  const navigate = useNavigate();
  const profile = useProfileStore(state => state.profile);

  
  const [isLoading, setIsLoading] = useState(true);
  const [selectedDomain, setSelectedDomain] = useState(''); // '' means "All Domains"
  const [selectedTimeframe, setSelectedTimeframe] = useState('1M'); // '1W', '1M', '3M', 'ALL'
  const [, setLangState] = useState(Date.now());

  useEffect(() => {
    const handleLangChange = () => setLangState(Date.now());
    window.addEventListener('prepai-language-change', handleLangChange);
    return () => {
      window.removeEventListener('prepai-language-change', handleLangChange);
      };
  }, []);
  const [overview, setOverview] = useState({
    averageScore: 0,
    scoreChangeThisWeek: 0,
    totalInterviews: 0,
    domainsPracticedCount: 1,
    targetDomain: 'Software Engineering',
    aiFocusAreas: [
      { priority: 'high', title: 'Review Dynamic Programming', reason: 'Struggled with state transitions in recent mock.' },
      { priority: 'medium', title: 'Practice OS Threading', reason: 'Concurrency concepts need brushing up.' },
      { priority: 'low', title: 'Database Sharding', reason: 'Recommended for upcoming System Design prep.' }
    ],
    recentSessions: []
  });

  const resumeInputRef = useRef(null);
  const [resumeFile, setResumeFile] = useState(null);
  const [isAnalyzingAts, setIsAnalyzingAts] = useState(false);
  const [atsScore, setAtsScore] = useState(null);
  const [atsFeedback, setAtsFeedback] = useState('');
  const [atsMetrics, setAtsMetrics] = useState(null);

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setResumeFile(file);
      setIsAnalyzingAts(true);
      setAtsScore(null);
      setAtsFeedback('');
      setAtsMetrics(null);
      
      try {
        const { analyzeResumeATS } = await import('../services/api.js');
        const result = await analyzeResumeATS(file, overview?.targetDomain || selectedDomain || 'Software Engineering');
        if (result.success) {
          setAtsScore(result.score);
          setAtsFeedback(result.feedback);
          if (result.metrics) setAtsMetrics(result.metrics);
        } else {
          setAtsScore(0);
          setAtsFeedback('Analysis failed: ' + result.error);
        }
      } catch (err) {
        console.error(err);
        setAtsScore(0);
        setAtsFeedback('Error analyzing resume.');
      } finally {
        setIsAnalyzingAts(false);
      }
    }
  };

  // Fetch overview data, optionally filtered by domain and timeframe
  const fetchOverview = async (domain, timeframe) => {
    try {
      const { getDashboardOverview } = await import('../services/api.js');
      const data = await getDashboardOverview(domain || undefined, timeframe || '1M');
      if (data && data.success) {
        setOverview(data);
      }
    } catch (err) {
      console.warn('[Dashboard] Error loading overview data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOverview(selectedDomain, selectedTimeframe);
  }, [selectedDomain, selectedTimeframe]);

  return (
    <>
      <style dangerouslySetInnerHTML={{__html: `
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
            border-top: 4px solid #b8f63b; /* secondary-fixed */
        }
        .accent-border-neutral {
            border-top: 4px solid #bcc3ff; /* primary-fixed-dim */
        }
      `}} />
{/* TopNavBar */}


{/* SideNavBar
<aside className={`fixed left-0 top-0 h-full w-[280px] bg-surface/60 backdrop-blur-md border-r border-outline-variant/30 shadow-sm flex flex-col py-6 z-50 transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
  
 
  
  <nav className="flex-1 flex flex-col gap-2 px-2 overflow-y-auto">
    <Link to="/" className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors duration-200 rounded-lg active:scale-[0.98]">
      <span className="material-symbols-outlined" data-icon="dashboard">dashboard</span>
      <span className="font-label-md text-label-md">Dashboard</span>
    </Link>
    <Link to="/mockinterview" className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors duration-200 rounded-lg active:scale-[0.98]">
      <span className="material-symbols-outlined" data-icon="forum">forum</span>
      <span className="font-label-md text-label-md">Mock Interviews</span>
    </Link>
    <Link to="/history" className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors duration-200 rounded-lg active:scale-[0.98]">
      <span className="material-symbols-outlined font-label-md text-label-md">history</span>
      <span className="font-label-md text-label-md">History</span>
    </Link>
    <Link 
      to="/setting" 
      className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors duration-200 rounded-lg active:scale-[0.98]"
    >
      <span className="material-symbols-outlined" data-icon="settings">settings</span>
      <span className="font-label-md text-label-md">Settings</span>
    </Link>
          </nav>
          
          <div className="mt-auto px-2 flex flex-col gap-2 pt-6 border-t border-outline-variant/30">
            <Link to="/profile" className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors duration-200 rounded-lg active:scale-[0.98]">
              <span className="material-symbols-outlined" data-icon="account_circle">account_circle</span>
              <span className="font-label-md text-label-md">Profile</span>
            </Link>
            <Link to="/logout" className="flex items-center gap-3 px-4 py-3 text-[#E04F5F] hover:bg-white/10 transition-colors duration-200 rounded-lg active:scale-[0.98]">
              <span className="material-symbols-outlined" data-icon="logout">logout</span>
              <span className="font-label-md text-label-md">Logout</span>
            </Link>
  </div>
</aside> */}
          {/* Dashboard Content */}
          <div className="p-margin-mobile md:p-margin-desktop mt-16 max-w-container-max mx-auto w-full flex-1">
            <div className="mb-stack-lg">
              <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">{t('overview')}</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-2">{t('welcomeBack')}</p>
            </div>

            {/* Bento Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-stack-md lg:gap-gutter">
              {/* Main Stats Column */}
              <div className="lg:col-span-8 space-y-stack-md lg:space-y-gutter">
                {/* Overview Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-stack-md">
                  <div className="glass-panel rounded-xl p-6 border-t-4 border-secondary-fixed relative overflow-hidden">
                    <div className="absolute right-[-20px] top-[-20px] opacity-10">
                      <span className="material-symbols-outlined text-9xl text-secondary">trending_up</span>
                    </div>
                    <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">{t('averageScore')}</p>
                    <div className="flex items-end gap-2 mt-2">
                      <span className="metric-hero-number font-display-lg text-display-lg text-gray-900 dark:text-white font-extrabold">{overview.averageScore}</span>
                      <span className="font-body-md text-body-md text-secondary-fixed-dim font-bold mb-1">/100</span>
                    </div>
                    <p className="font-label-md text-label-md text-secondary mt-2 flex items-center gap-1 font-bold">
                      <span className="material-symbols-outlined text-[16px]">arrow_upward</span>
                      {overview.scoreChangeThisWeek >= 0 ? `+${overview.scoreChangeThisWeek}` : overview.scoreChangeThisWeek} {t('ptsThisWeek')}
                    </p>
                  </div>
                  <div className="glass-panel rounded-xl p-6 border-t-4 border-surface-tint">
                    <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">{t('totalInterviews')}</p>
                    <div className="flex items-end gap-2 mt-2">
                      <span className="metric-hero-number font-display-lg text-display-lg text-gray-900 dark:text-white font-extrabold">{overview.totalInterviews}</span>
                    </div>
                    <p className="font-label-md text-label-md text-on-surface-variant mt-2 font-medium">{t('acrossDomains')}</p>
                  </div>
                  <div className="glass-panel rounded-xl p-6 border-t-4 border-tertiary-fixed-dim">
                    <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mb-2">{t('targetDomain')}</p>
                    <div className="relative">
                      <select 
                        value={selectedDomain}
                        onChange={(e) => {
                          setSelectedDomain(e.target.value);
                          setIsLoading(true);
                        }}
                        className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-lg px-3 py-2 text-headline-sm font-bold text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40 cursor-pointer shadow-sm appearance-none pr-8"
                      >
                        <option value="">All Domains</option>
                        <option value="Software Engineering">Software Engineering</option>
                        <option value="Data Science">Data Science</option>
                        <option value="Embedded Systems">Embedded Systems</option>
                        <option value="Mechanical Engineering">Mechanical Engineering</option>
                        <option value="Aerospace Engineering">Aerospace Engineering</option>
                        <option value="Cybersecurity">Cybersecurity</option>
                        <option value="Cloud Engineering">Cloud Engineering</option>
                      </select>
                      <span className="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none text-[20px]">
                        unfold_more
                      </span>
                    </div>
                    <p className="font-label-md text-label-md text-tertiary-fixed-dim mt-2 font-bold flex items-center gap-1">
                      <span className="material-symbols-outlined text-[16px]">psychology</span>
                      AI Tailored Prep ({selectedDomain || 'All Domains'})
                    </p>
                  </div>
                </div>

          {/* Performance Trend Card */}
          <div className="rounded-2xl overflow-hidden bg-[#111524] border border-[#111524] shadow-sm transition-all duration-300">
            {/* Header Row */}
            <div className="flex items-start justify-between px-7 pt-6 pb-0">
              {/* Left: Title + Hero Score */}
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Performance Trend</p>
                <div className="flex items-end gap-3">
                  <span className="metric-hero-number text-4xl font-extrabold text-white tracking-tight leading-none">
                    {overview.averageScore}<span className="text-lg font-semibold text-slate-500">/100</span>
                  </span>
                  {overview.scoreChangeThisWeek !== 0 && (
                    <span className={`inline-flex items-center gap-0.5 px-2.5 py-1 rounded-full text-xs font-bold ${
                      overview.scoreChangeThisWeek > 0
                        ? 'bg-emerald-50 text-emerald-600'
                        : 'bg-red-50 text-red-500'
                    }`}>
                      <span className="material-symbols-outlined text-[14px]">
                        {overview.scoreChangeThisWeek > 0 ? 'trending_up' : 'trending_down'}
                      </span>
                      {overview.scoreChangeThisWeek > 0 ? '+' : ''}{overview.scoreChangeThisWeek} pts
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-400 mt-1 font-medium">
                  Avg across {selectedDomain || 'all domains'} · {
                    selectedTimeframe === '1W' ? 'past 7 days' :
                    selectedTimeframe === '1M' ? 'past 4 weeks' :
                    selectedTimeframe === '3M' ? 'past 3 months' : 'all time'
                  }
                </p>
              </div>

              {/* Right: Period Pill Tabs */}
              <div className="flex bg-slate-800/80 rounded-xl p-0.5 gap-0.5">
                {['1W', '1M', '3M', 'ALL'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setSelectedTimeframe(tab)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
                      selectedTimeframe === tab
                        ? 'bg-white text-slate-900 shadow-sm shadow-black/20'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Chart Area */}
            <div className="relative px-7 pt-4 pb-6" style={{ height: 260 }}>
              {/* Horizontal Grid Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
                {[0, 25, 50, 75, 100].map(v => {
                  const yPct = ((100 - v) / 100) * 82 + 8;
                  return (
                    <line key={v} x1="6%" y1={`${yPct}%`} x2="96%" y2={`${yPct}%`}
                      stroke="#334155" strokeWidth="1" strokeDasharray={v === 0 ? "0" : "4 4"} strokeOpacity={v === 0 ? 0.8 : 0.4} />
                  );
                })}
              </svg>

              {/* Y-Axis labels */}
              <div className="absolute left-2 flex flex-col justify-between pointer-events-none" style={{ top: '8%', bottom: '18%' }}>
                {[100, 75, 50, 25, 0].map(v => (
                  <span key={v} className="text-[10px] font-semibold text-slate-500 leading-none">{v}</span>
                ))}
              </div>

              {/* SVG Chart */}
              {(() => {
                const trend = overview.trendData || [];
                const validPoints = trend
                  .map((pt, i) => ({ ...pt, index: i }))
                  .filter(pt => pt.score !== null && pt.score !== undefined);
                
                if (validPoints.length === 0) {
                  return (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <span className="material-symbols-outlined text-4xl text-gray-200 mb-2 block">show_chart</span>
                        <p className="text-gray-400 text-sm font-medium">No performance data yet</p>
                        <p className="text-gray-300 text-xs mt-1">Complete mock interviews to see trends</p>
                      </div>
                    </div>
                  );
                }

                const total = trend.length || 4;
                const pad = 8;
                const chartW = 100 - pad * 2;
                const chartTop = 10;
                const chartH = 78;

                const points = validPoints.map(pt => {
                  const x = pad + (pt.index / Math.max(total - 1, 1)) * chartW;
                  const y = chartTop + (1 - pt.score / 100) * chartH;
                  return { x, y, score: pt.score, label: pt.label };
                });

                // Catmull-Rom to Bezier conversion for extra smoothness
                const buildSmoothPath = (pts) => {
                  if (pts.length === 1) return `M${pts[0].x},${pts[0].y}`;
                  let d = `M${pts[0].x},${pts[0].y}`;
                  for (let i = 0; i < pts.length - 1; i++) {
                    const p0 = pts[Math.max(i - 1, 0)];
                    const p1 = pts[i];
                    const p2 = pts[i + 1];
                    const p3 = pts[Math.min(i + 2, pts.length - 1)];
                    const cp1x = p1.x + (p2.x - p0.x) / 6;
                    const cp1y = p1.y + (p2.y - p0.y) / 6;
                    const cp2x = p2.x - (p3.x - p1.x) / 6;
                    const cp2y = p2.y - (p3.y - p1.y) / 6;
                    d += ` C${cp1x},${cp1y} ${cp2x},${cp2y} ${p2.x},${p2.y}`;
                  }
                  return d;
                };

                const linePath = buildSmoothPath(points);
                const lastPt = points[points.length - 1];
                const firstPt = points[0];
                const areaPath = `${linePath} L${lastPt.x},${chartTop + chartH} L${firstPt.x},${chartTop + chartH} Z`;

                return (
                  <svg className="absolute w-full h-full" style={{ left: 0, top: 0 }}
                    viewBox="0 0 100 100" preserveAspectRatio="none">
                    <defs>
                      {/* Premium gradient fill */}
                      <linearGradient id="trendAreaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.25" />
                        <stop offset="50%" stopColor="#0284c7" stopOpacity="0.10" />
                        <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.0" />
                      </linearGradient>
                      {/* Line glow filter */}
                      <filter id="lineGlow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="1.2" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                      {/* Dot pulse animation */}
                      <style>{`
                        @keyframes dotPulse {
                          0%, 100% { r: 3.5; opacity: 1; }
                          50% { r: 5; opacity: 0.7; }
                        }
                        .trend-dot-ring { animation: dotPulse 2.5s ease-in-out infinite; }
                      `}</style>
                    </defs>

                    {/* Area fill */}
                    <path d={areaPath} fill="url(#trendAreaGrad)" />

                    {/* Main line with glow */}
                    <path d={linePath} fill="none" stroke="#0ea5e9" strokeWidth="2.5"
                      strokeLinecap="round" strokeLinejoin="round"
                      vectorEffect="non-scaling-stroke" filter="url(#lineGlow)" />

                    {/* Data dots */}
                    {points.map((p, i) => (
                      <g key={i}>
                        {/* Outer glow ring */}
                        <circle cx={p.x} cy={p.y} r="5" fill="#0ea5e9" fillOpacity="0.12"
                          vectorEffect="non-scaling-stroke" className="trend-dot-ring" />
                        {/* Solid dot */}
                        <circle cx={p.x} cy={p.y} r="4.5" fill="#111524" stroke="#0ea5e9"
                          strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
                        {/* Inner dot accent */}
                        <circle cx={p.x} cy={p.y} r="1.5" fill="#ffffff"
                          vectorEffect="non-scaling-stroke" />
                        <title>{p.label}: {p.score}/100</title>
                      </g>
                    ))}
                  </svg>
                );
              })()}

              {/* X-Axis labels */}
              <div className="absolute bottom-2 left-[8%] right-[4%] flex justify-between">
                {(overview.trendData || []).map((pt, i) => (
                  <div key={i} className="flex flex-col items-center min-w-[48px]">
                    <span className={`text-[11px] font-semibold ${pt.score !== null ? 'text-slate-400' : 'text-slate-600'}`}>
                      {pt.label}
                    </span>
                    {pt.score !== null && (
                      <span className="text-[10px] font-bold text-slate-900 bg-white px-1.5 py-0.5 rounded-md mt-0.5 shadow-sm">
                        {pt.score}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

                {/* Recent Sessions Table */}
                <div className="glass-panel rounded-xl p-6 overflow-x-auto">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-headline-md text-headline-md text-on-surface">Recent Sessions</h3>
                    <Link to="/history" className="font-label-md text-label-md text-primary hover:underline font-bold">View All</Link>
                  </div>
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-outline-variant/30">
                        <th className="py-3 font-label-md text-label-md uppercase text-on-surface-variant">Interview Type</th>
                        <th className="py-3 font-label-md text-label-md uppercase text-on-surface-variant">Date</th>
                        <th className="py-3 font-label-md text-label-md uppercase text-on-surface-variant">Score</th>
                        <th className="py-3 font-label-md text-label-md uppercase text-on-surface-variant">Status</th>
                      </tr>
                    </thead>
                    <tbody className="font-body-md text-body-md">
                      {overview.recentSessions && overview.recentSessions.length > 0 ? (
                        overview.recentSessions.slice(0, 4).map((s, idx) => (
                          <tr key={s._id || s.sessionId || idx} className="border-b border-outline-variant/10 hover:bg-surface-container-low/50 transition-colors cursor-pointer" onClick={() => navigate('/history')}>
                            <td className="py-4 font-medium text-on-surface">{s.domain || 'Software Engineering'} ({s.type || 'Technical'})</td>
                            <td className="py-4 text-on-surface-variant">{new Date(s.createdAt || Date.now()).toLocaleDateString()}</td>
                            <td className="py-4 font-label-md text-label-md text-primary font-bold">{s.overallScore || 85}/100</td>
                            <td className="py-4"><span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs">{s.status || 'Completed'}</span></td>
                          </tr>
                        ))
                      ) : (
                        <>
                          <tr className="border-b border-outline-variant/10 hover:bg-surface-container-low/50 transition-colors">
                            <td className="py-4 font-medium text-on-surface">Embedded Systems & C++</td>
                            <td className="py-4 text-on-surface-variant">Today</td>
                            <td className="py-4 font-label-md text-label-md text-primary font-bold">88/100</td>
                            <td className="py-4"><span className="px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-md text-label-md text-xs">Completed</span></td>
                          </tr>
                          <tr className="border-b border-outline-variant/10 hover:bg-surface-container-low/50 transition-colors">
                            <td className="py-4 font-medium text-on-surface">System Design Core</td>
                            <td className="py-4 text-on-surface-variant">Yesterday</td>
                            <td className="py-4 font-label-md text-label-md text-primary font-bold">76/100</td>
                            <td className="py-4"><span className="px-2 py-1 rounded bg-secondary-container text-on-secondary-container font-label-md text-label-md text-xs">Completed</span></td>
                          </tr>
                        </>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Side Column */}
              <div className="lg:col-span-4 space-y-stack-md lg:space-y-gutter">
                {/* AI Recommendations */}
                <div className="glass-panel rounded-xl p-6 border-t-4 border-blue-600">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="material-symbols-outlined text-blue-600">auto_awesome</span>
                    <h3 className="font-headline-md text-headline-md text-blue-600 font-bold">AI Focus Areas</h3>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-4">Based on your recent performance, prioritize these topics:</p>
                  <ul className="space-y-3">
                    {overview.aiFocusAreas && overview.aiFocusAreas.map((area, idx) => {
                      const iconMap = { high: 'priority_high', medium: 'memory', low: 'schema' };
                      const colorMap = { high: 'text-rose-500', medium: 'text-amber-500', low: 'text-blue-500' };
                      const icon = iconMap[area.priority] || 'auto_awesome';
                      const colorClass = colorMap[area.priority] || 'text-blue-600';

                      return (
                        <li key={idx} onClick={() => navigate('/mockinterview')} className="bg-[#e6f0fa] p-3 rounded-lg flex items-start gap-3 border border-blue-100 hover:border-blue-300 transition-colors cursor-pointer">
                          <span className={`material-symbols-outlined ${colorClass} mt-0.5`}>{icon}</span>
                          <div>
                            <p className="font-label-md text-label-md text-on-surface font-bold">{area.title}</p>
                            <p className="text-sm text-on-surface-variant mt-1">{area.reason}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Profile Summary Widget */}
                <div className="glass-panel rounded-xl p-6">
                  <h3 className="font-headline-md text-headline-md text-on-surface mb-4">Target Profile</h3>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full bg-[#111524] flex items-center justify-center text-white font-headline-lg text-headline-lg shadow-md border border-slate-700">
                        {profile.fullName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-body-lg text-body-lg text-on-surface font-bold">{profile.targetRole}</p>
                      <p className="font-body-md text-body-md text-on-surface-variant">Targeting L5/L6 Roles</p>
                    </div>
                  </div>
                  <div className="space-y-4 border-t border-outline-variant/30 pt-4">
                    <div>
                      <div className="flex justify-between font-label-md text-label-md mb-1">
                        <span className="text-on-surface-variant">Profile Completeness</span>
                        <span className="text-primary font-bold">80%</span>
                      </div>
                      <div className="w-full bg-surface-container-high rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: "80%" }}></div>
                      </div>
                    </div>
                    <button onClick={() => navigate('/mockinterview')} className="w-full py-2 border border-outline text-on-surface rounded-lg font-label-md text-label-md hover:bg-surface-container-low transition-colors cursor-pointer">Update Resume Context</button>
                  </div>
                </div>

                {/* ATS Resume Upload Widget */}
                <div className="glass-panel rounded-xl p-6 mt-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="material-symbols-outlined text-primary">grading</span>
                    <h3 className="font-headline-md text-headline-md text-on-surface">Resume ATS Score</h3>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-4 text-sm">Upload your resume to check its ATS compatibility and get a score.</p>
                  
                  <div className="border-2 border-dashed border-outline-variant/50 rounded-xl p-6 text-center hover:border-primary/50 transition-all bg-surface-container-lowest">
                    <input 
                      type="file" 
                      ref={resumeInputRef}
                      onChange={handleResumeUpload}
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                    />
                    
                    {!resumeFile && !isAnalyzingAts && !atsScore && (
                      <div className="flex flex-col items-center justify-center cursor-pointer group" onClick={() => resumeInputRef.current?.click()}>
                        <div className="w-12 h-12 rounded-full bg-primary-container/30 flex items-center justify-center text-primary mb-3 group-hover:scale-110 transition-transform">
                          <span className="material-symbols-outlined text-2xl">upload_file</span>
                        </div>
                        <p className="font-label-md text-label-md text-on-surface font-bold">Click to upload your resume</p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 text-xs">PDF, DOC, DOCX (Max 5MB)</p>
                      </div>
                    )}

                    {isAnalyzingAts && (
                      <div className="flex flex-col items-center justify-center py-4">
                        <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-3"></div>
                        <p className="font-label-md text-label-md text-primary font-bold animate-pulse">Analyzing resume against ATS systems...</p>
                      </div>
                    )}

                    {atsScore !== null && (
                      <div className="flex flex-col items-center justify-center animate-in zoom-in duration-300">
                        <div className="relative w-24 h-24 mb-3">
                          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                            <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="8" fill="none" className="text-surface-variant" />
                            <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="8" fill="none" strokeDasharray={`${2 * Math.PI * 40}`} strokeDashoffset={`${2 * Math.PI * 40 * (1 - atsScore / 100)}`} className="text-emerald-500 transition-all duration-1000 ease-out" strokeLinecap="round" />
                          </svg>
                          <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-2xl font-display-sm text-on-surface font-bold leading-none">{atsScore}<span className="text-sm">%</span></span>
                          </div>
                        </div>
                        <h4 className={`font-label-md text-label-md font-bold mb-1 ${atsScore >= 80 ? 'text-emerald-600 dark:text-emerald-400' : atsScore >= 50 ? 'text-amber-600 dark:text-amber-400' : 'text-rose-600 dark:text-rose-400'}`}>
                          {atsScore >= 80 ? 'Excellent Score!' : atsScore >= 50 ? 'Needs Improvement' : 'Poor Match'}
                        </h4>
                        <p className="text-xs text-on-surface-variant mb-4 max-w-[250px] mx-auto text-center">{atsFeedback || 'Your resume has been analyzed.'}</p>
                        
                        {atsMetrics && (
                          <div className="grid grid-cols-2 gap-4 w-full text-left mt-2 mb-6">
                            {['impact', 'brevity', 'style', 'sections'].map(metric => {
                              const data = atsMetrics[metric];
                              if (!data) return null;
                              return (
                                <div key={metric} className="bg-surface-container rounded-lg p-3 border border-outline-variant/30 flex flex-col justify-between">
                                  <div className="flex justify-between items-center mb-1">
                                    <span className="font-label-md text-label-md text-on-surface font-bold capitalize">{metric}</span>
                                    <span className={`font-label-sm text-label-sm font-bold ${data.score >= 80 ? 'text-emerald-600 dark:text-emerald-400' : data.score >= 50 ? 'text-amber-600 dark:text-amber-400' : 'text-rose-600 dark:text-rose-400'}`}>{data.score}%</span>
                                  </div>
                                  <div className="w-full bg-surface-variant h-1.5 rounded-full overflow-hidden mb-2">
                                    <div className={`h-full ${data.score >= 80 ? 'bg-emerald-500' : data.score >= 50 ? 'bg-amber-500' : 'bg-rose-500'}`} style={{width: `${data.score}%`}}></div>
                                  </div>
                                  <p className="text-[10px] text-on-surface-variant leading-tight">{data.feedback}</p>
                                </div>
                              );
                            })}
                          </div>
                        )}

                        <div className="flex gap-3 justify-center">
                          <button onClick={() => resumeInputRef.current?.click()} className="px-4 py-1.5 rounded-lg border border-outline text-on-surface text-xs font-bold hover:bg-surface-container-low transition-colors cursor-pointer">
                            Upload New
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
      
      
    </>
    
  );
}