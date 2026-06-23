'use client';

import React, { useState, useEffect } from 'react';
import { Cloud, CloudRain, CloudSnow, CloudLightning, Sun, Moon, Wind, Droplets, Eye, Gauge, Sunrise, Sunset } from 'lucide-react';

const getWeatherIcon = (weatherCode, isDay, size = 80) => {
  const iconProps = { size, strokeWidth: 1.5 };
  
  if (weatherCode === 800) {
    return isDay 
      ? <Sun {...iconProps} className="text-amber-400 drop-shadow-lg" /> 
      : <Moon {...iconProps} className="text-slate-300 drop-shadow-lg" />;
  } else if (weatherCode >= 801 && weatherCode <= 804) {
    return <Cloud {...iconProps} className="text-slate-400 drop-shadow-lg" />;
  } else if (weatherCode >= 500 && weatherCode <= 531) {
    return <CloudRain {...iconProps} className="text-blue-400 drop-shadow-lg" />;
  } else if (weatherCode >= 200 && weatherCode <= 232) {
    return <CloudLightning {...iconProps} className="text-purple-400 drop-shadow-lg" />;
  } else if (weatherCode >= 600 && weatherCode <= 622) {
    return <CloudSnow {...iconProps} className="text-blue-300 drop-shadow-lg" />;
  }
  return <Cloud {...iconProps} className="text-slate-400 drop-shadow-lg" />;
};

const CurrentWeatherCard = ({ data, unit = 'metric' }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, [isMounted]);

  if (!data) return null;

  const temp = Math.round(data.main.temp);
  const feelsLike = Math.round(data.main.feels_like);
  const tempUnit = unit === 'metric' ? '°C' : '°F';
  const isDay = data.weather[0].icon.includes('d');
  const weatherCode = data.weather[0].id;
  const windUnit = unit === 'metric' ? 'km/h' : 'mph';

  const getWindDirection = (degrees) => {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    return directions[Math.round(degrees / 22.5) % 16];
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  };

  const sunriseTime = new Date(data.sys.sunrise * 1000);
  const sunsetTime = new Date(data.sys.sunset * 1000);

  const weatherMetrics = [
    { icon: Droplets, label: 'Humidity', value: `${data.main.humidity}%` },
    { icon: Wind, label: 'Wind', value: `${data.wind.speed} ${windUnit} ${getWindDirection(data.wind.deg)}` },
    { icon: Eye, label: 'Visibility', value: `${(data.visibility / 1000).toFixed(1)} km` },
    { icon: Gauge, label: 'Pressure', value: `${data.main.pressure} hPa` },
    { icon: Sunrise, label: 'Sunrise', value: formatTime(sunriseTime) },
    { icon: Sunset, label: 'Sunset', value: formatTime(sunsetTime) },
  ];

  return (
    <div className="glass-card p-8 rounded-2xl overflow-hidden relative">
      {/* Background gradient based on weather */}
      <div className="absolute inset-0 opacity-10">
        <div className={`absolute inset-0 ${isDay ? 'bg-gradient-to-br from-blue-500 to-cyan-500' : 'bg-gradient-to-br from-indigo-900 to-purple-900'}`} />
      </div>

      <div className="relative">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-2">
              {data.name}, {data.sys.country}
            </h2>
            <p className="text-slate-400 text-base">{formatDate(currentTime)}</p>
            {isMounted && (
              <p className="text-slate-500 text-sm mt-1">{currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</p>
            )}
          </div>
          <div className="flex-shrink-0">
            {getWeatherIcon(weatherCode, isDay)}
          </div>
        </div>

        {/* Main Temperature Section */}
        <div className="mb-8">
          <div className="flex items-baseline gap-2 mb-3">
            <span className="font-display text-7xl sm:text-8xl font-bold tracking-tight">
              {temp}
            </span>
            <span className="text-4xl text-slate-400 font-light">{tempUnit}</span>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-xl capitalize text-slate-300">{data.weather[0].description}</p>
            <p className="text-slate-400">Feels like {feelsLike}{tempUnit}</p>
          </div>
        </div>

        {/* Weather Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {weatherMetrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <div 
                key={index} 
                className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-4 border border-slate-700/30 hover:border-blue-500/30 transition-colors duration-200"
              >
                <div className="flex items-center gap-3">
                  <Icon size={20} className="text-blue-400 flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400 mb-1">{metric.label}</p>
                    <p className="font-semibold text-slate-200 truncate">{metric.value}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CurrentWeatherCard;
