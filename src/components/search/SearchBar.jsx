'use client';

import React, { useState, useEffect } from 'react';
import { Search, Clock, MapPin } from 'lucide-react';
import { searchCities } from '@/lib/api/weather';
import useSearchHistory from '@/hooks/useSearchHistory';

const SearchBar = ({ onSelect, placeholder = 'Search any city worldwide...' }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { history } = useSearchHistory();

  useEffect(() => {
    const debounce = setTimeout(async () => {
      if (query.trim()) {
        setIsLoading(true);
        try {
          const results = await searchCities(query);
          setSuggestions(results);
        } catch (error) {
          console.error('Search error:', error);
          setSuggestions([]);
        } finally {
          setIsLoading(false);
        }
      } else {
        setSuggestions([]);
      }
    }, 300);

    return () => clearTimeout(debounce);
  }, [query]);

  const handleSelect = (city) => {
    setQuery('');
    setSuggestions([]);
    setIsOpen(false);
    if (onSelect) {
      onSelect(city);
    }
  };

  const displaySuggestions = query.trim() ? suggestions : history;

  return (
    <div className="relative w-full max-w-2xl mx-auto mb-10">
      <div className="glass-card flex items-center gap-3 px-5 py-3.5 rounded-lg border-slate-700/50 hover:border-blue-500/50 transition-colors">
        <Search size={20} className="text-slate-400 flex-shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          className="flex-1 bg-transparent outline-none text-base text-slate-200 placeholder:text-slate-500"
        />
        {isLoading && (
          <div className="w-4 h-4 border-2 border-slate-600 border-t-blue-500 rounded-full animate-spin" />
        )}
      </div>

      {isOpen && displaySuggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 z-50 glass-card rounded-lg overflow-hidden max-h-80 overflow-y-auto">
          {!query.trim() && history.length > 0 && (
            <div className="px-4 py-2 border-b border-slate-700/30 flex items-center gap-2 text-slate-400 text-sm bg-slate-800/30">
              <Clock size={14} />
              <span>Recent Searches</span>
            </div>
          )}
          <div className="divide-y divide-slate-700/20">
            {displaySuggestions.map((item, index) => (
              <button
                key={index}
                onClick={() => handleSelect(item.name || item)}
                className="w-full text-left px-4 py-3 hover:bg-slate-800/50 transition-colors duration-150 flex items-start gap-3"
              >
                <MapPin size={16} className="text-blue-400 flex-shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-200">
                    {item.name || item}
                  </p>
                  {(item.state || item.country) && (
                    <p className="text-xs text-slate-500 mt-0.5">
                      {[item.state, item.country].filter(Boolean).join(', ')}
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Click outside to close */}
      {isOpen && (
        <div 
          className="fixed inset-0 -z-10" 
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default SearchBar;
