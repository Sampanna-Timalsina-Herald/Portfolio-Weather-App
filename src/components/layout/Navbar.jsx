'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, MapPin, Heart, BarChart3, Settings, Cloud } from 'lucide-react';
import ThemeToggle from '@/components/ui/ThemeToggle';

const Navbar = ({ onLocationClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Home', icon: Cloud },
    { href: '/favorites', label: 'Favorites', icon: Heart },
    { href: '/compare', label: 'Compare', icon: BarChart3 },
    { href: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card rounded-none border-b border-slate-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <Cloud size={24} className="text-blue-500 transition-transform group-hover:scale-110" />
            <span className="text-lg font-semibold text-white">
              WeatherApp
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-2 text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-md transition-all duration-200 flex items-center gap-2 text-sm font-medium"
                >
                  <Icon size={16} />
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right Side Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={onLocationClick}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-md transition-all duration-200"
              title="Use current location"
            >
              <MapPin size={18} />
            </button>
            <ThemeToggle />
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-md transition-all duration-200"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-slate-700/50 py-3 space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-3 px-3 py-2.5 text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-md transition-all duration-200"
                  onClick={() => setIsOpen(false)}
                >
                  <Icon size={18} />
                  <span className="font-medium text-sm">{link.label}</span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
