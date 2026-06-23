import React from 'react';
import { ThemeProvider } from '@/context/ThemeContext';
import './globals.css';

export const metadata = {
  title: 'WeatherPro - Professional Weather Intelligence',
  description: 'Real-time weather forecasts, air quality monitoring, and meteorological data powered by advanced atmospheric models. Get accurate weather intelligence for any location worldwide.',
  keywords: 'weather forecast, real-time weather, air quality, meteorological data, weather intelligence, climate data',
  authors: [{ name: 'WeatherPro' }],
  openGraph: {
    title: 'WeatherPro - Professional Weather Intelligence',
    description: 'Real-time weather forecasts and air quality monitoring powered by advanced atmospheric models.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#3b82f6" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⛅</text></svg>" />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
