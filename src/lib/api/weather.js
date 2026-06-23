import axios from 'axios';

const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const GEO_URL = 'http://api.openweathermap.org/geo/1.0';
const API_KEY = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;

const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

const getFromCache = (key) => {
  if (typeof window === 'undefined') return null;
  const cached = sessionStorage.getItem(key);
  if (!cached) return null;
  const { data, timestamp } = JSON.parse(cached);
  if (Date.now() - timestamp > CACHE_DURATION) {
    sessionStorage.removeItem(key);
    return null;
  }
  return data;
};

const saveToCache = (key, data) => {
  if (typeof window === 'undefined') return;
  sessionStorage.setItem(key, JSON.stringify({ data, timestamp: Date.now() }));
};

const mockWeatherData = {
  current: {
    coord: { lon: 85.3240, lat: 27.7172 },
    weather: [
      {
        id: 801,
        main: 'Clouds',
        description: 'few clouds',
        icon: '02d',
      },
    ],
    main: {
      temp: 24.5,
      feels_like: 23.8,
      temp_min: 20.2,
      temp_max: 28.1,
      pressure: 1013,
      humidity: 65,
    },
    visibility: 10000,
    wind: {
      speed: 4.5,
      deg: 230,
    },
    clouds: { all: 20 },
    sys: {
      type: 2,
      country: 'NP',
      sunrise: 1623398400,
      sunset: 1623445200,
    },
    timezone: 20700,
    id: 1283378,
    name: 'Kathmandu',
    cod: 200,
  },
  forecast: {
    cod: '200',
    message: 0,
    cnt: 40,
    list: Array.from({ length: 40 }, (_, i) => ({
      dt: Math.floor(Date.now() / 1000) + i * 3 * 3600,
      main: {
        temp: 22 + Math.random() * 8,
        temp_min: 20 + Math.random() * 6,
        temp_max: 24 + Math.random() * 8,
        pressure: 1010 + Math.random() * 6,
        humidity: 50 + Math.random() * 40,
      },
      weather: [
        {
          id: Math.random() > 0.7 ? 803 : 801,
          main: Math.random() > 0.7 ? 'Clouds' : 'Clouds',
          description: Math.random() > 0.7 ? 'broken clouds' : 'few clouds',
          icon: Math.random() > 0.7 ? '04d' : '02d',
        },
      ],
      visibility: 10000,
      wind: {
        speed: 3 + Math.random() * 5,
        deg: Math.floor(Math.random() * 360),
      },
      pop: Math.random() * 0.3,
      sys: { pod: 'd' },
      clouds: { all: Math.floor(Math.random() * 60) },
    })),
    city: {
      id: 1283378,
      name: 'Kathmandu',
      coord: { lat: 27.7172, lon: 85.324 },
      country: 'NP',
      timezone: 20700,
    },
  },
  aqi: {
    coord: { lon: 85.3240, lat: 27.7172 },
    list: [
      {
        main: { aqi: 2 },
        components: {
          co: 250.3,
          no: 0.4,
          no2: 25.5,
          o3: 65.2,
          so2: 4.1,
          pm2_5: 25.8,
          pm10: 45.2,
        },
        dt: Math.floor(Date.now() / 1000),
      },
    ],
  },
  alerts: {
    alerts: [
      {
        start: Math.floor(Date.now() / 1000),
        end: Math.floor(Date.now() / 1000) + 86400,
        event: 'High UV Index',
        description: 'UV index is expected to be high. Take appropriate precautions.',
      },
    ],
  },
};

export const getCurrentWeather = async (lat, lon) => {
  const cacheKey = `weather_${lat}_${lon}`;
  const cached = getFromCache(cacheKey);
  if (cached) return cached;

  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        lat,
        lon,
        appid: API_KEY || 'demo',
        units: 'metric',
      },
    });
    saveToCache(cacheKey, response.data);
    return response.data;
  } catch (error) {
    console.error('Weather API Error:', error);
    return mockWeatherData.current;
  }
};

export const getForecast = async (lat, lon) => {
  const cacheKey = `forecast_${lat}_${lon}`;
  const cached = getFromCache(cacheKey);
  if (cached) return cached;

  try {
    const response = await axios.get(`${BASE_URL}/forecast`, {
      params: {
        lat,
        lon,
        appid: API_KEY || 'demo',
        units: 'metric',
      },
    });
    saveToCache(cacheKey, response.data);
    return response.data;
  } catch (error) {
    console.error('Forecast API Error:', error);
    return mockWeatherData.forecast;
  }
};

export const getAQI = async (lat, lon) => {
  const cacheKey = `aqi_${lat}_${lon}`;
  const cached = getFromCache(cacheKey);
  if (cached) return cached;

  try {
    const response = await axios.get(`${BASE_URL}/air_pollution`, {
      params: {
        lat,
        lon,
        appid: API_KEY || 'demo',
      },
    });
    saveToCache(cacheKey, response.data);
    return response.data;
  } catch (error) {
    console.error('AQI API Error:', error);
    return mockWeatherData.aqi;
  }
};

export const getAlerts = async (lat, lon) => {
  const cacheKey = `alerts_${lat}_${lon}`;
  const cached = getFromCache(cacheKey);
  if (cached) return cached;

  try {
    const response = await axios.get(`${BASE_URL}/onecall`, {
      params: {
        lat,
        lon,
        appid: API_KEY || 'demo',
        exclude: 'minutely,hourly,daily,current',
      },
    });
    saveToCache(cacheKey, response.data);
    return response.data;
  } catch (error) {
    console.error('Alerts API Error:', error);
    return mockWeatherData.alerts;
  }
};

