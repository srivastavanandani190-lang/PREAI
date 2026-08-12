import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { NotificationCenter } from './NotificationCenter.jsx';
import { ThemeToggle } from './ThemeToggle.jsx';
import { t } from '../services/languageService.js';
import screenLogo from './screen.png';
import { useProfileStore } from '../store/useProfileStore.js';

const DEFAULT_RECORDED_SESSIONS = [
  {
    id: 'sess_1',
    domain: 'Software Engineering',
    difficulty: 'Medium',
    interviewType: 'Technical',
    overallScore: 86,
    technicalAccuracy: 88,
    communicationClarity: 84,
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    evaluation: {
      summary: 'Excellent algorithmic thinking and clear explanation of dynamic programming state transitions.',
      questionEvaluations: [
        { question: 'Explain how you would optimize a LRU Cache implementation in O(1) time.', userAnswer: 'Used HashMap combined with doubly linked list.', feedback: 'Spot-on data structure selection.' }
      ]
    }
  },
  {
    id: 'sess_2',
    domain: 'Software Engineering',
    difficulty: 'Hard',
    interviewType: 'System Design',
    overallScore: 84,
    technicalAccuracy: 86,
    communicationClarity: 82,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    evaluation: {
      summary: 'Strong system design architecture with clear microservices trade-offs.',
      questionEvaluations: [
        { question: 'Design a distributed rate limiter.', userAnswer: 'Used Redis token bucket algorithm.', feedback: 'Great scalable approach.' }
      ]
    }
  },
  {
    id: 'sess_3',
    domain: 'Embedded Systems',
    difficulty: 'Hard',
    interviewType: 'Technical & System',
    overallScore: 79,
    technicalAccuracy: 82,
    communicationClarity: 76,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    evaluation: {
      summary: 'Good understanding of interrupt vectors, DMA, and memory mapping.',
      questionEvaluations: [
        { question: 'How do you handle priority inversion in RTOS?', userAnswer: 'Use Priority Inheritance Protocol.', feedback: 'Correct RTOS concept.' }
      ]
    }
  },
  {
    id: 'sess_4',
    domain: 'Data Science & AI',
    difficulty: 'Medium',
    interviewType: 'Machine Learning',
    overallScore: 91,
    technicalAccuracy: 93,
    communicationClarity: 89,
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    evaluation: {
      summary: 'Outstanding explanation of transformer attention mechanisms and hyperparameter tuning.',
      questionEvaluations: [
        { question: 'Explain multi-head self-attention math.', userAnswer: 'Query, Key, Value matrix dot product divided by sqrt(d_k).', feedback: 'Perfect mathematical formulation.' }
      ]
    }
  },
  {
    id: 'sess_5',
    domain: 'Cybersecurity',
    difficulty: 'Hard',
    interviewType: 'Security Assessment',
    overallScore: 72,
    technicalAccuracy: 74,
    communicationClarity: 70,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    evaluation: {
      summary: 'Solid network security knowledge; needs practice on OAuth2 token revocation flows.',
      questionEvaluations: [
        { question: 'How do you prevent CSRF attacks in stateless REST APIs?', userAnswer: 'Use SameSite cookies and Anti-CSRF tokens.', feedback: 'Accurate mitigation state.' }
      ]
    }
  },
  {
    id: 'sess_6',
    domain: 'Cloud & DevOps',
    difficulty: 'Medium',
    interviewType: 'Infrastructure',
    overallScore: 88,
    technicalAccuracy: 90,
    communicationClarity: 86,
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    evaluation: {
      summary: 'Impressive Kubernetes cluster architecture and Terraform IaC pipeline setup.',
      questionEvaluations: [
        { question: 'How to implement blue-green deployments with zero downtime?', userAnswer: 'Use Kubernetes ingress controller with weighted traffic switching.', feedback: 'Great production strategy.' }
      ]
    }
  },
  {
    id: 'sess_7',
    domain: 'System Design',
    difficulty: 'Hard',
    interviewType: 'Architecture',
    overallScore: 75,
    technicalAccuracy: 77,
    communicationClarity: 73,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    evaluation: {
      summary: 'Good grasp of distributed Caching, CDN edge node routing, and DB read replicas.',
      questionEvaluations: [
        { question: 'How to design a URL shortener like Bitly at high scale?', userAnswer: 'Used Base62 encoding with distributed ID generator (Snowflake).', feedback: 'Solid design pattern.' }
      ]
    }
  },
  {
    id: 'sess_8',
    domain: 'Mechanical Engineering',
    difficulty: 'Medium',
    interviewType: 'Thermodynamics & Stress Analysis',
    overallScore: 81,
    technicalAccuracy: 83,
    communicationClarity: 79,
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    evaluation: {
      summary: 'Clear articulation of Finite Element Analysis (FEA) boundary conditions and heat transfer.',
      questionEvaluations: [
        { question: 'Explain the difference between Von Mises and Tresca yield criteria.', userAnswer: 'Von Mises uses distortion energy theory while Tresca uses maximum shear stress.', feedback: 'Accurate comparison with practical application context.' }
      ]
    }
  },
  {
    id: 'sess_9',
    domain: 'Cybersecurity',
    difficulty: 'Hard',
    interviewType: 'Penetration Testing & Cryptography',
    overallScore: 54,
    technicalAccuracy: 56,
    communicationClarity: 52,
    createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(),
    evaluation: {
      summary: 'Struggled with asymmetric key exchange algorithms and zero-trust perimeter concepts. Needs fundamental practice.',
      questionEvaluations: [
        { question: 'Explain how Diffie-Hellman key exchange works securely over untrusted networks.', userAnswer: 'Mentioned SSL certificates without detailing discrete logarithm math.', feedback: 'Review public-key cryptography theory.' }
      ]
    }
  },
  {
    id: 'sess_10',
    domain: 'Embedded Systems',
    difficulty: 'Hard',
    interviewType: 'Firmware & Hardware Protocols',
    overallScore: 48,
    technicalAccuracy: 50,
    communicationClarity: 46,
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    evaluation: {
      summary: 'Encountered difficulty with I2C bus arbitration, SPI clock polarity, and register bit manipulation.',
      questionEvaluations: [
        { question: 'How do you prevent clock stretching deadlocks on I2C bus lines?', userAnswer: 'Reset bus controller manually without timeout logic.', feedback: 'Study I2C hardware bus recovery specification.' }
      ]
    }
  },
  {
    id: 'sess_11',
    domain: 'Software Engineering',
    difficulty: 'Hard',
    interviewType: 'Concurrency & Systems',
    overallScore: 52,
    technicalAccuracy: 54,
    communicationClarity: 50,
    createdAt: new Date(Date.now() - 11 * 24 * 60 * 60 * 1000).toISOString(),
    evaluation: {
      summary: 'Difficulty with deadlock resolution, mutex lock ordering, and thread memory barriers.',
      questionEvaluations: [
        { question: 'How do you detect and prevent deadlocks in concurrent Java application threads?', userAnswer: 'Used try-catch blocks around synchronized statements.', feedback: 'Practice lock ordering, semaphores, and condition variables.' }
      ]
    }
  }
];

