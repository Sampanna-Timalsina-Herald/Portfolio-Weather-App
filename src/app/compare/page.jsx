'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ArrowLeftRight, TrendingUp, Activity } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SearchBar from '@/components/search/SearchBar';
import Toast from '@/components/ui/Toast';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';
import { getCurrentWeather, getCoordsByCity } from '@/lib/api/weather';

export default function Compare() {
  const [cityA, setCityA] = useState(null);
  const [cityB, setCityB] = useState(null);
  const [weatherA, setWeatherA] = useState(null);
  const [weatherB, setWeatherB] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const handleSelectCity = async (city, position) => {
    try {
      setLoading(true);
      const coords = await getCoordsByCity(city);
      if (coords) {
        const weather = await getCurrentWeather(coords.lat, coords.lon);
        if (position === 'A') {
          setCityA(coords.name || city);
          setWeatherA(weather);
          setToast({ type: 'success', message: `Weather loaded for ${coords.name || city}` });
        } else {
          setCityB(coords.name || city);
          setWeatherB(weather);
          setToast({ type: 'success', message: `Weather loaded for ${coords.name || city}` });
        }
      } else {
        setToast({ type: 'error', message: `City not found: ${city}` });
      }
    } catch (err) {
      setToast({ type: 'error', message: 'Failed to fetch weather data' });
    } finally {
      setLoading(false);
    }
  };

  const metrics = weatherA && weatherB ? [
    { name: 'Temperature', A: Math.round(weatherA.main.temp), B: Math.round(weatherB.main.temp), unit: '°C' },
    { name: 'Humidity', A: weatherA.main.humidity, B: weatherB.main.humidity, unit: '%' },
    { name: 'Wind Speed', A: Math.round(weatherA.wind.speed), B: Math.round(weatherB.wind.speed), unit: 'km/h' },
    { name: 'Pressure', A: weatherA.main.pressure, B: weatherB.main.pressure, unit: 'hPa' },
  ] : [];

  const quickCitiesA = ['London', 'Tokyo', 'New York', 'Paris'];
  const quickCitiesB = ['Sydney', 'Dubai', 'Mumbai', 'Bangkok'];

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen weather-pattern"
    >
      <Navbar />

      <div className="pt-28 px-4 sm:px-6 lg:px-8 pb-16">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <ArrowLeftRight size={32} className="text-blue-400" />
              <h1 className="font-display text-display-sm">Compare Weather</h1>
            </div>
            <p className="text-slate-400 text-lg">
              Side-by-side weather comparison for any two locations
            </p>
          </div>

          {/* Search Section */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="glass-card p-6 rounded-2xl">
              <label className="block text-sm font-semibold mb-4 text-slate-300">First Location</label>
              <div className="mb-4">
                <SearchBar
                  placeholder="Search first city..."
                  onSelect={(city) => handleSelectCity(city, 'A')}
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                {quickCitiesA.map((city) => (
                  <button
                    key={city}
                    onClick={() => handleSelectCity(city, 'A')}
                    className="px-4 py-2 text-sm bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 rounded-lg transition-colors border border-slate-700/30 hover:border-blue-500/30"
                  >
                    {city}
                  </button>
                ))}
              </div>
              {weatherA && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-6 bg-slate-800/30 rounded-xl border border-slate-700/30"
                >
                  <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Activity size={18} className="text-blue-400" />
                    {weatherA.name}, {weatherA.sys.country}
                  </h2>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Temperature</span>
                      <span className="font-semibold">{Math.round(weatherA.main.temp)}°C</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Humidity</span>
                      <span className="font-semibold">{weatherA.main.humidity}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Wind</span>
                      <span className="font-semibold">{Math.round(weatherA.wind.speed)} km/h</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Condition</span>
                      <span className="font-semibold capitalize">{weatherA.weather[0].description}</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            <div className="glass-card p-6 rounded-2xl">
              <label className="block text-sm font-semibold mb-4 text-slate-300">Second Location</label>
              <div className="mb-4">
                <SearchBar
                  placeholder="Search second city..."
                  onSelect={(city) => handleSelectCity(city, 'B')}
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                {quickCitiesB.map((city) => (
                  <button
                    key={city}
                    onClick={() => handleSelectCity(city, 'B')}
                    className="px-4 py-2 text-sm bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 rounded-lg transition-colors border border-slate-700/30 hover:border-emerald-500/30"
                  >
                    {city}
                  </button>
                ))}
              </div>
              {weatherB && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-6 bg-slate-800/30 rounded-xl border border-slate-700/30"
                >
                  <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Activity size={18} className="text-emerald-400" />
                    {weatherB.name}, {weatherB.sys.country}
                  </h2>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Temperature</span>
                      <span className="font-semibold">{Math.round(weatherB.main.temp)}°C</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Humidity</span>
                      <span className="font-semibold">{weatherB.main.humidity}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Wind</span>
                      <span className="font-semibold">{Math.round(weatherB.wind.speed)} km/h</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Condition</span>
                      <span className="font-semibold capitalize">{weatherB.weather[0].description}</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>

          {/* Comparison Results */}
          {weatherA && weatherB && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              {/* Comparison Table */}
              <div className="glass-card p-8 rounded-2xl">
                <h2 className="font-display text-heading3 mb-6 flex items-center gap-2">
                  <TrendingUp size={24} className="text-blue-400" />
                  Detailed Comparison
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-700/50">
                        <th className="text-left py-4 px-4 font-semibold text-slate-300">Metric</th>
                        <th className="text-left py-4 px-4 font-semibold text-blue-400">{cityA}</th>
                        <th className="text-left py-4 px-4 font-semibold text-emerald-400">{cityB}</th>
                        <th className="text-left py-4 px-4 font-semibold text-slate-300">Difference</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { label: 'Temperature', keyA: weatherA.main.temp, keyB: weatherB.main.temp, unit: '°C', round: true },
                        { label: 'Humidity', keyA: weatherA.main.humidity, keyB: weatherB.main.humidity, unit: '%', round: false },
                        { label: 'Wind Speed', keyA: weatherA.wind.speed, keyB: weatherB.wind.speed, unit: 'km/h', round: true },
                        { label: 'Pressure', keyA: weatherA.main.pressure, keyB: weatherB.main.pressure, unit: 'hPa', round: false },
                      ].map((row, index) => {
                        const valA = row.round ? Math.round(row.keyA) : row.keyA;
                        const valB = row.round ? Math.round(row.keyB) : row.keyB;
                        const diff = Math.abs(valA - valB);
                        return (
                          <tr key={index} className="border-b border-slate-700/30 hover:bg-slate-800/20 transition-colors">
                            <td className="py-4 px-4 text-slate-300">{row.label}</td>
                            <td className="py-4 px-4 font-semibold">{valA}{row.unit}</td>
                            <td className="py-4 px-4 font-semibold">{valB}{row.unit}</td>
                            <td className="py-4 px-4 font-semibold text-amber-400">{diff}{row.unit}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Chart */}
              <div className="glass-card p-8 rounded-2xl">
                <h2 className="font-display text-heading3 mb-6">Visual Comparison</h2>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={metrics}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" />
                      <XAxis dataKey="name" stroke="rgba(203, 213, 225, 0.6)" />
                      <YAxis stroke="rgba(203, 213, 225, 0.6)" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(30, 41, 59, 0.95)',
                          border: '1px solid rgba(148, 163, 184, 0.2)',
                          borderRadius: '12px',
                          color: '#f8fafc',
                        }}
                      />
                      <Legend />
                      <Bar dataKey="A" fill="#3b82f6" name={cityA} radius={[8, 8, 0, 0]} />
                      <Bar dataKey="B" fill="#10b981" name={cityB} radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </motion.div>
          )}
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