export const searchCities = async (query) => {
  try {
    const response = await axios.get(`${GEO_URL}/direct`, {
      params: {
        q: query,
        limit: 5,
        appid: API_KEY || 'demo',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Search API Error:', error);
    // Provide mock search results for common cities
    const mockCities = {
      'london': [{ name: 'London', country: 'GB', state: 'England', lat: 51.5074, lon: -0.1278 }],
      'tokyo': [{ name: 'Tokyo', country: 'JP', lat: 35.6762, lon: 139.6503 }],
      'new york': [{ name: 'New York', country: 'US', state: 'New York', lat: 40.7128, lon: -74.0060 }],
      'paris': [{ name: 'Paris', country: 'FR', lat: 48.8566, lon: 2.3522 }],
      'sydney': [{ name: 'Sydney', country: 'AU', lat: -33.8688, lon: 151.2093 }],
      'dubai': [{ name: 'Dubai', country: 'AE', lat: 25.2048, lon: 55.2708 }],
      'kathmandu': [{ name: 'Kathmandu', country: 'NP', lat: 27.7172, lon: 85.324 }],
      'mumbai': [{ name: 'Mumbai', country: 'IN', lat: 19.0760, lon: 72.8777 }],
      'delhi': [{ name: 'Delhi', country: 'IN', lat: 28.7041, lon: 77.1025 }],
      'bangkok': [{ name: 'Bangkok', country: 'TH', lat: 13.7563, lon: 100.5018 }],
    };
    
    const lowerQuery = query.toLowerCase();
    for (const [key, cities] of Object.entries(mockCities)) {
      if (key.includes(lowerQuery) || lowerQuery.includes(key)) {
        return cities;
      }
    }
    return [];
  }
};

export const getCoordsByCity = async (city) => {
  try {
    const response = await axios.get(`${GEO_URL}/direct`, {
      params: {
        q: city,
        limit: 1,
        appid: API_KEY || 'demo',
      },
    });
    return response.data[0] || null;
  } catch (error) {
    console.error('Coordinates API Error:', error);
    // Provide mock coordinates for common cities
    const mockCityCoords = {
      'london': { name: 'London', country: 'GB', state: 'England', lat: 51.5074, lon: -0.1278 },
      'tokyo': { name: 'Tokyo', country: 'JP', lat: 35.6762, lon: 139.6503 },
      'new york': { name: 'New York', country: 'US', state: 'New York', lat: 40.7128, lon: -74.0060 },
      'paris': { name: 'Paris', country: 'FR', lat: 48.8566, lon: 2.3522 },
      'sydney': { name: 'Sydney', country: 'AU', lat: -33.8688, lon: 151.2093 },
      'dubai': { name: 'Dubai', country: 'AE', lat: 25.2048, lon: 55.2708 },
      'kathmandu': { name: 'Kathmandu', country: 'NP', lat: 27.7172, lon: 85.324 },
      'mumbai': { name: 'Mumbai', country: 'IN', lat: 19.0760, lon: 72.8777 },
      'delhi': { name: 'Delhi', country: 'IN', lat: 28.7041, lon: 77.1025 },
      'bangkok': { name: 'Bangkok', country: 'TH', lat: 13.7563, lon: 100.5018 },
      'current location': { name: 'Current Location', country: 'XX', lat: 27.7172, lon: 85.324 },
    };
    
    const lowerCity = city.toLowerCase();
    return mockCityCoords[lowerCity] || null;
  }
};

export const getNewsArticles = async (query = 'weather') => {
  const cacheKey = 'news_articles';
  const cached = getFromCache(cacheKey);
  if (cached) return cached;

  try {
    const newsApiKey = process.env.NEXT_PUBLIC_NEWS_API_KEY;
    if (!newsApiKey) {
      return {
        articles: [
          {
            source: { id: null, name: 'Demo Source' },
            author: 'Demo Author',
            title: 'Understanding Climate Change and Weather Patterns',
            description: 'Learn about how global warming affects weather systems worldwide.',
            url: '#',
            urlToImage: 'https://via.placeholder.com/400x300?text=Weather+News',
            publishedAt: new Date().toISOString(),
            content: 'Demo content about weather and climate.',
          },
          {
            source: { id: null, name: 'Demo Source' },
            author: 'Demo Author',
            title: 'Extreme Weather Events on the Rise',
            description: 'Scientists report increasing frequency of extreme weather events.',
            url: '#',
            urlToImage: 'https://via.placeholder.com/400x300?text=Extreme+Weather',
            publishedAt: new Date().toISOString(),
            content: 'Demo content about extreme weather.',
          },
          {
            source: { id: null, name: 'Demo Source' },
            author: 'Demo Author',
            title: 'Forecasting Technology Advances',
            description: 'New AI models improve weather prediction accuracy.',
            url: '#',
            urlToImage: 'https://via.placeholder.com/400x300?text=Forecasting',
            publishedAt: new Date().toISOString(),
            content: 'Demo content about forecasting technology.',
          },
        ],
      };
    }

    const response = await axios.get('https://newsapi.org/v2/everything', {
      params: {
        q: `${query} weather`,
        sortBy: 'publishedAt',
        language: 'en',
        pageSize: 6,
        apiKey: newsApiKey,
      },
    });
    saveToCache(cacheKey, response.data);
    return response.data;
  } catch (error) {
    console.error('News API Error:', error);
    return { articles: [] };
  }
};
