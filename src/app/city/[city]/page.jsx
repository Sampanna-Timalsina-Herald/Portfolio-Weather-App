'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Heart, ArrowLeft } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CurrentWeatherCard from '@/components/weather/CurrentWeather';
import HourlyForecastCard from '@/components/weather/HourlyForecast';
import DailyForecastCard from '@/components/weather/DailyForecast';
import AQICard from '@/components/weather/AQICard';
import WeatherAlerts from '@/components/weather/WeatherAlerts';
import WeatherCharts from '@/components/weather/WeatherCharts';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';
import Toast from '@/components/ui/Toast';
import useLocalStorage from '@/hooks/useLocalStorage';
import useFavorites from '@/hooks/useFavorites';
import {
  getCurrentWeather,
  getForecast,
  getAQI,
  getAlerts,
  getCoordsByCity,
} from '@/lib/api/weather';

export default function CityPage() {
  const params = useParams();
  const router = useRouter();
  const cityName = decodeURIComponent(params.city);
  const [unit] = useLocalStorage('unit', 'metric');
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [aqi, setAqi] = useState(null);
  const [alerts, setAlerts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    const fetchWeatherData = async () => {
      try {
        setLoading(true);
        setError(null);

        const coords = await getCoordsByCity(cityName);
        if (!coords) {
          throw new Error('City not found');
        }

        const [weather, forecastData, aqiData, alertsData] = await Promise.all([
          getCurrentWeather(coords.lat, coords.lon),
          getForecast(coords.lat, coords.lon),
          getAQI(coords.lat, coords.lon),
          getAlerts(coords.lat, coords.lon),
        ]);

        setCurrentWeather(weather);
        setForecast(forecastData);
        setAqi(aqiData);
        setAlerts(alertsData);
        setIsFav(isFavorite(weather.name));
      } catch (err) {
        setError(err.message);
        setToast({ type: 'error', message: 'Failed to load city weather' });
      } finally {
        setLoading(false);
      }
    };

    fetchWeatherData();
  }, [cityName]);

  const handleToggleFavorite = () => {
    if (isFav) {
      removeFavorite(currentWeather.name);
      setToast({ type: 'success', message: 'Removed from favorites' });
    } else {
      addFavorite(currentWeather.name);
      setToast({ type: 'success', message: 'Added to favorites' });
    }
    setIsFav(!isFav);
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
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.back()}
                className="p-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/50 transition-all duration-200"
                aria-label="Go back"
              >
                <ArrowLeft size={24} />
              </button>
              <h1 className="font-display text-display-sm">{cityName}</h1>
            </div>
            {currentWeather && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleToggleFavorite}
                className={`
                  flex items-center gap-2 px-5 py-2.5 rounded-xl transition-all duration-200 font-medium
                  ${isFav
                    ? 'bg-gradient-to-r from-rose-500 to-rose-600 text-white shadow-lg'
                    : 'bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 border border-slate-700/30'
                  }
                `}
              >
                <Heart size={20} fill={isFav ? 'currentColor' : 'none'} />
                <span>{isFav ? 'Saved' : 'Save Location'}</span>
              </motion.button>
            )}
          </div>

          {loading && !currentWeather ? (
            <div className="space-y-6">
              <LoadingSkeleton count={1} type="card" />
              <LoadingSkeleton count={3} type="card" />
            </div>
          ) : error ? (
            <div className="glass-card p-16 text-center rounded-2xl">
              <div className="mb-6 flex justify-center">
                <div className="w-24 h-24 rounded-full bg-slate-800/50 flex items-center justify-center">
                  <span className="text-5xl">😞</span>
                </div>
              </div>
              <h2 className="font-display text-heading2 mb-3">Location Not Found</h2>
              <p className="text-slate-400 mb-8">{error}</p>
              <button
                onClick={() => router.push('/')}
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-200 font-medium"
              >
                Back to Home
              </button>
            </div>
          ) : (
            <>
              {currentWeather && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="mb-8"
                >
                  <CurrentWeatherCard data={currentWeather} unit={unit} />
                </motion.div>
              )}

              {forecast && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="mb-8"
                >
                  <HourlyForecastCard forecast={forecast} unit={unit} />
                </motion.div>
              )}

              {forecast && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="mb-8"
                >
                  <DailyForecastCard forecast={forecast} unit={unit} />
                </motion.div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                {aqi && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="lg:col-span-1"
                  >
                    <AQICard aqiData={aqi} />
                  </motion.div>
                )}

                {forecast && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="lg:col-span-2"
                  >
                    <WeatherCharts forecast={forecast} unit={unit} />
                  </motion.div>
                )}
              </div>

              {alerts && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="mb-8"
                >
                  <WeatherAlerts alerts={alerts} />
                </motion.div>
              )}
            </>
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
