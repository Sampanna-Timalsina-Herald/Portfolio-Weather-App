'use client';

import React from 'react';

const GlassCard = ({ 
  children, 
  className = '', 
  onClick = null,
  hoverEffect = false 
}) => {
  return (
    <div
      onClick={onClick}
      className={`
        glass-card
        ${hoverEffect ? 'hover:scale-[1.02] cursor-pointer' : ''}
        ${onClick && !hoverEffect ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default GlassCard;
