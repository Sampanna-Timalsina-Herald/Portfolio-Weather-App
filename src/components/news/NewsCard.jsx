'use client';

import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '@/components/ui/GlassCard';
import { ExternalLink } from 'lucide-react';

const NewsCard = ({ article }) => {
  return (
    <motion.a
      href={article.url || '#'}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -4 }}
      className="block"
    >
      <GlassCard className="h-full flex flex-col overflow-hidden">
        {article.urlToImage && (
          <div className="relative h-40 overflow-hidden bg-white/10">
            <img
              src={article.urlToImage}
              alt={article.title}
              loading="lazy"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}
        <div className="p-4 flex flex-col flex-1">
          <p className="text-xs opacity-50 mb-2">
            {article.source?.name || 'News Source'}
          </p>
          <h3 className="font-semibold text-sm mb-2 line-clamp-2 flex-1">
            {article.title}
          </h3>
          <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/10">
            <p className="text-xs opacity-50">
              {new Date(article.publishedAt).toLocaleDateString()}
            </p>
            <ExternalLink size={14} className="opacity-50" />
          </div>
        </div>
      </GlassCard>
    </motion.a>
  );
};

export default NewsCard;
