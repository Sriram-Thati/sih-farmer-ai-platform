import React from 'react';
import { useApp } from '../context/AppContext';
import { DEMO_EXPLANATION } from '../data/demoData';
import { Sparkles, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';

interface ExplanationPageProps {
  onNavigate: (route: string) => void;
}

export const ExplanationPage: React.FC<ExplanationPageProps> = ({ onNavigate }) => {
  const { advisorData, profile, language } = useApp();
  const expl = advisorData?.explanation || DEMO_EXPLANATION;

  return (
    <div className="flex-1 flex flex-col p-4 sm:p-6 bg-[#F4F7F5] text-[#1A2E24] overflow-y-auto space-y-4">
      {/* Header */}
      <div className="bg-white p-4 rounded-xl border border-[#D8F3DC] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <span className="text-[10px] font-bold text-[#40916C] uppercase tracking-wider">Algorithmic Transparency</span>
          <h1 className="text-lg font-bold text-[#081C15]">Explainable AI: Why This Recommendation?</h1>
        </div>
        <span className="bg-[#E9F5EB] text-[#2D6A4F] text-xs font-bold px-2.5 py-1 rounded border border-[#D8F3DC]">
          Audited AI Logic
        </span>
      </div>

      {/* Vernacular / Regional Summary */}
      <div className="bg-[#1B4332] text-white p-5 rounded-xl border border-[#2D6A4F] shadow-sm space-y-2">
        <span className="text-[10px] font-bold text-[#40916C] uppercase tracking-wider">
          Local Language Summary ({language === 'te' ? 'తెలుగు' : language === 'hi' ? 'हिन्दी' : 'English'})
        </span>
        <p className="text-sm font-medium text-[#D8F3DC] leading-relaxed">
          "{expl.farmerFriendlyMessage}"
        </p>
      </div>

      {/* Factor Weight Breakdown */}
      <div className="bg-white p-5 rounded-xl border border-[#D8F3DC] shadow-xs space-y-3">
        <h3 className="text-xs font-bold text-[#1B4332] uppercase tracking-wider">
          Multi-Factor Decision Weighting Matrix
        </h3>

        <div className="space-y-3">
          {expl.factors.map((f, idx) => (
            <div key={idx} className="bg-[#F4F7F5] p-3 rounded-lg border border-[#D8F3DC]">
              <div className="flex justify-between items-center text-xs mb-1.5 font-bold">
                <span className="text-[#1B4332]">{f.name}</span>
                <span className="text-[#2D6A4F]">{f.status} ({f.score}/100)</span>
              </div>
              <div className="w-full bg-white rounded-full h-2 overflow-hidden border border-[#D8F3DC]">
                <div
                  className="bg-[#2D6A4F] h-2 rounded-full transition-all duration-500"
                  style={{ width: `${f.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Step-by-Step Action Plan */}
      <div className="bg-white p-5 rounded-xl border border-[#D8F3DC] shadow-xs space-y-3">
        <h3 className="text-xs font-bold text-[#1B4332] uppercase tracking-wider">
          Execution Checklist for Highest Profit
        </h3>

        <div className="space-y-2 text-xs">
          {expl.actionItems.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2.5 bg-[#E9F5EB] p-3 rounded-lg border border-[#D8F3DC]">
              <CheckCircle2 className="w-4 h-4 text-[#2D6A4F] shrink-0 mt-0.5" />
              <span className="text-[#1A2E24] font-semibold">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
