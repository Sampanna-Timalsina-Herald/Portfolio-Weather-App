'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Thermometer, Wind, Palette, Database, Info } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Toast from '@/components/ui/Toast';
import useLocalStorage from '@/hooks/useLocalStorage';
import useSearchHistory from '@/hooks/useSearchHistory';
import useFavorites from '@/hooks/useFavorites';

export default function Settings() {
  const [unit, setUnit] = useLocalStorage('unit', 'metric');
  const [windUnit, setWindUnit] = useLocalStorage('windUnit', 'kmh');
  const [theme, setTheme] = useLocalStorage('theme', 'dark');
  const [toast, setToast] = useState(null);
  const { clearHistory } = useSearchHistory();
  const { favorites } = useFavorites();

  const handleClearHistory = () => {
    clearHistory();
    setToast({ type: 'success', message: 'Search history cleared' });
  };

  const handleClearFavorites = () => {
    localStorage.setItem('favorites', JSON.stringify([]));
    setToast({ type: 'success', message: 'Favorites cleared successfully' });
    setTimeout(() => window.location.reload(), 1000);
  };

  const handleThemeToggle = (newTheme) => {
    setTheme(newTheme);
    const root = document.documentElement;
    if (newTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    setToast({ type: 'success', message: `Theme changed to ${newTheme} mode` });
  };

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen weather-pattern"
    >
      <Navbar />

      <div className="pt-28 px-4 sm:px-6 lg:px-8 pb-16">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <SettingsIcon size={32} className="text-blue-400" />
              <h1 className="font-display text-display-sm">Settings</h1>
            </div>
            <p className="text-slate-400 text-lg">
              Customize your weather experience
            </p>
          </div>

          {/* Units Settings */}
          <div className="glass-card p-8 rounded-2xl mb-6">
            <div className="flex items-center gap-3 mb-6">
              <Thermometer size={24} className="text-blue-400" />
              <h2 className="font-display text-heading3">Units & Measurements</h2>
            </div>

            <div className="space-y-8">
              <div>
                <label className="block text-sm font-semibold mb-4 text-slate-300">Temperature Unit</label>
                <div className="flex gap-3">
                  {['metric', 'imperial'].map((u) => (
                    <button
                      key={u}
                      onClick={() => {
                        setUnit(u);
                        setToast({ type: 'success', message: `Temperature unit changed to ${u === 'metric' ? 'Celsius' : 'Fahrenheit'}` });
                      }}
                      className={`
                        flex-1 px-6 py-3 rounded-xl transition-all duration-200 font-medium
                        ${unit === u
                          ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg'
                          : 'bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 border border-slate-700/30'
                        }
                      `}
                    >
                      {u === 'metric' ? '°C (Celsius)' : '°F (Fahrenheit)'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-4 text-slate-300">Wind Speed Unit</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'kmh', label: 'km/h' },
                    { id: 'mph', label: 'mph' },
                    { id: 'ms', label: 'm/s' },
                  ].map((w) => (
                    <button
                      key={w.id}
                      onClick={() => {
                        setWindUnit(w.id);
                        setToast({ type: 'success', message: `Wind unit changed to ${w.label}` });
                      }}
                      className={`
                        px-6 py-3 rounded-xl transition-all duration-200 font-medium
                        ${windUnit === w.id
                          ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg'
                          : 'bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 border border-slate-700/30'
                        }
                      `}
                    >
                      {w.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Appearance */}
          <div className="glass-card p-8 rounded-2xl mb-6">
            <div className="flex items-center gap-3 mb-6">
              <Palette size={24} className="text-purple-400" />
              <h2 className="font-display text-heading3">Appearance</h2>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-4 text-slate-300">Theme Mode</label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'dark', label: 'Dark', icon: '🌙' },
                  { id: 'light', label: 'Light', icon: '☀️' }
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => handleThemeToggle(t.id)}
                    className={`
                      px-6 py-4 rounded-xl transition-all duration-200 font-medium flex items-center justify-center gap-3
                      ${theme === t.id
                        ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg'
                        : 'bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 border border-slate-700/30'
                      }
                    `}
                  >
                    <span className="text-2xl">{t.icon}</span>
                    <span>{t.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Data Management */}
          <div className="glass-card p-8 rounded-2xl mb-6">
            <div className="flex items-center gap-3 mb-6">
              <Database size={24} className="text-amber-400" />
              <h2 className="font-display text-heading3">Data Management</h2>
            </div>

            <div className="space-y-6">
              <div className="p-6 bg-slate-800/30 rounded-xl border border-slate-700/30">
                <h3 className="font-semibold mb-2">Search History</h3>
                <p className="text-sm text-slate-400 mb-4">Clear your search history from local storage</p>
                <button
                  onClick={handleClearHistory}
                  className="px-6 py-2.5 bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 rounded-lg transition-all duration-200 font-medium border border-amber-500/30"
                >
                  Clear Search History
                </button>
              </div>

              <div className="p-6 bg-slate-800/30 rounded-xl border border-slate-700/30">
                <h3 className="font-semibold mb-2">Favorite Locations</h3>
                <p className="text-sm text-slate-400 mb-4">
                  You have {favorites.length} saved {favorites.length === 1 ? 'location' : 'locations'}
                </p>
                <button
                  onClick={handleClearFavorites}
                  disabled={favorites.length === 0}
                  className="px-6 py-2.5 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 rounded-lg transition-all duration-200 font-medium border border-rose-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Clear All Favorites
                </button>
              </div>
            </div>
          </div>

          {/* About */}
          <div className="glass-card p-8 rounded-2xl">
            <div className="flex items-center gap-3 mb-6">
              <Info size={24} className="text-blue-400" />
              <h2 className="font-display text-heading3">About</h2>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-semibold mb-1">WeatherPro</h3>
                <p className="text-sm text-slate-400">Version 2.0.0</p>
              </div>

              <div className="border-t border-slate-700/30 pt-6">
                <h3 className="font-semibold mb-3 text-sm">Data Sources</h3>
                <ul className="text-sm text-slate-400 space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>Weather data powered by OpenWeatherMap API</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>Air quality monitoring and forecasts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>Real-time meteorological data updates</span>
                  </li>
                </ul>
              </div>

              <div className="border-t border-slate-700/30 pt-6">
                <p className="text-xs text-slate-500">
                  © 2024 WeatherPro. All rights reserved.
                  <br />
                  Professional weather intelligence platform
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </motion.main>
  );
}
