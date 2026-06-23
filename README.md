# WeatherNow - Real-time Weather Application

A modern, production-ready weather web application built with Next.js 14, Tailwind CSS, and Framer Motion. Get real-time weather forecasts, air quality data, and weather news with beautiful glassmorphism design.

## 🌟 Features

### Core Weather Features
- **Current Weather**: Real-time temperature, humidity, wind speed, visibility, and pressure
- **7-Day Forecast**: Daily weather predictions with min/max temperatures
- **Hourly Forecast**: 24-hour detailed forecast with precipitation probability
- **Air Quality Index (AQI)**: Real-time air pollution data including PM2.5, PM10, and other pollutants
- **Weather Alerts**: Active weather warnings and alerts for your location
- **Weather Charts**: Interactive charts showing temperature, humidity, rain probability, and wind speed trends

### Additional Features
- **Favorites Management**: Save and quickly access your favorite cities
- **Weather Comparison**: Compare weather conditions between two cities side-by-side
- **Search History**: Automatic search history with recent city suggestions
- **Weather News**: Curated weather and climate news articles
- **Responsive Design**: Mobile-first, fully responsive interface
- **Dark/Light Theme**: Switchable theme with persistent storage
- **Unit Conversion**: Switch between Celsius/Fahrenheit and different wind speed units
- **PWA Support**: Install as a progressive web app on any device
- **Offline Support**: Cached data available when offline

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS with custom glassmorphism utilities
- **Animation**: Framer Motion
- **Charts**: Recharts
- **Maps**: Leaflet.js + OpenStreetMap
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **APIs**:
  - OpenWeatherMap (Weather & AQI data)
  - NewsAPI.org (Weather news)
