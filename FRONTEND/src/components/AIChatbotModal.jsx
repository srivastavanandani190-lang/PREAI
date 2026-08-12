import React, { useState, useEffect, useRef } from 'react';
import { sendChatMessage } from '../services/api.js';
import ReactMarkdown from 'react-markdown';
import screenLogo from './screen.png';
import assistantLogo from './assistant_logo.png';

export function AIChatbotModal({ isOpen, onClose }) {
  const [isMicActive, setIsMicActive] = useState(false);
  const toggleMicInput = () => setIsMicActive(!isMicActive);
  const speakAssistantText = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(utterance);
    }
  };

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'assistant',
      text: "Hello! I am your **PrepAI AI Assistant** powered by Google Gemini. How can I help you master your mock interviews or navigate platform features today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom of message list
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  if (!isOpen) return null;

  const handleSend = async (textToSend) => {
    const query = textToSend || inputText;
    if (!query.trim() || isTyping) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: query.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsTyping(true);

    try {
      // Build brief chat history
      const history = messages.slice(-6).map(m => ({ sender: m.sender, text: m.text }));
      const response = await sendChatMessage(query.trim(), history);

      if (response && response.success && response.reply) {
        const aiMsg = {
          id: Date.now() + 1,
          sender: 'assistant',
          text: response.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, aiMsg]);
      } else {
        setMessages(prev => [
          ...prev,
          {
            id: Date.now() + 1,
            sender: 'assistant',
            text: "I am ready to help! You can ask me about mock interview setups, score metrics, or domain preparation tips.",
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      }
    } catch (err) {
      console.error('[AIChatbotModal] Error sending message:', err);
    } finally {
      setIsTyping(false);
    }
  };

    const quickPrompts = [
    { text: "How do I start a mock interview?", icon: "lightbulb", iconClass: "text-yellow-400" },
    { text: "What domains are supported?", icon: "view_in_ar", iconClass: "text-white" },
    { text: "How is my average score calculated?", icon: "show_chart", iconClass: "text-white" },
    { text: "Give me tips for technical interviews", icon: "settings", iconClass: "text-white" }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end animate-in fade-in slide-in-from-bottom-10 duration-200">
      <div className="w-[350px] sm:w-[400px] max-h-[80vh] sm:max-h-[600px] bg-[#0e0724] border border-blue-500/30 rounded-2xl shadow-2xl shadow-blue-900/50 overflow-hidden flex flex-col relative">
        
        {/* Top Header Bar */}
        <div className="bg-gradient-to-r from-[#1E3A5F] to-[#1565C0] border-b border-blue-500/20 px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img 
                src={assistantLogo} 
                alt="AI Assistant Logo" 
                className="w-10 h-10 rounded-xl object-cover border border-blue-400/30 shadow-md shadow-blue-500/40" 
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#0e0724] animate-pulse"></span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-white text-base">Prep AI Assistant</h3>
                <span className="px-2 py-0.5 rounded-full bg-[#283593] text-white text-[10px] font-bold uppercase tracking-wider">
                  Gemini AI
                </span>
              </div>
              <p className="text-xs text-gray-400">Online · Powered by Google Gemini API</p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setMessages([{
                id: Date.now(),
                sender: 'assistant',
                text: "Chat history cleared! How can I assist your interview prep?",
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
              }])}
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-blue-900/30 transition-colors"
              title="Clear Chat"
            >
              <span className="material-symbols-outlined text-xl">delete_sweep</span>
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-blue-900/40 hover:bg-blue-800/60 border border-blue-500/30 text-gray-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              title="Close AI Assistant"
            >
              <span className="material-symbols-outlined text-lg">close</span>
            </button>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="shrink overflow-y-auto p-4 space-y-4 bg-radial from-[#150a36] to-[#0a041a] custom-scrollbar">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {m.sender === 'assistant' && (
              <img 
                src={assistantLogo} 
                alt="AI Bot" 
                className="w-8 h-8 rounded-lg object-cover border border-blue-500/40 flex-shrink-0 mt-0.5 shadow-sm" 
              />
            )}

            <div className={`max-w-[82%] space-y-1 ${m.sender === 'user' ? 'items-end' : 'items-start'}`}>
              <div
                className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed relative group ${
                  m.sender === 'user'
                    ? 'bg-[#1E88E5] text-white rounded-tr-xs shadow-md shadow-blue-900/30 font-medium'
                    : 'bg-[#1E88E5] text-white rounded-tl-xs backdrop-blur-md shadow-sm'
                }`}
              >
                <div className="whitespace-pre-wrap break-words">
                  {m.sender === 'assistant' ? (
                    <ReactMarkdown
                      components={{
                        p: ({node, ...props}) => <p className="mb-2 last:mb-0" {...props} />,
                        strong: ({node, ...props}) => <strong className="font-extrabold" {...props} />,
                        em: ({node, ...props}) => <em className="italic" {...props} />,
                        ul: ({node, ...props}) => <ul className="list-disc pl-4 mb-2" {...props} />,
                        ol: ({node, ...props}) => <ol className="list-decimal pl-4 mb-2" {...props} />,
                        li: ({node, ...props}) => <li className="mb-1" {...props} />,
                        a: ({node, ...props}) => <a className="underline text-blue-200 hover:text-white" target="_blank" rel="noopener noreferrer" {...props} />
                      }}
                    >
                      {m.text}
                    </ReactMarkdown>
                  ) : (
                    <p>{m.text}</p>
                  )}
                </div>
                {m.sender === 'assistant' && (
                  <button
                    type="button"
                    onClick={() => speakAssistantText(m.text)}
                    className="mt-2 text-[11px] font-bold text-blue-300 hover:text-white flex items-center gap-1 opacity-80 hover:opacity-100 transition-all cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm">volume_up</span>
                    <span>Listen AI Voice</span>
                  </button>
                )}
              </div>
              <span className={`block text-[10px] text-gray-500 px-1 ${m.sender === 'user' ? 'text-right' : 'text-left'}`}>
                {m.timestamp}
              </span>
            </div>

            {m.sender === 'user' && (
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white flex-shrink-0 mt-0.5 text-xs font-bold shadow-md">
                YOU
              </div>
            )}
          </div>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex gap-3 justify-start items-center">
            <div className="w-8 h-8 rounded-lg bg-blue-600/30 border border-blue-500/40 flex items-center justify-center text-blue-300 flex-shrink-0">
              <span className="material-symbols-outlined text-lg animate-spin">sync</span>
            </div>
            <div className="p-3 rounded-2xl bg-blue-950/40 border border-blue-500/25 text-gray-400 text-xs flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-bounce"></span>
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-bounce [animation-delay:0.4s]"></span>
              <span className="ml-1 font-medium">PrepAI Gemini Assistant is thinking...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Suggestion Chips */}
      <div className="px-4 py-2.5 bg-[#12082f]/90 border-t border-blue-500/15 flex flex-col gap-1.5">
        <p className="text-[10px] uppercase font-bold tracking-wider text-blue-400/80">Suggested Questions:</p>
        {quickPrompts.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(prompt.text)}
            className="w-full text-left px-3 py-2 rounded-xl bg-[#3F51B5] border border-blue-500/25 text-white hover:bg-blue-600/80 hover:border-blue-400 text-xs font-medium transition-all duration-200 cursor-pointer flex items-center justify-between group active:scale-[0.99]"
          >
            <span className="flex items-center gap-2">
              <span className={`material-symbols-outlined text-[16px] ${prompt.iconClass}`}>{prompt.icon}</span>
              <span className="truncate text-white">{prompt.text}</span>
            </span>
            <span className="material-symbols-outlined text-[14px] text-white group-hover:translate-x-1 transition-all flex-shrink-0">arrow_forward</span>
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="p-3 bg-[#0a041a] border-t border-blue-500/20 flex items-center gap-2"
      >
        <button
          type="button"
          onClick={toggleMicInput}
          className={`p-2.5 rounded-xl border flex items-center justify-center transition-all cursor-pointer ${
            isMicActive
              ? 'bg-red-600 border-red-500 text-white animate-pulse'
              : 'bg-blue-900/40 border-blue-500/30 text-blue-300 hover:bg-blue-800/50 hover:text-white'
          }`}
          title={isMicActive ? 'Listening... Click to stop mic' : 'Speak to input text'}
        >
          <span className="material-symbols-outlined text-lg">{isMicActive ? 'mic_off' : 'mic'}</span>
        </button>

        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={isMicActive ? "Listening... Speak your answer now..." : "Ask AI Assistant anything about interview prep..."}
          className="flex-1 bg-blue-950/40 border border-blue-500/30 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-gray-100 placeholder:text-gray-500 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400/50 transition-all"
        />
        <button
          type="submit"
          disabled={!inputText.trim() || isTyping}
          className="w-10 h-10 bg-[#00B0FF] hover:bg-blue-400 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-full flex items-center justify-center transition-all cursor-pointer active:scale-95 flex-shrink-0"
        >
          <span className="material-symbols-outlined text-lg">send</span>
        </button>
      </form>
      </div>
    </div>
  );
}
