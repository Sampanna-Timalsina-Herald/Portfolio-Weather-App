'use client';

import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '@/components/ui/GlassCard';
import { Heart, Trash2 } from 'lucide-react';

const FavoriteCard = ({ city, data, onRemove, onNavigate }) => {
  if (!data) return null;

  const temp = Math.round(data.main.temp);
  const condition = data.weather[0].main;

  return (
    <motion.div whileHover={{ y: -4 }} onClick={onNavigate} className="cursor-pointer">
      <GlassCard className="p-6 h-full">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-subheading font-bold">{city}</h3>
            <p className="text-sm opacity-70">{data.sys.country}</p>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
            className="p-2 hover:bg-danger/20 rounded-button transition text-danger"
          >
            <Trash2 size={18} />
          </button>
        </div>

        <div className="mb-4">
          <p className="text-heading font-bold text-primary">{temp}°C</p>
          <p className="text-sm opacity-70">{condition}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="opacity-70 text-xs">Humidity</p>
            <p className="font-semibold">{data.main.humidity}%</p>
          </div>
          <div>
            <p className="opacity-70 text-xs">Wind</p>
            <p className="font-semibold">{Math.round(data.wind.speed)} km/h</p>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
};

export default FavoriteCard;
