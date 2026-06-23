'use client';

import React from 'react';
import Link from 'next/link';
import { Cloud, Mail, Globe } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: 'Product',
      links: [
        { label: 'Dashboard', href: '/' },
        { label: 'Favorites', href: '/favorites' },
        { label: 'Compare Cities', href: '/compare' },
        { label: 'Settings', href: '/settings' },
      ]
    },
    {
      title: 'Resources',
      links: [
        { label: 'Documentation', href: '#' },
        { label: 'API Status', href: '#' },
        { label: 'Weather Alerts', href: '#' },
        { label: 'Historical Data', href: '#' },
      ]
    },
    {
      title: 'Data Sources',
      links: [
        { label: 'OpenWeatherMap', href: 'https://openweathermap.org', external: true },
        { label: 'Meteorological Data', href: '#' },
        { label: 'Air Quality Index', href: '#' },
      ]
    }
  ];

  return (
    <footer className="mt-20 border-t border-slate-800/50 bg-slate-900/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Cloud size={32} className="text-blue-400" />
              <span className="font-display text-xl font-semibold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                WeatherPro
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-sm">
              Professional weather intelligence platform providing accurate, real-time meteorological data and forecasts powered by advanced atmospheric models.
            </p>
            <div className="flex items-center gap-4">
              <a 
                href="#" 
                className="p-2 text-slate-400 hover:text-blue-400 hover:bg-slate-800/50 rounded-lg transition-all duration-200"
                aria-label="Website"
              >
                <Globe size={20} />
              </a>
              <a 
                href="mailto:contact@weatherpro.com" 
                className="p-2 text-slate-400 hover:text-blue-400 hover:bg-slate-800/50 rounded-lg transition-all duration-200"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {footerLinks.map((column, index) => (
            <div key={index}>
              <h4 className="font-semibold text-slate-200 mb-4 text-sm">{column.title}</h4>
              <ul className="space-y-3">
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-white text-sm transition-colors duration-200"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-slate-400 hover:text-white text-sm transition-colors duration-200"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800/50 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {currentYear} WeatherPro. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm">
            <Link href="#" className="text-slate-500 hover:text-slate-300 transition-colors duration-200">
              Privacy Policy
            </Link>
            <Link href="#" className="text-slate-500 hover:text-slate-300 transition-colors duration-200">
              Terms of Service
            </Link>
            <Link href="#" className="text-slate-500 hover:text-slate-300 transition-colors duration-200">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
