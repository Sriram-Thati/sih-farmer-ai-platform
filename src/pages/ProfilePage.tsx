import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { User, Save, CheckCircle2, RefreshCw } from 'lucide-react';
import { Language } from '../types';

interface ProfilePageProps {
  onNavigate: (route: string) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ onNavigate }) => {
  const { profile, saveProfile, runAdvisor, loadingAdvisor, t } = useApp();
  const [savedSuccess, setSavedSuccess] = useState(false);

  const [form, setForm] = useState({
    name: profile.name || 'Ramesh Prasad',
    phone: profile.phone || '+91 98765 43210',
    location: profile.location || 'Guntur',
    district: profile.district || 'Guntur',
    state: profile.state || 'Andhra Pradesh',
    landArea: profile.landArea || 2,
    soilType: profile.soilType || 'loamy',
    waterAvailability: profile.waterAvailability || 'medium',
    currentCrop: profile.currentCrop || 'Tomato',
    preferredLanguage: profile.preferredLanguage || 'en'
  });

  // Keep form in sync when profile loads
  useEffect(() => {
    setForm({
      name: profile.name || 'Ramesh Prasad',
      phone: profile.phone || '+91 98765 43210',
      location: profile.location || 'Guntur',
      district: profile.district || 'Guntur',
      state: profile.state || 'Andhra Pradesh',
      landArea: profile.landArea || 2,
      soilType: profile.soilType || 'loamy',
      waterAvailability: profile.waterAvailability || 'medium',
      currentCrop: profile.currentCrop || 'Tomato',
      preferredLanguage: profile.preferredLanguage || 'en'
    });
  }, [profile]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const updatedProfile = {
      ...profile,
      name: form.name,
      phone: form.phone,
      location: form.location,
      district: form.district,
      state: form.state,
      landArea: Number(form.landArea) || 2,
      soilType: form.soilType as any,
      waterAvailability: form.waterAvailability as any,
      currentCrop: form.currentCrop,
      preferredLanguage: form.preferredLanguage as Language
    };

    await saveProfile(updatedProfile);
    await runAdvisor(updatedProfile);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const getInitials = (nameStr?: string) => {
    if (!nameStr) return 'FA';
    const parts = nameStr.trim().split(' ');
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  return (
    <div className="flex-1 flex flex-col p-4 sm:p-6 bg-[#F4F7F5] text-[#1A2E24] overflow-y-auto space-y-4">
      <div className="max-w-2xl mx-auto w-full space-y-4">
        {/* Header */}
        <div className="bg-white p-4 rounded-xl border border-[#D8F3DC] shadow-xs flex justify-between items-center">
          <div>
            <span className="text-[10px] font-bold text-[#40916C] uppercase tracking-wider">Farmer Account</span>
            <h1 className="text-lg font-bold text-[#081C15]">Profile & Farm Configuration</h1>
          </div>
          <div className="w-8 h-8 rounded-full bg-[#D8F3DC] text-[#1B4332] flex items-center justify-center font-bold text-xs">
            {getInitials(profile.name || form.name)}
          </div>
        </div>

        {savedSuccess && (
          <div className="bg-[#E9F5EB] border border-[#2D6A4F] text-[#1B4332] p-3 rounded-lg flex items-center justify-between text-xs font-semibold">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#2D6A4F]" />
              <span>Profile and farm configuration saved! Dashboard data refreshed.</span>
            </div>
            <button
              onClick={() => onNavigate('/dashboard')}
              className="underline text-[#2D6A4F] font-bold hover:text-[#1B4332]"
            >
              View Dashboard →
            </button>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSave} className="bg-white p-5 rounded-xl border border-[#D8F3DC] shadow-xs space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-[#1A2E24] mb-1">Farmer Full Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                className="w-full bg-[#F4F7F5] border border-[#D8F3DC] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#2D6A4F]"
              />
            </div>

            <div>
              <label className="block font-bold text-[#1A2E24] mb-1">Mobile Contact Phone</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                required
                className="w-full bg-[#F4F7F5] border border-[#D8F3DC] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#2D6A4F]"
              />
            </div>

            <div>
              <label className="block font-bold text-[#1A2E24] mb-1">Village / Mandal / Town</label>
              <input
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                required
                className="w-full bg-[#F4F7F5] border border-[#D8F3DC] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#2D6A4F]"
              />
            </div>

            <div>
              <label className="block font-bold text-[#1A2E24] mb-1">State</label>
              <input
                type="text"
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
                required
                className="w-full bg-[#F4F7F5] border border-[#D8F3DC] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#2D6A4F]"
              />
            </div>

            <div>
              <label className="block font-bold text-[#1A2E24] mb-1">Land Area ({t.acres})</label>
              <input
                type="number"
                step="0.5"
                min="0.1"
                max="100"
                value={form.landArea}
                onChange={(e) => setForm({ ...form, landArea: parseFloat(e.target.value) || 1 })}
                required
                className="w-full bg-[#F4F7F5] border border-[#D8F3DC] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#2D6A4F]"
              />
            </div>

            <div>
              <label className="block font-bold text-[#1A2E24] mb-1">Primary Crop Focus</label>
              <select
                value={form.currentCrop}
                onChange={(e) => setForm({ ...form, currentCrop: e.target.value })}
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
              <label className="block font-bold text-[#1A2E24] mb-1">Primary Soil Classification</label>
              <select
                value={form.soilType}
                onChange={(e) => setForm({ ...form, soilType: e.target.value as any })}
                className="w-full bg-[#F4F7F5] border border-[#D8F3DC] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#2D6A4F]"
              >
                <option value="loamy">Loamy Soil</option>
                <option value="black">Black Soil</option>
                <option value="red">Red Soil</option>
                <option value="alluvial">Alluvial Soil</option>
                <option value="sandy">Sandy Soil</option>
                <option value="clay">Clay Soil</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-[#1A2E24] mb-1">Water Availability</label>
              <select
                value={form.waterAvailability}
                onChange={(e) => setForm({ ...form, waterAvailability: e.target.value as any })}
                className="w-full bg-[#F4F7F5] border border-[#D8F3DC] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#2D6A4F]"
              >
                <option value="high">High (Borewell / Canal assured)</option>
                <option value="medium">Medium (Drip / Seasonal)</option>
                <option value="low">Low (Rainfed / Limited)</option>
              </select>
            </div>
          </div>

          <div className="pt-3 border-t border-[#D8F3DC] flex justify-end">
            <button
              type="submit"
              disabled={loadingAdvisor}
              className="bg-[#2D6A4F] hover:bg-[#1B4332] disabled:opacity-50 text-white px-5 py-2 rounded-lg font-bold text-xs shadow-sm flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {loadingAdvisor ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Saving & Recalculating...</span>
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Farm Profile & Recalculate</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
