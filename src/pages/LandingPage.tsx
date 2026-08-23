import React from 'react';
import { useApp } from '../context/AppContext';
import { Sprout, TrendingUp, Store, Clock, DollarSign, ShieldAlert, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

interface LandingPageProps {
  onNavigate: (route: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const { t, user } = useApp();

  const coreQuestions = [
    {
      num: "01",
      q: "WHAT should I grow?",
      desc: "Precision soil, water, climate & market demand matching algorithms.",
      icon: "🌱",
      route: "/crops"
    },
    {
      num: "02",
      q: "WHERE should I sell?",
      desc: "Live mandi rates, distance calculation & net return optimization after transport.",
      icon: "🏷️",
      route: "/market"
    },
    {
      num: "03",
      q: "WHEN should I sell?",
      desc: "Price trend forecasting & actionable SELL NOW vs WAIT advisory.",
      icon: "📈",
      route: "/selling"
    },
    {
      num: "04",
      q: "HOW MUCH can I earn?",
      desc: "Transparent input cost breakdowns, margin analysis and what-if simulation.",
      icon: "💰",
      route: "/profit"
    },
    {
      num: "05",
      q: "WHAT risks should I watch?",
      desc: "Multi-dimensional risk scoring across weather, pest, and price volatility.",
      icon: "⚠️",
      route: "/risk"
    },
    {
      num: "06",
      q: "Crop waste monetization?",
      desc: "Connect to bio-pellet and composting buyer networks for extra farm income.",
      icon: "♻️",
      route: "/waste"
    }
  ];

  return (
    <div className="flex-1 flex flex-col bg-[#F4F7F5] text-[#1A2E24] overflow-y-auto">
      {/* High Density Hero Section */}
      <section className="bg-[#1B4332] text-white border-b border-[#2D6A4F] px-4 sm:px-6 py-10 sm:py-14">
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#2D6A4F] border border-[#40916C]/40 px-3 py-1 rounded-full text-xs font-bold text-[#D8F3DC]">
            <span>🌱</span>
            <span>Farming Advisor • Agricultural Decision-Support System</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white max-w-3xl">
            {t.heroHeadline}
          </h1>

          <p className="text-xs sm:text-sm text-[#D8F3DC]/80 max-w-2xl leading-relaxed">
            {t.heroSubtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              id="hero-get-started-btn"
              onClick={() => onNavigate(user ? '/dashboard' : '/register')}
              className="bg-[#40916C] hover:bg-[#2D6A4F] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-lg shadow-md shadow-black/20 flex items-center gap-2 transition-all cursor-pointer"
            >
              <span>{user ? t.dashboard : t.getStarted}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              id="hero-try-advisor-btn"
              onClick={() => onNavigate('/advisor')}
              className="bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-lg border border-white/20 flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <span>✨</span>
              <span>{t.tryAdvisor}</span>
            </button>
          </div>

          {/* Quick trust metrics */}
          <div className="grid grid-cols-3 gap-4 pt-6 max-w-lg w-full text-center border-t border-[#2D6A4F]/60">
            <div>
              <p className="text-lg sm:text-xl font-extrabold text-[#D8F3DC]">92%</p>
              <p className="text-[10px] text-[#D8F3DC]/70 uppercase tracking-wider">Crop Match Precision</p>
            </div>
            <div className="border-x border-[#2D6A4F]/60">
              <p className="text-lg sm:text-xl font-extrabold text-[#D8F3DC]">+₹18k</p>
              <p className="text-[10px] text-[#D8F3DC]/70 uppercase tracking-wider">Avg. Profit Gain/Acre</p>
            </div>
            <div>
              <p className="text-lg sm:text-xl font-extrabold text-[#D8F3DC]">3 Languages</p>
              <p className="text-[10px] text-[#D8F3DC]/70 uppercase tracking-wider">EN • TE • HI</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Core Decision Pillars Bento Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 w-full">
        <div className="text-center mb-6">
          <span className="text-[10px] font-bold text-[#40916C] uppercase tracking-wider">
            Comprehensive Decision Pillars
          </span>
          <h2 className="text-lg sm:text-xl font-bold text-[#081C15]">
            Everything a Farmer Needs to Maximize Net Margin
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {coreQuestions.map((item, idx) => (
            <div
              key={idx}
              onClick={() => onNavigate(item.route)}
              className="bg-white p-4 rounded-xl border border-[#D8F3DC] shadow-xs flex flex-col justify-between hover:border-[#2D6A4F] hover:shadow-sm transition-all cursor-pointer group"
            >
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-black text-[#40916C] uppercase bg-[#E9F5EB] px-2 py-0.5 rounded">
                    PILLAR {item.num}
                  </span>
                  <span className="text-xl">{item.icon}</span>
                </div>
                <h3 className="text-sm font-bold text-[#1B4332] group-hover:text-[#2D6A4F] transition-colors">
                  {item.q}
                </h3>
                <p className="text-xs text-[#52796F] mt-1 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-[#D8F3DC] flex items-center justify-between text-[11px] font-bold text-[#2D6A4F]">
                <span>Explore Module</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture Highlights */}
      <section className="bg-white border-y border-[#D8F3DC] py-6 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#E9F5EB] text-[#2D6A4F] flex items-center justify-center font-bold text-sm shrink-0">
              ⚡
            </div>
            <div>
              <h4 className="font-bold text-[#1B4332]">Explainable AI Engine</h4>
              <p className="text-[11px] text-[#52796F] mt-0.5">Every recommendation is backed by transparent weights: soil, weather, transport and market demand.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#E9F5EB] text-[#2D6A4F] flex items-center justify-center font-bold text-sm shrink-0">
              📊
            </div>
            <div>
              <h4 className="font-bold text-[#1B4332]">Net Return Optimization</h4>
              <p className="text-[11px] text-[#52796F] mt-0.5">Calculates true profit after diesel, freight, and loading costs rather than raw mandi prices.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#E9F5EB] text-[#2D6A4F] flex items-center justify-center font-bold text-sm shrink-0">
              🗣️
            </div>
            <div>
              <h4 className="font-bold text-[#1B4332]">Native Voice & Vernacular</h4>
              <p className="text-[11px] text-[#52796F] mt-0.5">High readability in English, Telugu (తెలుగు) & Hindi (हिन्दी) with voice microphone input.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