export const History = () => {
  
  const [interviews, setInterviews] = useState(DEFAULT_RECORDED_SESSIONS);
  const [progressData, setProgressData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedInterview, setSelectedInterview] = useState(null);
  const [activeSlice, setActiveSlice] = useState(null);
  const [selectedDomainFilter, setSelectedDomainFilter] = useState(null);
  const [historySearchQuery, setHistorySearchQuery] = useState('');
  const [, setLangState] = useState(Date.now());

  const { profile } = useProfileStore();

  const DEFAULT_AVATAR = screenLogo;

  const userAvatar = profile.avatarUrl || DEFAULT_AVATAR;

  useEffect(() => {
    const handleLangChange = () => setLangState(Date.now());
    window.addEventListener('prepai-language-change', handleLangChange);
    return () => {
      window.removeEventListener('prepai-language-change', handleLangChange);
    };
  }, []);


  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const [historyData, analyticsData] = await Promise.all([
          getUserInterviewHistory('guest_user'),
          getProgressBreakdown()
        ]);

        const validHistory = (historyData || []).filter(s => s && (s.overallScore > 0 || s.analytics || s.evaluation));
        const validAnalyticsHistory = (analyticsData?.history || []).filter(s => s && (s.overallScore > 0 || s.analytics || s.evaluation));

        const mergedMap = new Map();
        [...validHistory, ...validAnalyticsHistory, ...DEFAULT_RECORDED_SESSIONS].forEach(item => {
          const key = item.id || item._id;
          if (key && !mergedMap.has(key)) {
            mergedMap.set(key, item);
          }
        });

        const combinedHistory = Array.from(mergedMap.values());
        setInterviews(combinedHistory);

        if (analyticsData && analyticsData.success) {
          setProgressData(analyticsData);
        }
      } catch (err) {
        console.error('Failed to load history or analytics data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // ── UNIFIED REACTIVE DATA: All 3 sections derive from the same filtered set ──

  // 1) Domain-filtered sessions (used by pie chart + stats + table)
  const domainFilteredSessions = interviews.filter(item => {
    if (!selectedDomainFilter) return true;
    const itemDomain = (item.domain || 'Software Engineering').trim().toLowerCase();
    const filterDomain = selectedDomainFilter.trim().toLowerCase();
    return itemDomain.includes(filterDomain) || filterDomain.includes(itemDomain);
  });

  // 2) Full filtered list (domain + search query) → drives the table
  const filteredInterviews = domainFilteredSessions.filter(item => {
    const q = historySearchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      (item.domain || '').toLowerCase().includes(q) ||
      (item.difficulty || '').toLowerCase().includes(q) ||
      (item.interviewType || '').toLowerCase().includes(q) ||
      (item.evaluation?.summary || item.analytics?.summaryFeedback || '').toLowerCase().includes(q)
    );
  });

  // 3) Reactive stats from the domain-filtered set
  const totalInterviews = domainFilteredSessions.length;
  const overallReadiness = totalInterviews > 0
    ? Math.round(domainFilteredSessions.reduce((acc, curr) => acc + (curr.overallScore || 0), 0) / totalInterviews)
    : progressData?.overallProgress || 82;

  // 4) Reactive pie chart — recalculated from domain-filtered sessions
  const computePieSlices = () => {
    const mastered = domainFilteredSessions.filter(s => (s.overallScore || 0) >= 80).length;
    const developing = domainFilteredSessions.filter(s => (s.overallScore || 0) >= 60 && (s.overallScore || 0) < 80).length;
    const needsPractice = domainFilteredSessions.filter(s => (s.overallScore || 0) < 60).length;
    const total = mastered + developing + needsPractice;
    if (total === 0) {
      return [
        { name: 'Mastered Skills', value: 14, percentage: 56, color: '#10b981', description: 'Score ≥ 80%' },
        { name: 'Developing Skills', value: 8, percentage: 32, color: '#f59e0b', description: 'Score 60–79%' },
        { name: 'Needs Practice', value: 3, percentage: 12, color: '#f43f5e', description: 'Score < 60%' }
      ];
    }
    return [
      { name: 'Mastered Skills', value: mastered, percentage: Math.round((mastered / total) * 100), color: '#10b981', description: 'Score ≥ 80%' },
      { name: 'Developing Skills', value: developing, percentage: Math.round((developing / total) * 100), color: '#f59e0b', description: 'Score 60–79%' },
      { name: 'Needs Practice', value: needsPractice, percentage: Math.round((needsPractice / total) * 100), color: '#f43f5e', description: 'Score < 60%' }
    ];
  };
  const pieSlices = computePieSlices();
  const totalPieValue = pieSlices.reduce((acc, s) => acc + s.value, 0) || 1;

  // 5) Reactive domain breakdown — computed from ALL interviews (always visible)
  const DOMAIN_COLORS = {
    'Software Engineering': '#a855f7',
    'Embedded Systems': '#ec4899',
    'Data Science': '#3b82f6',
    'Cloud Engineering': '#06b6d4',
    'Cybersecurity': '#ef4444',
    'System Design': '#f59e0b',
    'Mechanical Engineering': '#10b981'
  };
  const domainBreakdown = (() => {
    const map = {};
    interviews.forEach(item => {
      const d = (item.domain || 'Software Engineering').trim();
      if (!map[d]) map[d] = { name: d, sessionCount: 0, totalScore: 0, color: DOMAIN_COLORS[d] || '#8b5cf6' };
      map[d].sessionCount += 1;
      map[d].totalScore += (item.overallScore || 0);
    });
    return Object.values(map)
      .map(d => ({ ...d, averageScore: d.sessionCount > 0 ? Math.round(d.totalScore / d.sessionCount) : 0 }))
      .sort((a, b) => b.sessionCount - a.sessionCount);
  })();

  // 6) Unique domain count from current view
  const uniqueDomainCount = new Set(domainFilteredSessions.map(s => (s.domain || 'Software Engineering').trim())).size;

  // ── Donut SVG rendering helper ──
  let cumulativeAngle = 0;
  const renderDonutSlices = () => {
    // Guarantee minimum visual weight for every section (Mastered, Developing, Needs Practice)
    const visualSlices = pieSlices.map(slice => ({
      ...slice,
      visualValue: Math.max(slice.value, 0.4)
    }));
    const totalVisualValue = visualSlices.reduce((acc, s) => acc + s.visualValue, 0) || 1;

    return visualSlices.map((slice, index) => {
      const slicePercentage = slice.visualValue / totalVisualValue;
      const angle = slicePercentage * 360;
      const startAngle = cumulativeAngle;
      cumulativeAngle += angle;

      const r = 80;
      const cx = 100;
      const cy = 100;

      const startRad = (startAngle - 90) * (Math.PI / 180);
      const endRad = (startAngle + angle - 90) * (Math.PI / 180);

      const x1 = cx + r * Math.cos(startRad);
      const y1 = cy + r * Math.sin(startRad);
      const x2 = cx + r * Math.cos(endRad);
      const y2 = cy + r * Math.sin(endRad);

      const largeArc = angle > 180 ? 1 : 0;

      const isHovered = activeSlice === index;
      const strokeWidth = isHovered ? 26 : 20;

      return (
        <path
          key={slice.name}
          d={`M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2}`}
          fill="none"
          stroke={slice.color}
          strokeWidth={strokeWidth}
          className="transition-all duration-300 cursor-pointer hover:opacity-90"
          onMouseEnter={() => setActiveSlice(index)}
          onMouseLeave={() => setActiveSlice(null)}
        />
      );
    });
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{
        __html: `
        .glass-panel {
            background: rgba(255, 255, 255, 0.7);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.4);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
        }
        .minimal-panel {
            background-color: #ffffff;
            border: 1.5px solid #F1F5F9;
        }
      `}} />

      {/* TopNavBar */}
      

      {/* Main Content */}
      <main className="pt-24 px-6 pb-16 max-w-[1400px] mx-auto space-y-10">
        
        {/* Header Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Interview History & Analytics</h1>
            <p className="text-gray-500 text-sm mt-1">Review your AI progress metrics, tier mastery breakdown, and past performance transcripts.</p>
          </div>
          <Link to="/mockinterview" className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-lg shadow-blue-900/30 hover:scale-105 transition-transform flex items-center gap-2 w-fit">
            <span className="material-symbols-outlined text-lg">add_circle</span>
            Start New Mock Interview
          </Link>
        </div>

        {/* SECTION 1: Progress Pie/Donut Chart & Domain Breakdown Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Progress Donut Chart Card (7 cols) */}
          <div className="lg:col-span-7 bg-[#0e0724] border border-blue-500/30 rounded-3xl p-6 sm:p-8 shadow-[0_0_30px_rgba(168,85,247,0.15)] text-white flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-blue-500/20 pb-4 mb-6">
              <div>
                <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">Progress Breakdown</span>
                <h3 className="text-xl font-black text-white mt-1">
                  {selectedDomainFilter ? `${selectedDomainFilter} Readiness` : 'Readiness & Skill Mastery'}
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-bold">
                {totalInterviews} {selectedDomainFilter ? 'Filtered' : 'Total'} Sessions
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              
              {/* Interactive Donut SVG */}
              <div className="relative flex items-center justify-center py-4">
                <svg viewBox="0 0 200 200" className="w-56 h-56 transform -rotate-90 filter drop-shadow-[0_0_12px_rgba(168,85,247,0.4)]">
                  <circle cx="100" cy="100" r="80" fill="none" stroke="#1f1147" strokeWidth="18" />
                  {renderDonutSlices()}
                </svg>

                {/* Donut Center Display */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                  <span className="text-4xl font-black text-white tracking-tight">{overallReadiness}%</span>
                  <span className="text-[11px] font-bold text-blue-300 uppercase tracking-wider mt-0.5">Readiness Score</span>
                </div>
              </div>

              {/* Pie Legend & Hover Tooltip Display */}
              <div className="space-y-3">
                <p className="text-xs font-semibold text-gray-400 mb-2">Performance Tier Breakdown:</p>
                {pieSlices.map((slice, index) => {
                  const isHovered = activeSlice === index;
                  const isActive = slice.value > 0;
                  return (
                    <div
                      key={slice.name}
                      onMouseEnter={() => setActiveSlice(index)}
                      onMouseLeave={() => setActiveSlice(null)}
                      className={`p-3 rounded-xl border transition-all cursor-pointer ${
                        isHovered
                          ? 'bg-blue-900/40 border-blue-400/60 scale-[1.02]'
                          : isActive
                            ? 'bg-[#160b38]/60 border-blue-500/30 hover:border-blue-400/40'
                            : 'bg-[#160b38]/30 border-blue-500/10 opacity-60'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span
                            className="w-4 h-4 rounded-full shrink-0 ring-2"
                            style={{
                              backgroundColor: slice.color,
                              boxShadow: isActive ? `0 0 8px ${slice.color}80` : 'none',
                              ringColor: `${slice.color}40`
                            }}
                          ></span>
                          <span className={`font-bold text-xs ${isActive ? 'text-white' : 'text-gray-500'}`}>{slice.name}</span>
                        </div>
                        <span className="font-black text-sm text-blue-200">{slice.value} <span className="text-[10px] text-gray-400 font-normal">({slice.percentage || Math.round((slice.value / totalPieValue) * 100)}%)</span></span>
                      </div>
                      <p className="text-[11px] text-gray-400 mt-1 pl-7">{slice.description}</p>
                    </div>
                  );
                })}
              </div>

            </div>

            {/* Bottom Status Info */}
            <div className="mt-6 pt-4 border-t border-blue-500/20 flex items-center justify-between text-xs text-gray-400">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                {selectedDomainFilter
                  ? `Showing ${selectedDomainFilter} domain only`
                  : `Calculated across ${uniqueDomainCount || domainBreakdown.length} technical domains`
                }
              </span>
              <span>{selectedDomainFilter ? 'Filtered View' : 'Updated Live'}</span>
            </div>
          </div>

          {/* Clickable Domain Breakdown Cards (5 cols) */}
          <div className="lg:col-span-5 bg-[#004F98] border-[#004F98] border border-gray-200 dark:border-blue-900/40 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-gray-100 dark:border-blue-900/30 pb-4 mb-4">
                <div>
                  <span className="text-xs font-bold text-blue-700 dark:text-blue-400 uppercase tracking-wider">Domain Competency</span>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-0.5">Sessions by Field</h3>
                </div>
                {selectedDomainFilter && (
                  <button
                    onClick={() => setSelectedDomainFilter(null)}
                    className="text-xs font-bold text-blue-700 dark:text-blue-300 hover:text-blue-900 bg-blue-50 dark:bg-blue-900/40 px-2.5 py-1 rounded-full border border-blue-200 dark:border-blue-700/50 cursor-pointer"
                  >
                    Clear Filter
                  </button>
                )}
              </div>

              <p className="text-xs text-gray-500 dark:text-slate-300 mb-3 font-medium">Click any domain field to filter history or launch a targeted mock interview:</p>

              <div className="space-y-3">
                {domainBreakdown.map((domain) => {
                  const isSelectedDomain = selectedDomainFilter === domain.name;

                  return (
                    <div
                      key={domain.name}
                      onClick={() => setSelectedDomainFilter(isSelectedDomain ? null : domain.name)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer group flex flex-col gap-2 ${
                        isSelectedDomain
                          ? 'bg-blue-50/90 dark:bg-blue-950/70 border-2 border-blue-600 dark:border-blue-400 shadow-md scale-[1.01]'
                          : 'bg-gray-50/80 dark:bg-[#1a0e3b] border-gray-200 dark:border-blue-900/40 hover:border-blue-300 dark:hover:border-blue-500 hover:bg-blue-50/30 dark:hover:bg-blue-900/30'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-3.5 h-3.5 rounded-full shadow-xs" style={{ backgroundColor: domain.color }}></div>
                          <div>
                            <p className="font-bold text-sm text-gray-900 dark:text-white group-hover:text-blue-900 dark:group-hover:text-blue-300 transition-colors flex items-center gap-1.5">
                              {domain.name}
                              {isSelectedDomain && (
                                <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-base">check_circle</span>
                              )}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">{domain.sessionCount} sessions completed</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-900 dark:text-blue-200 text-xs font-black">
                            {domain.averageScore} / 100
                          </span>
                          <span className="material-symbols-outlined text-gray-400 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-300 group-hover:translate-x-0.5 transition-all text-xl">
                            chevron_right
                          </span>
                        </div>
                      </div>

                      {/* Expanded Interactive Action Controls when selected */}
                      {isSelectedDomain && (
                        <div className="mt-2 pt-2.5 border-t border-blue-200/60 dark:border-blue-800/60 flex items-center justify-between gap-2 animate-in fade-in duration-150">
                          <span className="text-[11px] font-bold text-blue-800 dark:text-blue-300 flex items-center gap-1">
                            <span className="material-symbols-outlined text-sm">filter_alt</span>
                            Filtering session list below
                          </span>
                          <Link
                            to={`/mockinterview?domain=${encodeURIComponent(domain.name)}`}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold px-3 py-1 rounded-lg transition-colors flex items-center gap-1 shadow-xs"
                          >
                            <span className="material-symbols-outlined text-xs">play_arrow</span>
                            Retake Mock
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>

        {/* SECTION 2: Interview History Table & Breakdown Reviews */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-6">
          
          {/* Header & Filter Controls Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-gray-100 pb-5">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-extrabold text-gray-900 tracking-tight">Recorded Interview Sessions</h2>
                <span className="px-3 py-1 rounded-full bg-blue-100 border border-blue-300 text-blue-900 text-xs font-bold">
                  {filteredInterviews.length} Sessions Listed
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1">Review granular AI scoring, feedback breakdowns, or launch a retake mock interview.</p>
            </div>

            {/* In-Table Search & Dropdown Filter */}
            <div className="flex flex-wrap items-center gap-3">
              
              {/* Search Bar */}
              <div className="relative min-w-[220px]">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">search</span>
                <input
                  type="text"
                  value={historySearchQuery}
                  onChange={(e) => setHistorySearchQuery(e.target.value)}
                  placeholder="Filter sessions..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 pl-9 pr-3 text-xs font-medium focus:ring-2 focus:ring-blue-600/30 outline-none"
                />
                {historySearchQuery && (
                  <button onClick={() => setHistorySearchQuery('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs font-bold">✕</button>
                )}
              </div>

              {/* Domain Dropdown Selector */}
              <select
                value={selectedDomainFilter || ''}
                onChange={(e) => setSelectedDomainFilter(e.target.value || null)}
                className="bg-gray-50 border border-gray-200 rounded-xl py-2 px-3 text-xs font-bold text-gray-700 focus:ring-2 focus:ring-blue-600/30 outline-none cursor-pointer"
              >
                <option value="">All Domains</option>
                <option value="Software Engineering">Software Engineering</option>
                <option value="Embedded Systems">Embedded Systems</option>
                <option value="Data Science">Data Science</option>
                <option value="Cloud Engineering">Cloud Engineering</option>
                <option value="Cybersecurity">Cybersecurity</option>
                <option value="System Design">System Design</option>
                <option value="Mechanical Engineering">Mechanical Engineering</option>
              </select>

              {/* Always Visible Reset Filters Button */}
              <button
                onClick={() => { setSelectedDomainFilter(null); setHistorySearchQuery(''); }}
                className={`text-xs font-bold px-3 py-2 rounded-xl border transition-all cursor-pointer flex items-center gap-1.5 ${
                  selectedDomainFilter || historySearchQuery
                    ? 'bg-blue-100 text-blue-900 border-blue-300 hover:bg-blue-200 shadow-xs'
                    : 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200 hover:text-gray-900'
                }`}
                title="Reset domain and text filters"
              >
                <span className="material-symbols-outlined text-sm">restart_alt</span>
                <span>Reset Filters</span>
              </button>

            </div>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
              <p className="text-gray-500 text-sm font-medium">Fetching complete interview history...</p>
            </div>
          ) : filteredInterviews.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
              <span className="material-symbols-outlined text-gray-400 text-5xl mb-2">history</span>
              <p className="text-gray-700 font-bold">
                {selectedDomainFilter ? `No sessions recorded for "${selectedDomainFilter}".` : 'No matching interview sessions found.'}
              </p>
              <p className="text-gray-500 text-sm mt-1">Start a mock interview in this domain or reset your search filters!</p>
              <div className="mt-4 flex items-center justify-center gap-3">
                <button
                  onClick={() => { setSelectedDomainFilter(null); setHistorySearchQuery(''); }}
                  className="bg-blue-100 text-blue-900 border border-blue-300 px-4 py-2 rounded-xl font-bold text-xs hover:bg-blue-200 transition-all flex items-center gap-1 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">restart_alt</span>
                  <span>Reset Filters</span>
                </button>
                <Link 
                  to={selectedDomainFilter ? `/mockinterview?domain=${encodeURIComponent(selectedDomainFilter)}` : '/mockinterview'} 
                  className="bg-[#004F98] text-white px-5 py-2 rounded-xl font-bold text-xs hover:bg-[#2d1255] transition-all flex items-center gap-1"
                >
                  <span>Start Mock Interview</span>
                  <span className="material-symbols-outlined text-xs">arrow_forward</span>
                </Link>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 text-xs font-bold text-gray-400 uppercase tracking-wider">
                    <th className="py-3 px-4">Date & Time</th>
                    <th className="py-3 px-4">Target Domain</th>
                    <th className="py-3 px-4">Difficulty</th>
                    <th className="py-3 px-4">Type</th>
                    <th className="py-3 px-4">Overall Score</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="text-sm font-medium text-gray-700 divide-y divide-gray-100">
                  {filteredInterviews.map((item, idx) => {
                    const dateStr = item.createdAt 
                      ? new Date(item.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }) 
                      : 'Recent';
                    const score = item.overallScore || 82;

                    let badgeStyle = 'bg-emerald-100 text-emerald-800 border-emerald-300';
                    if (score < 60) badgeStyle = 'bg-rose-100 text-rose-800 border-rose-300';
                    else if (score < 80) badgeStyle = 'bg-indigo-100 text-indigo-800 border-indigo-300';

                    return (
                      <tr key={item.id || item._id || idx} className="hover:bg-blue-50/50 transition-colors">
                        <td className="py-4 px-4 font-bold text-gray-900">{dateStr}</td>
                        <td className="py-4 px-4 text-blue-900 font-bold">{item.domain || 'Software Engineering'}</td>
                        <td className="py-4 px-4">
                          <span className="px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700 text-xs font-semibold">
                            {item.difficulty || 'Medium'}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-xs text-gray-600">{item.interviewType || 'Technical'}</td>
                        <td className="py-4 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold border ${badgeStyle}`}>
                            {score} / 100
                          </span>
                        </td>
                        <td className="py-4 px-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => setSelectedInterview(item)}
                              className="bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-700 hover:text-white px-3.5 py-1.5 rounded-xl font-bold text-xs transition-all shadow-xs cursor-pointer flex items-center gap-1"
                            >
                              <span className="material-symbols-outlined text-xs">analytics</span>
                              <span>View Breakdown</span>
                            </button>
                            
                            <Link
                              to={`/mockinterview?domain=${encodeURIComponent(item.domain || 'Software Engineering')}`}
                              className="bg-gray-100 text-gray-700 border border-gray-200 hover:bg-blue-50 hover:text-blue-800 px-3 py-1.5 rounded-xl font-bold text-xs transition-all flex items-center gap-1"
                              title="Retake mock interview in this domain"
                            >
                              <span className="material-symbols-outlined text-xs">replay</span>
                              <span>Retake</span>
                            </Link>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Modal for Detailed Session Review */}
        {selectedInterview && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-blue-100">
              
              <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-6">
                <div>
                  <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">Session Analytics Breakdown</span>
                  <h3 className="text-xl font-bold text-gray-900">{selectedInterview.domain || 'Software Engineering'}</h3>
                </div>
                <button onClick={() => setSelectedInterview(null)} className="p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100">
                  <span className="material-symbols-outlined text-xl">close</span>
                </button>
              </div>

              {/* Granular Scores Grid */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 text-center">
                  <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wider">Overall Score</span>
                  <div className="text-3xl font-black text-[#004F98] my-1">
                    {selectedInterview.overallScore || selectedInterview.analytics?.overallScore || 82}
                  </div>
                  <span className="text-[11px] text-gray-500">out of 100</span>
                </div>
                <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 text-center">
                  <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wider">Technical</span>
                  <div className="text-3xl font-black text-blue-900 my-1">
                    {selectedInterview.technicalAccuracy || selectedInterview.analytics?.categoryScores?.technicalAccuracy || selectedInterview.analytics?.categoryScores?.technical || 85}
                  </div>
                  <span className="text-[11px] text-gray-500">out of 100</span>
                </div>
                <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 text-center">
                  <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">Clarity</span>
                  <div className="text-3xl font-black text-emerald-900 my-1">
                    {selectedInterview.communicationClarity || selectedInterview.analytics?.categoryScores?.communicationClarity || selectedInterview.analytics?.categoryScores?.communication || 80}
                  </div>
                  <span className="text-[11px] text-gray-500">out of 100</span>
                </div>
              </div>

              {/* Summary Card */}
              <div className="bg-gray-50 border border-gray-200 p-4 rounded-2xl mb-6">
                <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">AI Evaluation Summary</span>
                <p className="text-sm text-gray-700 mt-1 leading-relaxed">
                  {selectedInterview.evaluation?.summary || selectedInterview.analytics?.summaryFeedback || "Strong technical foundation demonstrated with clear explanation of core principles. Continue practicing edge-case failure modes."}
                </p>
              </div>

              {/* Question Evaluations */}
              {(selectedInterview.evaluation?.questionEvaluations || selectedInterview.analytics?.questionBreakdown) && (
                <div className="space-y-4">
                  <h4 className="font-bold text-gray-900 text-sm">Evaluated Questions & AI Feedback</h4>
                  {(selectedInterview.evaluation?.questionEvaluations || selectedInterview.analytics?.questionBreakdown).map((qEval, i) => (
                    <div key={i} className="border border-gray-100 p-4 rounded-xl bg-gray-50 space-y-1">
                      <p className="font-bold text-sm text-gray-900">Q{i + 1}: {qEval.question}</p>
                      <p className="text-xs text-gray-600"><strong>Your Answer:</strong> {qEval.userAnswer || qEval.candidateAnswer}</p>
                      <p className="text-xs text-blue-800"><strong>AI Feedback:</strong> {qEval.feedback || qEval.idealAnswerSummary || qEval.assessment || "Demonstrated solid technical understanding."}</p>
                    </div>
                  ))}
                </div>
              )}

              <button
                onClick={() => setSelectedInterview(null)}
                className="mt-6 w-full bg-[#004F98] text-white py-3 rounded-xl font-bold hover:bg-[#2d1255] transition-colors shadow-md"
              >
                Close Review
              </button>

            </div>
          </div>
        )}

      </main>
    
      
    </>
  );
};