'use client';

import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '@/components/ui/GlassCard';
import { Cloud, CloudRain, CloudSnow, Sun } from 'lucide-react';

const getWeatherIcon = (iconCode) => {
  if (iconCode.includes('01')) return <Sun size={24} className="text-yellow-300" />;
  if (iconCode.includes('02') || iconCode.includes('03')) return <Cloud size={24} className="text-gray-300" />;
  if (iconCode.includes('04')) return <Cloud size={24} className="text-gray-400" />;
  if (iconCode.includes('09') || iconCode.includes('10')) return <CloudRain size={24} className="text-blue-400" />;
  if (iconCode.includes('11')) return <CloudRain size={24} className="text-purple-400" />;
  if (iconCode.includes('13')) return <CloudSnow size={24} className="text-blue-200" />;
  return <Cloud size={24} className="text-gray-300" />;
};

const DailyForecastCard = ({ forecast, unit = 'metric' }) => {
  if (!forecast || !forecast.list) return null;

  const dailyData = {};
  forecast.list.forEach((item) => {
    const date = new Date(item.dt * 1000);
    const day = date.toLocaleDateString();
    if (!dailyData[day]) {
      dailyData[day] = {
        temps: [],
        weather: item.weather[0],
        icon: item.weather[0].icon,
        dt: item.dt,
      };
    }
    dailyData[day].temps.push(item.main.temp);
  });

  const days = Object.values(dailyData).slice(0, 7);
  const tempUnit = unit === 'metric' ? '°C' : '°F';

  const getMinMaxTemp = (temps) => ({
    min: Math.round(Math.min(...temps)),
    max: Math.round(Math.max(...temps)),
  });

  return (
    <GlassCard className="p-6">
      <h2 className="text-subheading font-bold mb-4">7-Day Forecast</h2>
      <div className="space-y-3">
        {days.map((day, index) => {
          const date = new Date(day.dt * 1000);
          const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
          const { min, max } = getMinMaxTemp(day.temps);
          const range = max - min;
          const minPos = ((min - (Math.min(...days.map(d => getMinMaxTemp(d.temps).min)))) / 20) * 100;

          return (
            <motion.div
              key={index}
              whileHover={{ x: 4 }}
              className="flex items-center gap-4 p-3 rounded-button hover:bg-white/5 transition"
            >
              <div className="w-16">
                <p className="font-semibold text-sm">{dayName}</p>
              </div>
              <div className="flex-shrink-0">
                {getWeatherIcon(day.icon)}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs opacity-70 w-12 text-right">{min}{tempUnit}</span>
                  <div className="h-2 flex-1 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-400 to-red-400"
                      style={{
                        width: `${Math.max(range * 5, 10)}%`,
                        marginLeft: `${minPos}%`,
                      }}
                    />
                  </div>
                  <span className="text-xs font-semibold w-12">{max}{tempUnit}</span>
                </div>
              </div>
              <div className="w-32 text-right">
                <p className="text-xs opacity-70 truncate">{day.weather.main}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </GlassCard>
  );
};

export default DailyForecastCard;
