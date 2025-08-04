// API Configuration
export const API_CONFIG = {
  // OpenWeather API Key - Replace with your actual API key
  // Get your free API key from: https://openweathermap.org/api
  OPENWEATHER_API_KEY: 'c4e09408eecee15ecaa1a652381df141',
  
  // Base URLs
  OPENWEATHER_BASE_URL: 'https://api.openweathermap.org/data/2.5',
  
  // API Endpoints
  ENDPOINTS: {
    CURRENT_WEATHER: '/weather',
    FORECAST: '/forecast',
    GEOCODING: '/geo/1.0/direct'
  }
};

// Instructions for getting API key:
// 1. Go to https://openweathermap.org/api
// 2. Sign up for a free account
// 3. Get your API key from your account dashboard
// 4. Replace 'c4e09408eecee15ecaa1a652381df141' with your actual API key
// 5. The free tier allows 1000 calls per day, which is sufficient for testing 