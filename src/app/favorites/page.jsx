'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Heart, MapPin, Thermometer } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FavoriteCard from '@/components/favorites/FavoriteCard';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';
import Toast from '@/components/ui/Toast';
import useFavorites from '@/hooks/useFavorites';
import { getCurrentWeather, getCoordsByCity } from '@/lib/api/weather';

export default function Favorites() {
  const router = useRouter();
  const { favorites, removeFavorite } = useFavorites();
  const [weatherData, setWeatherData] = useState({});
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const fetchAllFavorites = async () => {
      try {
        setLoading(true);
        const data = {};

        for (const city of favorites) {
          try {
            const coords = await getCoordsByCity(city);
            if (coords) {
              const weather = await getCurrentWeather(coords.lat, coords.lon);
              data[city] = weather;
            }
          } catch (err) {
            console.error(`Error fetching ${city}:`, err);
          }
        }

        setWeatherData(data);
      } catch (err) {
        setToast({ type: 'error', message: 'Failed to load favorites' });
      } finally {
        setLoading(false);
      }
    };

    if (favorites.length > 0) {
      fetchAllFavorites();
    } else {
      setLoading(false);
    }
  }, [favorites]);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen weather-pattern"
    >
      <Navbar />

      <div className="pt-28 px-4 sm:px-6 lg:px-8 pb-16">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Heart size={32} className="text-rose-400" />
              <h1 className="font-display text-display-sm">Favorite Locations</h1>
            </div>
            <p className="text-slate-400 text-lg">
              Quick access to weather for your saved locations
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <LoadingSkeleton count={3} type="card" />
            </div>
          ) : favorites.length === 0 ? (
            <div className="glass-card p-16 text-center rounded-2xl">
              <div className="mb-6 flex justify-center">
                <div className="w-24 h-24 rounded-full bg-slate-800/50 flex items-center justify-center">
                  <MapPin size={48} className="text-slate-500" />
                </div>
              </div>
              <h2 className="font-display text-heading2 mb-3">No Favorites Yet</h2>
              <p className="text-slate-400 mb-8 max-w-md mx-auto">
                Start building your collection of favorite locations for instant weather updates
              </p>
              <button
                onClick={() => router.push('/')}
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-200 font-medium shadow-lg hover:shadow-blue-500/25"
              >
                Explore Weather
              </button>
            </div>
          ) : (
            <>
              <div className="mb-6 flex items-center justify-between">
                <p className="text-slate-400">
                  {favorites.length} {favorites.length === 1 ? 'location' : 'locations'} saved
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favorites.map((city) => (
                  <FavoriteCard
                    key={city}
                    city={city}
                    data={weatherData[city]}
                    onRemove={() => {
                      removeFavorite(city);
                      setToast({ type: 'success', message: `${city} removed from favorites` });
                    }}
                    onNavigate={() => router.push(`/city/${encodeURIComponent(city)}`)}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <Footer />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </motion.main>
  );
}
