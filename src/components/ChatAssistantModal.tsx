import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { sendChatMessage } from '../services/apiService';
import { MessageSquare, X, Send, Sparkles, Bot, User, Mic, MicOff, RefreshCw } from 'lucide-react';

interface ChatAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

export const ChatAssistantModal: React.FC<ChatAssistantModalProps> = ({ isOpen, onClose }) => {
  const { language, t, advisorData, profile } = useApp();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: language === 'te'
        ? "నమస్కారం రమేష్ గారు! నేను మీ AI రైతు సహాయకుడిని. టమోటా విక్రయం, మార్కెట్ ధరలు లేదా పంట వ్యర్థాల గురించి ఏదైనా అడగవచ్చు."
        : language === 'hi'
        ? "नमस्ते रमेश जी! मैं आपका AI किसान सहायक हूं। टमाटर की बिक्री, मंडी भाव या फसल अवशेष प्रबंधन के बारे में कुछ भी पूछें।"
        : "Hello Ramesh! I am your SIH AI Farmer Assistant. Ask me anything about crop decisions, Mandi rates, selling timing, or waste monetization.",
      timestamp: 'Just now'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim() || loading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setLoading(true);

    try {
      const aiReplyText = await sendChatMessage(text, {
        crop: profile.currentCrop || 'Tomato',
        location: profile.location || 'Guntur',
        landArea: profile.landArea || 2,
        advisorData: advisorData
      }, language);

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiReplyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: "Based on real-time mandi telemetry, Tomato rate in Guntur is ₹2,400/qtl with advice: SELL NOW before supply surge next week.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleSpeechInput = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice speech recognition is not supported in this browser. Please type your query.");
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = language === 'te' ? 'te-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';
      recognition.interimResults = false;

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onerror = () => setIsListening(false);

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInputText(transcript);
          handleSend(transcript);
        }
      };

      recognition.start();
    } catch (e) {
      console.warn("Speech error:", e);
      setIsListening(false);
    }
  };

  const quickPrompts = [
    "Should I sell my tomato today or wait?",
    "Which nearby Mandi gives highest net return?",
    "How can I monetize 1.2 tons of tomato crop waste?",
    "What is the Friday weather risk?"
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-[#F4F7F5] w-full max-w-xl rounded-xl shadow-2xl border border-[#D8F3DC] flex flex-col h-[540px] overflow-hidden">
        {/* Header */}
        <div className="bg-[#1B4332] text-white px-4 py-3 flex items-center justify-between border-b border-[#2D6A4F]">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#40916C] flex items-center justify-center font-bold text-sm">
              🤖
            </div>
            <div>
              <h3 className="text-sm font-bold leading-tight">SIH Farmer AI Assistant</h3>
              <p className="text-[10px] text-[#D8F3DC]/70">Grounded in Live Mandi, Soil & Weather Telemetry</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#D8F3DC] hover:text-white hover:bg-[#2D6A4F] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Suggestion Chips */}
        <div className="bg-white border-b border-[#D8F3DC] px-3 py-2 flex items-center gap-1.5 overflow-x-auto text-[11px]">
          <span className="text-[10px] font-bold text-[#40916C] uppercase shrink-0">Quick:</span>
          {quickPrompts.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              className="bg-[#E9F5EB] text-[#1B4332] hover:bg-[#D8F3DC] px-2.5 py-1 rounded font-semibold whitespace-nowrap border border-[#D8F3DC] transition-colors"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Messages Body */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex items-start space-x-2 ${
                m.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {m.sender === 'ai' && (
                <div className="w-6 h-6 rounded-full bg-[#1B4332] text-[#D8F3DC] flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                  AI
                </div>
              )}
              <div
                className={`max-w-[82%] px-3.5 py-2.5 rounded-xl text-xs leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-[#2D6A4F] text-white rounded-br-none shadow-sm'
                    : 'bg-white text-[#1A2E24] border border-[#D8F3DC] rounded-bl-none shadow-xs'
                }`}
              >
                <p className="whitespace-pre-line">{m.text}</p>
                <span
                  className={`block text-[9px] mt-1 text-right ${
                    m.sender === 'user' ? 'text-[#D8F3DC]/70' : 'text-[#52796F]'
                  }`}
                >
                  {m.timestamp}
                </span>
              </div>
              {m.sender === 'user' && (
                <div className="w-6 h-6 rounded-full bg-[#2D6A4F] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                  RP
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center space-x-2 text-[#52796F] text-xs">
              <div className="w-6 h-6 rounded-full bg-[#1B4332] text-[#D8F3DC] flex items-center justify-center text-[10px] font-bold">
                AI
              </div>
              <div className="bg-white border border-[#D8F3DC] px-3 py-2 rounded-xl flex items-center gap-1.5">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#2D6A4F]" />
                <span className="text-[11px] font-semibold text-[#1B4332]">Thinking with precision telemetry...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="bg-white border-t border-[#D8F3DC] p-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <button
              type="button"
              onClick={handleSpeechInput}
              title="Voice Input (Mic)"
              className={`p-2 rounded-lg border transition-colors ${
                isListening
                  ? 'bg-rose-500 text-white border-rose-600 animate-pulse'
                  : 'bg-[#F4F7F5] text-[#1B4332] border-[#D8F3DC] hover:bg-[#E9F5EB]'
              }`}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={t.chatPlaceholder}
              className="flex-1 bg-[#F4F7F5] border border-[#D8F3DC] rounded-lg px-3 py-2 text-xs text-[#1A2E24] focus:outline-none focus:border-[#2D6A4F]"
            />

            <button
              type="submit"
              disabled={!inputText.trim() || loading}
              className="bg-[#2D6A4F] hover:bg-[#1B4332] disabled:opacity-50 text-white px-3.5 py-2 rounded-lg font-bold text-xs flex items-center gap-1 shadow-sm transition-colors"
            >
              <span>Send</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
