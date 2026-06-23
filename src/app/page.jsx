'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SearchBar from '@/components/search/SearchBar';
import CurrentWeatherCard from '@/components/weather/CurrentWeather';
import HourlyForecastCard from '@/components/weather/HourlyForecast';
import DailyForecastCard from '@/components/weather/DailyForecast';
import AQICard from '@/components/weather/AQICard';
import WeatherAlerts from '@/components/weather/WeatherAlerts';
import WeatherCharts from '@/components/weather/WeatherCharts';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';
import Toast from '@/components/ui/Toast';
import useLocalStorage from '@/hooks/useLocalStorage';
import useGeolocation from '@/hooks/useGeolocation';
import useSearchHistory from '@/hooks/useSearchHistory';
import {
  getCurrentWeather,
  getForecast,
  getAQI,
  getAlerts,
  getCoordsByCity,
} from '@/lib/api/weather';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  exit: { opacity: 0, y: 20, transition: { duration: 0.2 } },
};

export default function Home() {
  const router = useRouter();
  const { location, loading: geoLoading } = useGeolocation();
  const [unit, setUnit] = useLocalStorage('unit', 'metric');
  const [lastCity, setLastCity] = useLocalStorage('lastCity', 'Kathmandu');
  const { addToHistory } = useSearchHistory();

  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [aqi, setAqi] = useState(null);
  const [alerts, setAlerts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);

  const fetchWeatherData = async (lat, lon, cityName) => {
    try {
      setLoading(true);
      setError(null);

      const [weather, forecastData, aqiData, alertsData] = await Promise.all([
        getCurrentWeather(lat, lon),
        getForecast(lat, lon),
        getAQI(lat, lon),
        getAlerts(lat, lon),
      ]);

      setCurrentWeather(weather);
      setForecast(forecastData);
      setAqi(aqiData);
      setAlerts(alertsData);

      setLastCity(cityName || weather.name);
      addToHistory(cityName || weather.name);
    } catch (err) {
      setError(err.message);
      setToast({ type: 'error', message: 'Failed to fetch weather data' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (location && !geoLoading) {
      fetchWeatherData(location.lat, location.lon, 'Current Location');
    } else if (!geoLoading && !location) {
      // Use last city if geolocation not available
      const initializeWithCity = async () => {
        const coords = await getCoordsByCity(lastCity);
        if (coords) {
          fetchWeatherData(coords.lat, coords.lon, coords.name);
        } else {
          // Fallback to Kathmandu
          fetchWeatherData(27.7172, 85.324, 'Kathmandu');
        }
      };
      initializeWithCity();
    }
  }, [location, geoLoading]);

  const handleSearch = async (cityName) => {
    const coords = await getCoordsByCity(cityName);
    if (coords) {
      await fetchWeatherData(coords.lat, coords.lon, coords.name);
    } else {
      setToast({ type: 'error', message: 'City not found' });
    }
  };

  const handleLocationClick = async () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeatherData(position.coords.latitude, position.coords.longitude, 'Current Location');
        },
        (error) => {
          setToast({ type: 'error', message: 'Unable to get your location' });
        }
      );
    }
  };

  return (
    <motion.main
      initial="initial"
      animate="enter"
      exit="exit"
      variants={pageVariants}
      className="min-h-screen weather-pattern"
    >
      <Navbar onLocationClick={handleLocationClick} />

      <div className="pt-28 px-4 sm:px-6 lg:px-8 pb-16">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section with Search */}
          <div className="text-center mb-8">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl sm:text-5xl font-bold mb-3 text-white"
            >
              Weather Forecast
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-slate-400 text-base max-w-xl mx-auto"
            >
              Real-time weather data and accurate forecasts for any location
            </motion.p>
          </div>

          <SearchBar onSelect={handleSearch} />

          {loading && !currentWeather ? (
            <div className="space-y-6">
              <LoadingSkeleton count={1} type="card" />
              <LoadingSkeleton count={3} type="card" />
            </div>
          ) : (
            <>
              {error && (
                <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/30 rounded-card text-rose-400 backdrop-blur-sm">
                  {error}
                </div>
              )}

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

              {/* Asymmetric Grid Layout for AQI and Charts */}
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
