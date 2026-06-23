'use client';

import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '@/components/ui/GlassCard';
import { Cloud, CloudRain, CloudSnow, Sun } from 'lucide-react';

const getWeatherIcon = (iconCode) => {
  const firstChar = iconCode.charAt(0);
  const weatherType = iconCode.slice(1);

  if (firstChar === '0' || weatherType === '1d' || weatherType === '1n') {
    return <Sun size={32} className="text-yellow-300" />;
  } else if (firstChar === '0' || weatherType.includes('2')) {
    return <Cloud size={32} className="text-gray-300" />;
  } else if (firstChar === '0' || weatherType.includes('3') || weatherType.includes('5')) {
    return <CloudRain size={32} className="text-blue-400" />;
  } else if (firstChar === '0' || weatherType.includes('6')) {
    return <CloudSnow size={32} className="text-blue-200" />;
  }
  return <Cloud size={32} className="text-gray-300" />;
};

const HourlyForecastCard = ({ forecast, unit = 'metric' }) => {
  if (!forecast || !forecast.list) return null;

  const hourlyData = forecast.list.slice(0, 24);
  const tempUnit = unit === 'metric' ? '°C' : '°F';

  return (
    <GlassCard className="p-6 overflow-x-auto">
      <h2 className="text-subheading font-bold mb-4">Hourly Forecast</h2>
      <div className="flex gap-3 overflow-x-auto pb-4">
        {hourlyData.map((item, index) => {
          const date = new Date(item.dt * 1000);
          const temp = Math.round(item.main.temp);
          const rainChance = Math.round((item.pop || 0) * 100);
          const isNow = index === 0;

          return (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className={`
                flex-shrink-0 w-20 p-3 rounded-button text-center
                ${isNow ? 'bg-primary text-white' : 'glass-card'}
              `}
            >
              <p className="text-xs font-semibold mb-2">
                {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
              <div className="flex justify-center mb-2">
                {getWeatherIcon(item.weather[0].icon)}
              </div>
              <p className="text-sm font-bold mb-1">{temp}{tempUnit}</p>
              <p className="text-xs opacity-70">{rainChance}%</p>
            </motion.div>
          );
        })}
      </div>
    </GlassCard>
  );
};

export default HourlyForecastCard;
