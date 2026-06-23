'use client';

import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '@/components/ui/GlassCard';

const AQICard = ({ aqiData }) => {
  if (!aqiData || !aqiData.list || aqiData.list.length === 0) {
    return null;
  }

  const aqi = aqiData.list[0];
  const aqiValue = aqi.main.aqi;
  const components = aqi.components;

  const getAQILabel = (value) => {
    const labels = ['Good', 'Fair', 'Moderate', 'Poor', 'Very Poor'];
    return labels[value - 1] || 'Unknown';
  };

  const getAQIColor = (value) => {
    const colors = [
      'from-green-400 to-green-600',
      'from-yellow-400 to-yellow-600',
      'from-orange-400 to-orange-600',
      'from-red-400 to-red-600',
      'from-purple-600 to-purple-800',
    ];
    return colors[value - 1] || 'from-gray-400 to-gray-600';
  };

  const getAQIBadgeColor = (value) => {
    const colors = [
      'bg-green-500',
      'bg-yellow-500',
      'bg-orange-500',
      'bg-red-500',
      'bg-purple-600',
    ];
    return colors[value - 1] || 'bg-gray-500';
  };

  return (
    <GlassCard className="p-6">
      <h2 className="text-subheading font-bold mb-6">Air Quality Index</h2>

      <div className="flex items-center gap-6 mb-8">
        <motion.div
          className={`
            relative w-24 h-24 rounded-full
            bg-gradient-to-br ${getAQIColor(aqiValue)}
            flex items-center justify-center shadow-glass
          `}
          whileHover={{ scale: 1.1 }}
        >
          <div className="text-center">
            <p className="text-3xl font-bold text-white">{aqiValue}</p>
            <p className="text-xs text-white opacity-80">AQI</p>
          </div>
        </motion.div>

        <div>
          <span className={`${getAQIBadgeColor(aqiValue)} text-white px-4 py-2 rounded-button font-semibold text-sm`}>
            {getAQILabel(aqiValue)}
          </span>
          <p className="text-xs opacity-70 mt-2">
            {aqiValue === 1 && 'Air quality is satisfactory. Enjoy outdoor activities!'}
            {aqiValue === 2 && 'Air quality is acceptable. Be aware of sensitive groups.'}
            {aqiValue === 3 && 'Members of sensitive groups may experience health effects.'}
            {aqiValue === 4 && 'Everyone may begin to experience health effects.'}
            {aqiValue === 5 && 'Health alert: Everyone should avoid outdoor exertion.'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
        <div className="bg-white/5 p-3 rounded-button text-center">
          <p className="text-xs opacity-70 mb-1">PM2.5</p>
          <p className="font-bold text-sm">{components.pm2_5.toFixed(1)}</p>
          <p className="text-xs opacity-50">µg/m³</p>
        </div>
        <div className="bg-white/5 p-3 rounded-button text-center">
          <p className="text-xs opacity-70 mb-1">PM10</p>
          <p className="font-bold text-sm">{components.pm10.toFixed(1)}</p>
          <p className="text-xs opacity-50">µg/m³</p>
        </div>
        <div className="bg-white/5 p-3 rounded-button text-center">
          <p className="text-xs opacity-70 mb-1">CO</p>
          <p className="font-bold text-sm">{components.co.toFixed(1)}</p>
          <p className="text-xs opacity-50">µg/m³</p>
        </div>
        <div className="bg-white/5 p-3 rounded-button text-center">
          <p className="text-xs opacity-70 mb-1">NO2</p>
          <p className="font-bold text-sm">{components.no2.toFixed(1)}</p>
          <p className="text-xs opacity-50">µg/m³</p>
        </div>
        <div className="bg-white/5 p-3 rounded-button text-center">
          <p className="text-xs opacity-70 mb-1">SO2</p>
          <p className="font-bold text-sm">{components.so2.toFixed(1)}</p>
          <p className="text-xs opacity-50">µg/m³</p>
        </div>
        <div className="bg-white/5 p-3 rounded-button text-center">
          <p className="text-xs opacity-70 mb-1">O3</p>
          <p className="font-bold text-sm">{components.o3.toFixed(1)}</p>
          <p className="text-xs opacity-50">µg/m³</p>
        </div>
      </div>
    </GlassCard>
  );
};

export default AQICard;