- **Storage**: Browser localStorage only (no backend required)
- **Deployment**: Vercel / Netlify ready

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm/yarn installed
- API keys from:
  - [OpenWeatherMap](https://openweathermap.org/api)
  - [NewsAPI.org](https://newsapi.org)

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd WeatherApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_OPENWEATHER_API_KEY=your_openweathermap_api_key
   NEXT_PUBLIC_NEWS_API_KEY=your_newsapi_key
   ```

   **Getting API Keys:**
   - **OpenWeatherMap**: 
     1. Visit https://openweathermap.org/api
     2. Sign up for a free account
     3. Generate an API key from your dashboard
   
   - **NewsAPI**: 
     1. Visit https://newsapi.org
     2. Sign up for a free account
     3. Copy your API key from the dashboard

4. **Run the development server**
   ```bash
   npm run dev
   ```
   
   Open [http://localhost:3000](http://localhost:3000) in your browser.

5. **Build for production**
   ```bash
   npm run build
   npm start
   ```

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.jsx              # Root layout with theme provider
│   ├── page.jsx                # Home page
│   ├── globals.css             # Global styles and animations
│   ├── favorites/
│   │   └── page.jsx            # Favorites page
│   ├── compare/
│   │   └── page.jsx            # Weather comparison page
│   ├── settings/
│   │   └── page.jsx            # Settings and preferences
│   └── city/
│       └── [city]/
│           └── page.jsx        # Dynamic city details page
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx          # Navigation bar
│   │   └── Footer.jsx          # Footer component
│   ├── weather/
│   │   ├── CurrentWeather.jsx  # Current weather card
│   │   ├── HourlyForecast.jsx  # Hourly forecast
│   │   ├── DailyForecast.jsx   # 7-day forecast
│   │   ├── AQICard.jsx         # Air quality index card
│   │   ├── WeatherAlerts.jsx   # Weather alerts
│   │   └── WeatherCharts.jsx   # Interactive charts
│   ├── search/
│   │   └── SearchBar.jsx       # City search with autocomplete
│   ├── ui/
│   │   ├── GlassCard.jsx       # Reusable glass card
│   │   ├── LoadingSkeleton.jsx # Loading states
│   │   ├── Toast.jsx           # Toast notifications
│   │   └── ThemeToggle.jsx     # Theme switcher
│   ├── favorites/
│   │   └── FavoriteCard.jsx    # Favorite city card
│   ├── compare/
│   │   └── ComparisonTable.jsx # Comparison table
│   └── news/
│       └── NewsCard.jsx        # News article card
├── hooks/
│   ├── useLocalStorage.js      # Local storage hook
│   ├── useGeolocation.js       # Geolocation hook
│   ├── useFavorites.js         # Favorites management
│   ├── useSearchHistory.js     # Search history
│   └── useTheme.js             # Theme management
├── context/
│   └── ThemeContext.jsx        # Theme context provider
└── lib/
    └── api/
        └── weather.js          # Weather API integration
public/
└── manifest.json               # PWA manifest
```

## 🎨 Design System

### Colors
- **Primary**: #4F46E5 (Indigo)
- **Secondary**: #06B6D4 (Cyan)
- **Success**: #10B981 (Emerald)
- **Danger**: #EF4444 (Red)
- **Warning**: #F59E0B (Amber)
- **Dark BG**: #0F172A
- **Light BG**: #F0F9FF

### Typography
- **Heading**: Inter 700, 32px
- **Subheading**: Inter 600, 24px
- **Body**: Inter 400, 16px
- **Caption**: Inter 400, 13px

### Components
- Glass cards with backdrop blur
- Rounded corners: 20px (cards), 12px (buttons)
- Shadows: 0 8px 32px rgba(0,0,0,0.2)
- Smooth animations and transitions

## 🔐 Security

- All API keys are stored in environment variables
- No sensitive data is committed to the repository
- CORS-enabled API calls
- Secure localStorage usage for user preferences only
- No backend authentication required (client-side only)

## 📱 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 15+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your repository
   - Add environment variables:
     - `NEXT_PUBLIC_OPENWEATHER_API_KEY`
     - `NEXT_PUBLIC_NEWS_API_KEY`
   - Deploy

### Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy using Netlify CLI**
   ```bash
   npm install -g netlify-cli
   netlify deploy
   ```

### Self-Hosted

1. **Build for production**
   ```bash
   npm run build
   npm start
   ```

2. **Use PM2 for process management**
   ```bash
   npm install -g pm2
   pm2 start npm --name "WeatherNow" -- start
   ```

## 📖 Usage Guide

### Home Page
- Search for any city using the search bar
- View real-time weather, forecasts, and air quality data
- Use your current location with the location button
- Browse weather news articles

### Favorites
- Add cities to favorites by clicking the heart icon
- Quick access to all your favorite locations
- Remove favorites at any time

### Compare
- Select two cities to compare side-by-side
- View metrics comparison chart
- See temperature, humidity, wind, and pressure differences

### Settings
- Switch between Celsius/Fahrenheit
- Change wind speed units (km/h, mph, m/s)
- Toggle between dark and light themes
- Clear search history or favorites
- View API credits and app information

## 🔧 Troubleshooting

### API Issues
- **Rate limiting**: Free tier has rate limits. Upgrade your API plan if needed.
- **No data**: Check your API keys are correct in `.env.local`
- **CORS errors**: Ensure you're using the correct API endpoints

### Performance
- API responses are cached for 10 minutes
- Enable compression in your hosting provider
- Use CDN for static assets (automatic on Vercel/Netlify)

### Geolocation
- Browser requires HTTPS for geolocation on production
- Users must grant location permission
- Falls back to Kathmandu if geolocation is denied

## 📊 API Rate Limits

| API | Free Tier | Premium |
|-----|-----------|---------|
| OpenWeatherMap | 1,000 calls/day | Unlimited |
| NewsAPI | 100 requests/day | 10,000/day |

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Credits

- **Weather Data**: [OpenWeatherMap](https://openweathermap.org)
- **News Data**: [NewsAPI.org](https://newsapi.org)
- **Maps**: [Leaflet](https://leafletjs.com) + [OpenStreetMap](https://www.openstreetmap.org)
- **Icons**: [Lucide React](https://lucide.dev)
- **Framework**: [Next.js](https://nextjs.org)
- **Styling**: [Tailwind CSS](https://tailwindcss.com)
- **Animation**: [Framer Motion](https://www.framer.com/motion)

## 📝 Changelog

### v1.0.0 (Initial Release)
- Complete weather application with all features
- PWA support
- Dark/Light theme
- Real-time weather data
- Air quality monitoring
- Weather news integration
- Mobile responsive design

## 📞 Support

For issues or questions:
1. Check the [troubleshooting](#-troubleshooting) section
2. Review API documentation:
   - [OpenWeatherMap API Docs](https://openweathermap.org/api)
   - [NewsAPI Documentation](https://newsapi.org/docs)
3. Open an issue on GitHub

---

Made with ❤️ by Copilot
