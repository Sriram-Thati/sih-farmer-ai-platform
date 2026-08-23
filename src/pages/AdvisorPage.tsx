import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, RefreshCw, CheckCircle2, ArrowRight } from 'lucide-react';
import { Language } from '../types';

interface AdvisorPageProps {
  onNavigate: (route: string) => void;
}

export const AdvisorPage: React.FC<AdvisorPageProps> = ({ onNavigate }) => {
  const { profile, runAdvisor, loadingAdvisor, t, language } = useApp();

  const [form, setForm] = useState({
    location: profile.location || 'Guntur',
    district: profile.district || 'Guntur',
    state: profile.state || 'Andhra Pradesh',
    landArea: profile.landArea || 2,
    soilType: profile.soilType || 'loamy',
    waterAvailability: profile.waterAvailability || 'medium',
    crop: profile.currentCrop || 'Tomato',
    expectedQuantity: Math.round((profile.landArea || 2) * 4000),
    season: 'Kharif' as const
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await runAdvisor({
      location: form.location,
      district: form.district,
      state: form.state,
      landArea: Number(form.landArea),
      soilType: form.soilType as any,
      waterAvailability: form.waterAvailability as any,
      currentCrop: form.crop,
      expected_quantity: Number(form.expectedQuantity)
    });
    onNavigate('/dashboard');
  };

  return (
    <div className="flex-1 flex flex-col p-4 sm:p-6 bg-[#F4F7F5] text-[#1A2E24] overflow-y-auto space-y-4">
      <div className="max-w-4xl mx-auto w-full space-y-4">
        {/* Page Header */}
        <div className="bg-white p-4 rounded-xl border border-[#D8F3DC] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl">🤖</span>
              <h1 className="text-lg font-bold text-[#081C15]">Unified AI Agricultural Decision Engine</h1>
            </div>
            <p className="text-xs text-[#52796F] mt-0.5">
              Enter your farm parameters to simulate crop suitability, market arbitrage, selling timing, and waste monetization.
            </p>
          </div>
          <span className="text-[10px] uppercase font-bold bg-[#E9F5EB] text-[#2D6A4F] px-2.5 py-1 rounded border border-[#D8F3DC]">
            Precision v1.0
          </span>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="bg-white p-5 rounded-xl border border-[#D8F3DC] shadow-xs space-y-5">
          <div className="border-b border-[#D8F3DC] pb-3">
            <span className="text-[10px] font-bold text-[#40916C] uppercase tracking-wider">
              Step 1: Farm Geography & Land Parameters
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block font-bold text-[#1A2E24] mb-1">Mandi Hub / Village Location</label>
              <input
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                required
                className="w-full bg-[#F4F7F5] border border-[#D8F3DC] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#2D6A4F]"
                placeholder="e.g. Guntur"
              />
            </div>

            <div>
              <label className="block font-bold text-[#1A2E24] mb-1">{t.landArea} ({t.acres})</label>
              <input
                type="number"
                step="0.1"
                min="0.1"
                max="100"
                value={form.landArea}
                onChange={(e) => {
                  const area = parseFloat(e.target.value) || 1;
                  setForm({
                    ...form,
                    landArea: area,
                    expectedQuantity: Math.round(area * 4000)
                  });
                }}
                required
                className="w-full bg-[#F4F7F5] border border-[#D8F3DC] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#2D6A4F]"
              />
            </div>

            <div>
              <label className="block font-bold text-[#1A2E24] mb-1">{t.soilType}</label>
              <select
                value={form.soilType}
                onChange={(e) => setForm({ ...form, soilType: e.target.value as any })}
                className="w-full bg-[#F4F7F5] border border-[#D8F3DC] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#2D6A4F]"
              >
                <option value="loamy">Loamy Soil (Fertile & balanced)</option>
                <option value="black">Black Cotton Soil (Moisture retentive)</option>
                <option value="red">Red Soil (Well-draining)</option>
                <option value="alluvial">Alluvial River Basin Soil</option>
                <option value="sandy">Sandy Loam</option>
                <option value="clay">Clay Soil</option>
              </select>
            </div>
          </div>

          <div className="border-b border-[#D8F3DC] pb-3 pt-2">
            <span className="text-[10px] font-bold text-[#40916C] uppercase tracking-wider">
              Step 2: Water, Crop Focus & Yield Estimation
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block font-bold text-[#1A2E24] mb-1">{t.waterAvailability}</label>
              <select
                value={form.waterAvailability}
                onChange={(e) => setForm({ ...form, waterAvailability: e.target.value as any })}
                className="w-full bg-[#F4F7F5] border border-[#D8F3DC] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#2D6A4F]"
              >
                <option value="high">High (Borewell / Canal assured)</option>
                <option value="medium">Medium (Drip / Seasonal borewell)</option>
                <option value="low">Low (Rainfed / Limited)</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-[#1A2E24] mb-1">{t.currentCrop}</label>
              <select
                value={form.crop}
                onChange={(e) => setForm({ ...form, crop: e.target.value })}
                className="w-full bg-[#F4F7F5] border border-[#D8F3DC] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#2D6A4F]"
              >
                <option value="Tomato">Tomato (టమోటా / टमाटर)</option>
                <option value="Chilli">Chilli (మిర్చి / मिर्च)</option>
                <option value="Cotton">Cotton (పత్తి / कपास)</option>
                <option value="Paddy / Rice">Paddy / Rice (వరి / धान)</option>
                <option value="Maize / Corn">Maize / Corn (మొక్కజొన్న / मक्का)</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-[#1A2E24] mb-1">{t.expectedQuantity}</label>
              <input
                type="number"
                step="100"
                value={form.expectedQuantity}
                onChange={(e) => setForm({ ...form, expectedQuantity: parseInt(e.target.value) || 0 })}
                className="w-full bg-[#F4F7F5] border border-[#D8F3DC] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#2D6A4F]"
              />
            </div>
          </div>

          <div className="pt-3 flex justify-end">
            <button
              id="advisor-submit-btn"
              type="submit"
              disabled={loadingAdvisor}
              className="bg-[#2D6A4F] hover:bg-[#1B4332] disabled:opacity-50 text-white px-6 py-2.5 rounded-lg font-bold text-xs shadow-md flex items-center gap-2 transition-all cursor-pointer"
            >
              {loadingAdvisor ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>{t.generatingAnalysis}</span>
                </>
              ) : (
                <>
                  <span>✨</span>
                  <span>{t.submitAdvisor}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
