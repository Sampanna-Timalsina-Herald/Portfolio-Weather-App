'use client';

import React, { useState, useEffect } from 'react';
import { AlertCircle, X } from 'lucide-react';

const Toast = ({ message, type = 'info', duration = 4000, onClose }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      if (onClose) onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!isVisible) return null;

  const bgColor = {
    info: 'bg-blue-500',
    success: 'bg-green-500',
    warning: 'bg-warning',
    error: 'bg-danger',
  }[type] || 'bg-blue-500';

  return (
    <div
      className={`
        ${bgColor} text-white px-6 py-3 rounded-button
        flex items-center justify-between gap-4
        shadow-glass animate-fade-in-up fixed bottom-6 right-6 z-50
      `}
    >
      <div className="flex items-center gap-2">
        <AlertCircle size={18} />
        <span>{message}</span>
      </div>
      <button
        onClick={() => setIsVisible(false)}
        className="hover:opacity-80 transition"
      >
        <X size={18} />
      </button>
    </div>
  );
};

export default Toast;
