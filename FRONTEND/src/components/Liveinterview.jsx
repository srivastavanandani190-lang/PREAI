import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import screenLogo from './screen.png';
import {
  startInterviewSession,
  submitInterviewTurn,
  finishInterviewSession
} from '../services/api';

export const Liveinterview = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const domain = searchParams.get('domain') || 'Software Engineering';
  const difficulty = searchParams.get('difficulty') || 'Easy';
  const interviewType = searchParams.get('type') || searchParams.get('interviewType') || 'Technical';

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [turnIndex, setTurnIndex] = useState(1);
  const TOTAL_QUESTIONS = 5; // Assumed standard interview length
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [analyticsResult, setAnalyticsResult] = useState(null);
  const [timerSeconds, setTimerSeconds] = useState(0);

  // Audio Recording States & Refs
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [recordedAudioBlob, setRecordedAudioBlob] = useState(null);

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const recognitionRef = useRef(null);

  // Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimerSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Speech Recognition Status & Error State
  const [speechError, setSpeechError] = useState('');
  const isRecordingRef = useRef(false);

  // Voice Modulation States
  const [voices, setVoices] = useState([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState('');
  const [voicePitch, setVoicePitch] = useState(1.0);
  const [voiceRate, setVoiceRate] = useState(1.0);
  const [showVoiceSettings, setShowVoiceSettings] = useState(false);
  const voiceSettingsRef = useRef({ uri: '', pitch: 1.0, rate: 1.0 });

  useEffect(() => {
    voiceSettingsRef.current = { uri: selectedVoiceURI, pitch: voicePitch, rate: voiceRate };
  }, [selectedVoiceURI, voicePitch, voiceRate]);

  // Text-to-Speech (TTS) with Voice Selection & Error Handling
  const speakText = (text) => {
    if ('speechSynthesis' in window && !isMuted && text) {
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = voiceSettingsRef.current.rate;
        utterance.pitch = voiceSettingsRef.current.pitch;
        utterance.lang = 'en-US';

        const availableVoices = window.speechSynthesis.getVoices();
        if (availableVoices && availableVoices.length > 0) {
          let preferredVoice = null;
          if (voiceSettingsRef.current.uri) {
            preferredVoice = availableVoices.find(v => v.voiceURI === voiceSettingsRef.current.uri);
          }
          if (!preferredVoice) {
            preferredVoice = availableVoices.find(v => v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Samantha') || v.name.includes('David') || v.name.includes('Alex'))) || availableVoices.find(v => v.lang.startsWith('en')) || availableVoices[0];
          }
          if (preferredVoice) utterance.voice = preferredVoice;
        }

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = (e) => {
          console.warn('SpeechSynthesis utterance error:', e);
          setIsSpeaking(false);
        };

        window.speechSynthesis.speak(utterance);
      } catch (err) {
        console.warn('SpeechSynthesis error:', err);
        setIsSpeaking(false);
      }
    }
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {
        console.warn('Error cancelling speech synthesis:', e);
      }
      setIsSpeaking(false);
    }
  };

  // Load SpeechSynthesis Voices
  useEffect(() => {
    if ('speechSynthesis' in window) {
      const loadVoices = () => {
        const loadedVoices = window.speechSynthesis.getVoices();
        if (loadedVoices.length > 0) {
          setVoices(loadedVoices);
          const defaultVoice = loadedVoices.find(v => v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Samantha'))) || loadedVoices.find(v => v.lang.startsWith('en')) || loadedVoices[0];
          if (defaultVoice && !voiceSettingsRef.current.uri) {
            setSelectedVoiceURI(defaultVoice.voiceURI);
          }
        }
      };
      
      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
      return () => {
        if (window.speechSynthesis) window.speechSynthesis.onvoiceschanged = null;
      };
    }
  }, []);

  // Start Session on Mount
  useEffect(() => {
    let isMounted = true;
    async function initSession() {
      setLoading(true);
      try {
        const data = await startInterviewSession(domain, difficulty, interviewType, 'guest_user');
        if (isMounted) {
          setSessionId(data.sessionId);
          setCurrentQuestion(data.initialQuestion);
          // Small timeout to allow user interaction / voice load
          setTimeout(() => {
            if (isMounted) speakText(data.initialQuestion);
          }, 300);
        }
      } catch (err) {
        console.error('Error starting session:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    initSession();
    return () => {
      isMounted = false;
      stopSpeaking();
    };
  }, [domain, difficulty, interviewType]);

  // Web Speech STT setup with error handling & continuous restart
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        if (transcript) {
          setCurrentAnswer((prev) => (prev ? prev + ' ' + transcript : transcript));
        }
      };

      recognition.onerror = (event) => {
        console.warn('SpeechRecognition error:', event.error);
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setSpeechError('Microphone permission blocked. Please allow mic access in your browser address bar.');
        } else if (event.error === 'no-speech') {
          // Normal silence, can safely ignore
        }
      };

      recognition.onend = () => {
        if (isRecordingRef.current) {
          try {
            recognition.start();
          } catch (e) {
            // Already started or restarting
          }
        }
      };

      recognitionRef.current = recognition;
    } else {
      setSpeechError('Speech recognition is not supported in this browser. You can type your answers directly.');
    }
  }, []);

  // MediaRecorder Mic Audio Recording with safe error handling
  const startRecordingAudio = async () => {
    setSpeechError('');
    try {
      stopSpeaking();
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        setRecordedAudioBlob(audioBlob);
      };

      mediaRecorder.start();
      setIsRecording(true);
      isRecordingRef.current = true;

      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
        } catch (e) {
          console.warn('SpeechRecognition start exception:', e);
        }
      }
    } catch (err) {
      console.warn('Microphone permission denied or unsupported:', err);
      setSpeechError('Could not access microphone. Please enable mic access or type your answer below.');
      setIsRecording(false);
      isRecordingRef.current = false;
    }
  };

  const stopRecordingAudio = () => {
    isRecordingRef.current = false;
    if (mediaRecorderRef.current && isRecording) {
      try {
        mediaRecorderRef.current.stop();
        mediaRecorderRef.current.stream.getTracks().forEach((track) => track.stop());
      } catch (e) {
        console.warn('MediaRecorder stop error:', e);
      }
      setIsRecording(false);
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        console.warn('SpeechRecognition stop error:', e);
      }
    }
  };

  const toggleRecording = () => {
    if (isRecording) {
      stopRecordingAudio();
    } else {
      startRecordingAudio();
    }
  };

  // Submit Turn & Get Next Question
  const handleNextTurn = async () => {
    if (isRecording) stopRecordingAudio();
    stopSpeaking();

    setSubmitting(true);
    try {
      const data = await submitInterviewTurn(
        sessionId,
        currentQuestion,
        currentAnswer,
        recordedAudioBlob
      );

      setCurrentAnswer('');
      setRecordedAudioBlob(null);
      setTurnIndex((prev) => prev + 1);
      setCurrentQuestion(data.nextQuestion);
      speakText(data.nextQuestion);
    } catch (err) {
      console.error('Error submitting turn:', err);
      alert('Failed to submit turn. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Finish Interview Session & Compute Analytics
  const handleFinishInterview = async () => {
    if (isRecording) stopRecordingAudio();
    stopSpeaking();

    setSubmitting(true);
    try {
      // First submit current turn
      if (currentAnswer || recordedAudioBlob) {
        await submitInterviewTurn(sessionId, currentQuestion, currentAnswer, recordedAudioBlob);
      }

      // Finish session & run AI Analytics
      const data = await finishInterviewSession(sessionId);
      setAnalyticsResult(data.analytics);
      speakText(`Interview finished! Overall score is ${data.analytics.overallScore} out of 100.`);

      // Dispatch real-time notification event
      window.dispatchEvent(new CustomEvent('prepai-notification', {
        detail: {
          title: `Mock Interview Completed (${domain})`,
          message: `Overall Score: ${data.analytics.overallScore || 85}/100. ${data.analytics.summaryFeedback || 'Detailed AI evaluation ready.'}`,
          type: 'interview',
          actionUrl: '/history',
          actionText: 'View Session Breakdown'
        }
      }));
    } catch (err) {
      console.error('Error finishing interview:', err);
      alert(`Failed to compute analytics: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  const formatTimer = (totalSecs) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8f9fa] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
        <h2 className="text-xl font-bold text-gray-900">Initializing Node.js & MediaRecorder AI Session...</h2>
        <p className="text-gray-500 text-sm mt-2">Connecting to Express Backend on port 5000</p>
      </div>
    );
  }

  // Analytics View after Completion
  if (analyticsResult) {
    return (
      <div className="min-h-screen bg-[#f8f9fa] font-sans p-6 md:p-12">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-lg border border-gray-100">
          <div className="text-center mb-8">
            <span className="material-symbols-outlined text-green-600 text-6xl mb-2">analytics</span>
            <h2 className="text-3xl font-bold text-gray-900">Post-Interview AI Performance Analytics</h2>
            <p className="text-gray-500 mt-2">{domain} • {difficulty} Level • Session #{sessionId}</p>
          </div>

          {/* Granular Scores Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 text-center">
              <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">Overall Score</span>
              <div className="text-5xl font-black text-[#004F98] my-2">{analyticsResult.overallScore} <span className="text-lg text-gray-400 font-normal">/ 100</span></div>
            </div>

            <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 text-center">
              <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">Technical Accuracy</span>
              <div className="text-5xl font-black text-blue-900 my-2">{analyticsResult.technicalAccuracy} <span className="text-lg text-gray-400 font-normal">/ 100</span></div>
            </div>

            <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100 text-center">
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Communication Clarity</span>
              <div className="text-5xl font-black text-emerald-900 my-2">{analyticsResult.communicationClarity} <span className="text-lg text-gray-400 font-normal">/ 100</span></div>
            </div>
          </div>

          {/* Key Strengths & Areas to Improve */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-emerald-50/50 p-6 rounded-2xl border border-emerald-100">
              <h3 className="font-bold text-emerald-900 text-lg mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-emerald-600">thumb_up</span> Candidate Strengths
              </h3>
              <ul className="list-disc list-inside space-y-2 text-sm text-emerald-800">
                {analyticsResult.keyStrengths?.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
            </div>

            <div className="bg-amber-50/50 p-6 rounded-2xl border border-amber-100">
              <h3 className="font-bold text-amber-900 text-lg mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-amber-600">trending_up</span> Areas for Improvement
              </h3>
              <ul className="list-disc list-inside space-y-2 text-sm text-amber-800">
                {analyticsResult.areasToImprove?.map((imp, idx) => (
                  <li key={idx}>{imp}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Detailed Feedback */}
          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 mb-8">
            <h3 className="font-bold text-gray-900 mb-2">Detailed AI Evaluator Feedback</h3>
            <p className="text-sm text-gray-700 leading-relaxed">{analyticsResult.detailedFeedback}</p>
          </div>

          <div className="flex justify-center gap-4">
            <Link to="/history" className="bg-[#004F98] text-white px-8 py-3.5 rounded-2xl font-bold hover:bg-[#2d1255] transition-all">
              View History & Audio Logs
            </Link>
            <Link to="/mockinterview" className="border-2 border-gray-200 text-gray-700 px-8 py-3.5 rounded-2xl font-bold hover:bg-gray-50 transition-all">
              Start Another Interview
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f8f9fa] text-gray-900 font-sans antialiased overflow-hidden h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 flex justify-between items-center px-6 h-16 shrink-0">
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-3">
            <img src={screenLogo} alt="PrepAI Logo" className="h-9 w-9 object-cover rounded-lg shadow-sm" />
            <span className="text-xl font-bold text-[#004F98]">Voice AI Mock Interviewer</span>
          </Link>
          <div className="text-sm font-semibold text-gray-500 border-l border-gray-200 pl-4 hidden md:block">
            {domain} • {difficulty} Level
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => {
              stopSpeaking();
              setIsMuted(!isMuted);
            }}
            className={`p-2 rounded-full border ${isMuted ? 'bg-red-50 border-red-300 text-red-600' : 'bg-gray-100 border-gray-200 text-gray-700'} hover:opacity-80 transition-all`}
          >
            <span className="material-symbols-outlined text-[20px]">{isMuted ? 'volume_off' : 'volume_up'}</span>
          </button>

          <button 
            onClick={() => {
              stopSpeaking();
              navigate('/mockinterview');
            }} 
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-red-200 text-red-600 hover:bg-red-50 transition-colors text-sm font-bold"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
            Exit Session
          </button>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col h-full bg-white border-r border-gray-200 p-6 md:p-8 overflow-y-auto">
          
          {/* Progress Bar */}
          <div className="mb-6 px-1">
            <div className="flex justify-between items-center mb-2 text-sm font-bold text-gray-600">
              <span>Interview Progress</span>
              <span>Question {turnIndex} of {TOTAL_QUESTIONS}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden shadow-inner">
              <div 
                className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2.5 rounded-full transition-all duration-700 ease-out" 
                style={{ width: `${Math.min((turnIndex / TOTAL_QUESTIONS) * 100, 100)}%` }}
              ></div>
            </div>
          </div>

          {/* AI Question Banner */}
          <div className="bg-gradient-to-r from-[#004F98] to-[#3b176f] text-white rounded-3xl p-6 mb-6 shadow-md">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border border-white/20 ${isSpeaking ? 'bg-blue-500 animate-pulse' : 'bg-blue-900/60'}`}>
                  <span className="material-symbols-outlined text-white">record_voice_over</span>
                </div>
                <div>
                  <h3 className="text-base font-bold">Interviewer Question (Turn {turnIndex})</h3>
                  <p className="text-xs text-blue-200 font-medium">Session ID: {sessionId}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowVoiceSettings(!showVoiceSettings)}
                  className={`flex items-center gap-1 ${showVoiceSettings ? 'bg-white/30' : 'bg-white/10 hover:bg-white/20'} text-white text-xs px-3 py-1.5 rounded-full backdrop-blur-sm transition-all`}
                >
                  <span className="material-symbols-outlined text-[16px]">tune</span> Modulation
                </button>
                <button
                  onClick={() => speakText(currentQuestion)}
                  className="flex items-center gap-1 bg-white/10 hover:bg-white/20 text-white text-xs px-3 py-1.5 rounded-full backdrop-blur-sm transition-all"
                >
                  <span className="material-symbols-outlined text-[16px]">replay</span> Replay AI Voice
                </button>
              </div>
            </div>

            {showVoiceSettings && (
              <div className="bg-white/5 border border-white/20 rounded-xl p-4 mb-4 backdrop-blur-sm">
                <h4 className="text-sm font-bold mb-3 text-blue-100 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px]">settings_voice</span>
                  Voice Modulation Settings
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-blue-200">AI Voice</label>
                    <select
                      value={selectedVoiceURI}
                      onChange={(e) => {
                        setSelectedVoiceURI(e.target.value);
                        setTimeout(() => speakText(currentQuestion), 100);
                      }}
                      className="bg-[#004F98] text-white text-xs border border-white/20 rounded p-1.5 outline-none cursor-pointer"
                    >
                      {voices.length === 0 && <option>Loading voices...</option>}
                      {voices.filter(v => v.lang.startsWith('en')).map(v => (
                        <option key={v.voiceURI} value={v.voiceURI}>{v.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-blue-200 flex justify-between">Pitch: {voicePitch.toFixed(1)}</label>
                    <input 
                      type="range" min="0.5" max="2.0" step="0.1" 
                      value={voicePitch} 
                      onChange={(e) => setVoicePitch(parseFloat(e.target.value))} 
                      onMouseUp={() => setTimeout(() => speakText(currentQuestion), 100)}
                      className="w-full cursor-pointer"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs text-blue-200 flex justify-between">Speed: {voiceRate.toFixed(1)}</label>
                    <input 
                      type="range" min="0.5" max="2.0" step="0.1" 
                      value={voiceRate} 
                      onChange={(e) => setVoiceRate(parseFloat(e.target.value))} 
                      onMouseUp={() => setTimeout(() => speakText(currentQuestion), 100)}
                      className="w-full cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/15">
              <p className="text-lg font-bold leading-relaxed">{currentQuestion}</p>
            </div>
          </div>

          {/* Candidate Voice & Text Input */}
          <div className="flex-1 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                <span className="material-symbols-outlined text-blue-600">mic</span> Record Candidate Audio & Text:
              </label>

              {/* MediaRecorder Recording Button */}
              <button
                onClick={toggleRecording}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold transition-all shadow-md cursor-pointer ${
                  isRecording ? 'bg-red-600 text-white animate-pulse' : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">{isRecording ? 'stop_circle' : 'fiber_manual_record'}</span>
                {isRecording ? 'Stop Audio Recording' : 'Record Audio Response'}
              </button>
            </div>

            {/* Audio Recording Status Indicator */}
            {isRecording && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 flex items-center justify-between text-xs text-red-700 font-bold">
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-600 animate-ping"></span>
                  Recording candidate audio with MediaRecorder API & Live Dictation...
                </span>
                <span>Live Audio Stream Active</span>
              </div>
            )}

            {speechError && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-center justify-between text-xs text-amber-800 font-medium">
                <span className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-amber-600 text-sm">warning</span>
                  {speechError}
                </span>
                <button type="button" onClick={() => setSpeechError('')} className="text-amber-800 underline font-bold cursor-pointer">
                  Dismiss
                </button>
              </div>
            )}

            {recordedAudioBlob && !isRecording && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-center justify-between text-xs text-emerald-800 font-bold">
                <span className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  Audio blob ready for upload ({Math.round(recordedAudioBlob.size / 1024)} KB)
                </span>
                <audio controls src={URL.createObjectURL(recordedAudioBlob)} className="h-8" />
              </div>
            )}

            <textarea
              value={currentAnswer}
              onChange={(e) => setCurrentAnswer(e.target.value)}
              placeholder="Click 'Record Audio Response' to record candidate speech or type your response here..."
              className="flex-1 w-full bg-gray-50 border border-gray-200 rounded-2xl p-4 text-base text-gray-900 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none resize-none min-h-[140px]"
            />

            {/* Action Bar */}
            <div className="flex justify-between items-center mt-2">
              <button
                disabled={submitting}
                onClick={handleFinishInterview}
                className="px-6 py-3 rounded-xl border border-red-300 text-red-600 font-bold hover:bg-red-50 transition-all cursor-pointer disabled:opacity-50"
              >
                Finish & Get AI Analytics
              </button>

              <button
                disabled={submitting}
                onClick={turnIndex >= TOTAL_QUESTIONS ? handleFinishInterview : handleNextTurn}
                className={`px-8 py-3.5 rounded-2xl text-white font-bold transition-all flex items-center gap-2 shadow-md cursor-pointer disabled:opacity-50 ${turnIndex >= TOTAL_QUESTIONS ? 'bg-green-600 hover:bg-green-700' : 'bg-[#004F98] hover:bg-[#2d1255]'}`}
              >
                {submitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    {turnIndex >= TOTAL_QUESTIONS ? 'Finishing Interview...' : 'Uploading Audio & Generating Turn...'}
                  </>
                ) : (
                  <>
                    {turnIndex >= TOTAL_QUESTIONS ? 'Complete Interview' : 'Next Turn'} <span className="material-symbols-outlined">{turnIndex >= TOTAL_QUESTIONS ? 'check_circle' : 'arrow_forward'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <aside className="w-[320px] bg-gray-50 shrink-0 flex flex-col p-6 gap-6 overflow-y-auto hidden lg:flex border-l border-gray-200">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 text-center">
            <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Session Duration</div>
            <div className="text-4xl font-extrabold text-[#004F98] tracking-tight">{formatTimer(timerSeconds)}</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2 text-sm">
              <span className="material-symbols-outlined text-blue-600">settings_voice</span> MediaRecorder API
            </h4>
            <ul className="text-xs text-gray-600 space-y-2 leading-relaxed">
              <li>• Records WebM audio chunks in browser memory.</li>
              <li>• Sends audio blob to Express `/turn` endpoint.</li>
              <li>• Multer saves audio in server `uploads/` folder.</li>
              <li>• Triggers post-interview AI Analytics pass.</li>
            </ul>
          </div>
        </aside>
      </main>
    
      
    </div>
  );
};