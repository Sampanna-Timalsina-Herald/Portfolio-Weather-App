'use client';

import React, { useState } from 'react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import GlassCard from '@/components/ui/GlassCard';

const WeatherCharts = ({ forecast, unit = 'metric' }) => {
  const [activeChart, setActiveChart] = useState('temperature');

  if (!forecast || !forecast.list) return null;

  // Sample every 8th item (daily data)
  const chartData = forecast.list
    .filter((_, i) => i % 8 === 0)
    .map((item) => ({
      date: new Date(item.dt * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      temperature: Math.round(item.main.temp),
      humidity: item.main.humidity,
      rain: (item.pop || 0) * 100,
      windSpeed: Math.round(item.wind.speed),
    }));

  const charts = {
    temperature: {
      label: 'Temperature',
      dataKey: 'temperature',
      unit: unit === 'metric' ? '°C' : '°F',
      color: '#EF4444',
    },
    humidity: {
      label: 'Humidity',
      dataKey: 'humidity',
      unit: '%',
      color: '#06B6D4',
    },
    rain: {
      label: 'Rain Probability',
      dataKey: 'rain',
      unit: '%',
      color: '#3B82F6',
    },
    wind: {
      label: 'Wind Speed',
      dataKey: 'windSpeed',
      unit: unit === 'metric' ? 'km/h' : 'mph',
      color: '#8B5CF6',
    },
  };

  const currentChart = charts[activeChart];

  return (
    <GlassCard className="p-6">
      <div className="mb-6">
        <h2 className="text-subheading font-bold mb-4">Weather Charts</h2>
        <div className="flex gap-2 overflow-x-auto">
          {Object.entries(charts).map(([key, chart]) => (
            <button
              key={key}
              onClick={() => setActiveChart(key)}
              className={`
                px-4 py-2 rounded-button whitespace-nowrap transition-all
                ${activeChart === key
                  ? 'bg-primary text-white'
                  : 'bg-white/10 hover:bg-white/20'
                }
              `}
            >
              {chart.label}
            </button>
          ))}
        </div>
      </div>

      <div className="h-80 min-h-[320px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorChart" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={currentChart.color} stopOpacity={0.8} />
                <stop offset="95%" stopColor={currentChart.color} stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="date" stroke="rgba(255,255,255,0.5)" />
            <YAxis stroke="rgba(255,255,255,0.5)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(15, 23, 42, 0.8)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '8px',
                color: '#fff',
              }}
              formatter={(value) => [
                `${value}${currentChart.unit}`,
                currentChart.label,
              ]}
            />
            <Area
              type="monotone"
              dataKey={currentChart.dataKey}
              stroke={currentChart.color}
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorChart)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
};

export default WeatherCharts;
