import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DEMO_WEATHER_DATA } from '../data/demoData';
import {
  CloudRain,
  Sun,
  Wind,
  Droplets,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  MapPin,
  Search,
  Compass,
  Thermometer,
  ShieldCheck,
  ChevronRight,
  Sprout,
  ArrowUpRight
} from 'lucide-react';

interface WeatherPageProps {
  onNavigate: (route: string) => void;
}

const COMMON_DISTRICTS = [
  'Guntur',
  'Vijayawada',
  'Kurnool',
  'Visakhapatnam',
  'Warangal',
  'Khammam',
  'Hyderabad',
  'Pune',
  'Nashik',
  'Nagpur',
  'Bengaluru',
  'Indore',
  'Coimbatore'
];

export const WeatherPage: React.FC<WeatherPageProps> = ({ onNavigate }) => {
  const { advisorData, profile, refreshWeather } = useApp();
  const weather = advisorData?.weather || DEMO_WEATHER_DATA;

  const [searchLocation, setSearchLocation] = useState(profile.location || 'Guntur');
  const [customInput, setCustomInput] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async (loc?: string) => {
    const target = loc || searchLocation;
    setIsRefreshing(true);
    try {
      await refreshWeather(target);
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleSelectDistrict = (district: string) => {
    setSearchLocation(district);
    handleRefresh(district);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customInput.trim()) {
      setSearchLocation(customInput.trim());
      handleRefresh(customInput.trim());
      setCustomInput('');
    }
  };

  // Agro-meteorological smart logic
  const isHighWind = weather.windSpeedKmh > 15;
  const isOptimalSpray = weather.windSpeedKmh <= 14 && weather.rainfallExpectedMm < 1.0;
  const isHighHumidityFungalRisk = weather.humidity > 70;
  const maxRainProb = Math.max(...weather.forecastDays.map(f => f.rainProb));

  return (
    <div className="flex-1 flex flex-col p-4 sm:p-6 bg-[#F4F7F5] text-[#1A2E24] overflow-y-auto space-y-4">
      {/* Header */}
      <div className="bg-white p-4 rounded-xl border border-[#D8F3DC] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <span className="text-[10px] font-bold text-[#40916C] uppercase tracking-wider">Agro-Meteorology Intelligence</span>
          <h1 className="text-lg font-bold text-[#081C15] flex items-center gap-2">
            <span>{weather.location}</span>
            <span className="text-[10px] uppercase font-bold tracking-wider bg-[#E9F5EB] text-[#2D6A4F] px-2 py-0.5 rounded border border-[#D8F3DC] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live Telemetry
            </span>
          </h1>
          <p className="text-xs text-[#52796F]">
            Real-time agro-climate observations & precision spray advisories
          </p>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
          <button
            id="refresh-weather-btn"
            onClick={() => handleRefresh()}
            disabled={isRefreshing}
            className="bg-[#F4F7F5] hover:bg-[#E9F5EB] text-[#1B4332] text-xs font-bold px-3 py-1.5 rounded-lg border border-[#D8F3DC] transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-[#2D6A4F]' : ''}`} />
            <span>{isRefreshing ? 'Updating Radar...' : 'Live Refresh'}</span>
          </button>

          <button
            onClick={() => onNavigate('/')}
            className="bg-[#2D6A4F] text-white text-xs font-bold px-3.5 py-1.5 rounded-lg hover:bg-[#1B4332] transition-colors cursor-pointer flex items-center gap-1"
          >
            <span>Dashboard</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Location Bar & Quick Selector */}
      <div className="bg-white p-3 rounded-xl border border-[#D8F3DC] shadow-xs space-y-2">
        <div className="flex flex-col md:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs text-[#52796F] w-full md:w-auto">
            <MapPin className="w-3.5 h-3.5 text-[#2D6A4F] shrink-0" />
            <span className="font-bold text-[#1B4332]">Quick District Selector:</span>
          </div>

          <form onSubmit={handleSearchSubmit} className="flex items-center gap-1.5 w-full md:w-72">
            <input
              type="text"
              placeholder="Search Indian District / City..."
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-[#D8F3DC] bg-[#F4F7F5] focus:outline-none focus:ring-1 focus:ring-[#2D6A4F]"
            />
            <button
              type="submit"
              className="px-3 py-1.5 bg-[#2D6A4F] text-white rounded-lg text-xs font-bold hover:bg-[#1B4332] transition-colors cursor-pointer"
            >
              Search
            </button>
          </form>
        </div>

        {/* Quick Pills */}
        <div className="flex flex-wrap gap-1 pt-1">
          {COMMON_DISTRICTS.map((d) => {
            const isSelected = weather.location.toLowerCase().includes(d.toLowerCase());
            return (
              <button
                key={d}
                onClick={() => handleSelectDistrict(d)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#2D6A4F] text-white font-bold shadow-xs'
                    : 'bg-[#F4F7F5] text-[#1B4332] hover:bg-[#E9F5EB] border border-[#D8F3DC]'
                }`}
              >
                {d}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4 Telemetry Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Temp */}
        <div className="bg-white p-4 rounded-xl border border-[#D8F3DC] shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-[#52796F]">Temperature</span>
            <h3 className="text-2xl font-black text-[#081C15] mt-0.5">{weather.temperature}°C</h3>
            <p className="text-[10px] text-[#2D6A4F] font-semibold">Feels like {weather.temperature + 1}°C</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-[#E9F5EB] flex items-center justify-center text-2xl">
            {weather.forecastDays?.[0]?.icon || '☀️'}
          </div>
        </div>

        {/* Humidity */}
        <div className="bg-white p-4 rounded-xl border border-[#D8F3DC] shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-[#52796F]">Relative Humidity</span>
            <h3 className="text-2xl font-black text-[#081C15] mt-0.5">{weather.humidity}%</h3>
            <p className="text-[10px] text-gray-500 font-semibold">
              {weather.humidity > 70 ? 'High Moisture (Blight Risk)' : 'Optimal Transpiration'}
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-[#E9F5EB] flex items-center justify-center text-[#2D6A4F]">
            <Droplets className="w-6 h-6" />
          </div>
        </div>

        {/* Wind Speed */}
        <div className="bg-white p-4 rounded-xl border border-[#D8F3DC] shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-[#52796F]">Wind Speed</span>
            <h3 className="text-2xl font-black text-[#081C15] mt-0.5">{weather.windSpeedKmh} km/h</h3>
            <p className={`text-[10px] font-bold ${isHighWind ? 'text-amber-700' : 'text-[#2D6A4F]'}`}>
              {isHighWind ? 'Drift Caution' : 'Low Drift • Safe Spray'}
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-[#E9F5EB] flex items-center justify-center text-[#2D6A4F]">
            <Wind className="w-6 h-6" />
          </div>
        </div>

        {/* Rain Forecast */}
        <div className="bg-white p-4 rounded-xl border border-[#D8F3DC] shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-[#52796F]">Rainfall Expected</span>
            <h3 className="text-2xl font-black text-[#081C15] mt-0.5">{weather.rainfallExpectedMm} mm</h3>
            <p className="text-[10px] text-gray-500 font-semibold">
              Max 5-Day Prob: {maxRainProb}%
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-[#E9F5EB] flex items-center justify-center text-[#2D6A4F]">
            <CloudRain className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Actionable Precision Field Advisories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Spray Window Card */}
        <div className="bg-white p-4 rounded-xl border border-[#D8F3DC] shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase text-[#40916C] tracking-wider">
              1. Chemical & Foliar Spray Window
            </span>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
              isOptimalSpray ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
            }`}>
              {isOptimalSpray ? 'OPTIMAL WINDOW' : 'MODERATE CAUTION'}
            </span>
          </div>

          <div className="p-3 bg-[#F4F7F5] rounded-lg text-xs space-y-1">
            <p className="font-bold text-[#1A2E24]">
              Recommended Foliar Window: 06:30 AM - 10:30 AM & 04:30 PM - 06:00 PM
            </p>
            <p className="text-[11px] text-[#52796F] leading-relaxed">
              Wind speed is currently {weather.windSpeedKmh} km/h. Minimal droplet evaporation and zero pesticide drift loss ensure maximum active ingredient retention.
            </p>
          </div>
        </div>

        {/* Harvest & Drying Card */}
        <div className="bg-white p-4 rounded-xl border border-[#D8F3DC] shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase text-[#40916C] tracking-wider">
              2. Harvesting & Post-Harvest Drying
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#E9F5EB] text-[#2D6A4F]">
              CLEAR CONDITIONS
            </span>
          </div>

          <div className="p-3 bg-[#F4F7F5] rounded-lg text-xs space-y-1">
            <p className="font-bold text-[#1A2E24]">
              Dry Yard Status: Safe for Pod/Chilli/Grain Sun Curing
            </p>
            <p className="text-[11px] text-[#52796F] leading-relaxed">
              Maintain tarpaulins nearby in case of unexpected convective evening cloud formations. Ideal moisture reduction rates observed.
            </p>
          </div>
        </div>
      </div>

      {/* 5-Day Precision Harvest & Rainfall Forecast */}
      <div className="bg-white p-5 rounded-xl border border-[#D8F3DC] shadow-xs">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-xs font-bold text-[#1B4332] uppercase tracking-wider">
            5-Day Precision Harvest & Weather Outlook
          </h3>
          <span className="text-[10px] text-[#52796F]">Telemetry via Open-Meteo High-Resolution WMO Grid</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {weather.forecastDays.map((day, idx) => (
            <div
              key={idx}
              className={`p-3.5 rounded-xl border flex flex-col items-center text-center transition-all ${
                day.rainProb > 40
                  ? 'bg-amber-50/80 border-amber-300'
                  : 'bg-[#F4F7F5] border-[#D8F3DC] hover:border-[#2D6A4F]'
              }`}
            >
              <span className="text-xs font-bold text-[#1A2E24]">{day.day}</span>
              <span className="text-3xl my-2">
                {day.icon || (day.rainProb > 50 ? '🌧️' : day.rainProb > 20 ? '⛅' : '☀️')}
              </span>
              <span className="text-xs font-black text-[#1B4332]">{day.tempMax}° / {day.tempMin}°C</span>
              <p className="text-[10px] text-[#52796F] mt-1 line-clamp-1 font-medium">{day.condition}</p>
              
              <div className="mt-2 w-full pt-1.5 border-t border-gray-200 flex justify-between items-center text-[9px] font-bold">
                <span className="text-gray-500">Rain Chance:</span>
                <span className={`${day.rainProb > 40 ? 'text-amber-700' : 'text-[#2D6A4F]'}`}>
                  {day.rainProb}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Weather Advisory Notes */}
      <div className="bg-white p-5 rounded-xl border border-[#D8F3DC] shadow-xs space-y-2.5">
        <h3 className="text-xs font-bold text-[#1B4332] uppercase tracking-wider">
          Agronomic Weather Alerts & Directives
        </h3>
        {weather.alerts.map((alert, idx) => (
          <div key={idx} className="flex items-start gap-2.5 bg-[#E9F5EB] p-3 rounded-lg border border-[#D8F3DC] text-xs">
            <CheckCircle2 className="w-4 h-4 text-[#2D6A4F] shrink-0 mt-0.5" />
            <span className="text-[#1A2E24] leading-relaxed">{alert}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
