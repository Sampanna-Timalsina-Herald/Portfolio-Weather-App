'use client';

import React, { useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';

const WeatherAlerts = ({ alerts }) => {
  const [dismissedAlerts, setDismissedAlerts] = useState([]);

  if (!alerts || !alerts.alerts || alerts.alerts.length === 0) {
    return null;
  }

  const visibleAlerts = alerts.alerts.filter((_, i) => !dismissedAlerts.includes(i));

  if (visibleAlerts.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      {visibleAlerts.map((alert, index) => (
        <GlassCard key={index} className="p-4 border-l-4 border-warning bg-warning/10 relative">
          <button
            onClick={() => setDismissedAlerts([...dismissedAlerts, index])}
            className="absolute top-4 right-4 hover:opacity-70 transition"
          >
            <X size={18} />
          </button>

          <div className="flex gap-3 pr-8">
            <AlertTriangle size={20} className="text-warning flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-warning mb-1">{alert.event}</h3>
              <p className="text-sm opacity-70 mb-2">{alert.description}</p>
              <p className="text-xs opacity-50">
                Valid until {new Date(alert.end * 1000).toLocaleString()}
              </p>
            </div>
          </div>
        </GlassCard>
      ))}
    </div>
  );
};

export default WeatherAlerts;
