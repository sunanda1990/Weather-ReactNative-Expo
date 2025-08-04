import { API_CONFIG } from '../config/api';

// OpenWeather API Configuration
const API_KEY = API_CONFIG.OPENWEATHER_API_KEY;
const BASE_URL = API_CONFIG.OPENWEATHER_BASE_URL;

// Weather Service Class
class WeatherService {
  constructor() {
    this.apiKey = API_KEY;
    this.baseUrl = BASE_URL;
  }

  // Get current weather by city name
  async getCurrentWeather(cityName, stateName = '') {
    try {
      // Use "India" as the country for better API compatibility
      const query = `${cityName},India`;
      console.log('Fetching weather for:', query);
      const response = await fetch(
        `${this.baseUrl}/weather?q=${query}&appid=${this.apiKey}&units=metric`
      );
      
      if (!response.ok) {
        throw new Error(`Weather API error: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('Weather data received:', data);
      return this.formatWeatherData(data, stateName);
    } catch (error) {
      console.error('Error fetching weather data:', error);
      // Return fallback data if API fails
      return this.getFallbackWeatherData(cityName, stateName);
    }
  }

  // Get current weather by coordinates
  async getWeatherByCoordinates(lat, lon) {
    try {
      const response = await fetch(
        `${this.baseUrl}/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`
      );
      
      if (!response.ok) {
        throw new Error(`Weather API error: ${response.status}`);
      }
      
      const data = await response.json();
      return this.formatWeatherData(data);
    } catch (error) {
      console.error('Error fetching weather data:', error);
      return null;
    }
  }

  // Get 5-day forecast
  async getForecast(cityName, stateName = '') {
    try {
      const query = stateName ? `${cityName},${stateName}` : cityName;
      const response = await fetch(
        `${this.baseUrl}/forecast?q=${query}&appid=${this.apiKey}&units=metric`
      );
      
      if (!response.ok) {
        throw new Error(`Weather API error: ${response.status}`);
      }
      
      const data = await response.json();
      return this.formatForecastData(data);
    } catch (error) {
      console.error('Error fetching forecast data:', error);
      return [];
    }
  }

  // Format weather data from API response
  formatWeatherData(data, originalState = '') {
    const weatherType = this.mapWeatherCondition(data.weather[0].main, data.weather[0].description);
    
    return {
      id: Date.now(),
      name: data.name,
      state: originalState || data.sys.country, // Use original state if provided
      temperature: Math.round(data.main.temp),
      weatherType: weatherType,
      precipitation: data.rain ? Math.round(data.rain['1h'] || 0) : 0,
      humidity: data.main.humidity,
      minTemp: Math.round(data.main.temp_min),
      maxTemp: Math.round(data.main.temp_max),
      description: data.weather[0].description,
      windSpeed: data.wind.speed,
      pressure: data.main.pressure,
      visibility: data.visibility,
      sunrise: data.sys.sunrise,
      sunset: data.sys.sunset,
      icon: data.weather[0].icon
    };
  }

  // Format forecast data
  formatForecastData(data) {
    return data.list.map(item => ({
      date: new Date(item.dt * 1000),
      temperature: Math.round(item.main.temp),
      weatherType: this.mapWeatherCondition(item.weather[0].main, item.weather[0].description),
      description: item.weather[0].description,
      humidity: item.main.humidity,
      precipitation: item.rain ? Math.round(item.rain['3h'] || 0) : 0,
      icon: item.weather[0].icon
    }));
  }

  // Map OpenWeather conditions to our weather types
  mapWeatherCondition(main, description) {
    const condition = main.toLowerCase();
    const desc = description.toLowerCase();
    
    if (condition.includes('thunderstorm')) return 'thunderstorm';
    if (condition.includes('drizzle') || condition.includes('rain')) return 'rainy';
    if (condition.includes('snow')) return 'snowy';
    if (condition.includes('mist') || condition.includes('fog') || condition.includes('smoke')) return 'foggy';
    if (condition.includes('haze') || condition.includes('dust') || condition.includes('sand')) return 'hazy';
    if (condition.includes('ash') || condition.includes('squall') || condition.includes('tornado')) return 'stormy';
    if (condition.includes('clear')) return 'sunny';
    if (condition.includes('clouds')) {
      if (desc.includes('few') || desc.includes('scattered')) return 'partly-cloudy';
      return 'cloudy';
    }
    
    return 'sunny'; // default
  }

  // Get fallback weather data when API fails
  getFallbackWeatherData(cityName, stateName) {
    const weatherPatterns = {
      'Karnataka': { baseTemp: 28, humidity: 70, precipitation: 20 },
      'Maharashtra': { baseTemp: 30, humidity: 65, precipitation: 15 },
      'Goa': { baseTemp: 29, humidity: 80, precipitation: 40 },
      'West Bengal': { baseTemp: 29, humidity: 75, precipitation: 30 },
      'Tamil Nadu': { baseTemp: 31, humidity: 68, precipitation: 25 },
      'Telangana': { baseTemp: 32, humidity: 60, precipitation: 15 },
      'Delhi': { baseTemp: 33, humidity: 55, precipitation: 5 },
      'Gujarat': { baseTemp: 34, humidity: 58, precipitation: 8 },
      'Rajasthan': { baseTemp: 35, humidity: 45, precipitation: 5 }
    };

    const pattern = weatherPatterns[stateName] || weatherPatterns['Karnataka'];
    const tempVariation = Math.floor(Math.random() * 8) - 4;
    const humidityVariation = Math.floor(Math.random() * 20) - 10;
    const precipitationVariation = Math.floor(Math.random() * 30) - 15;

    const temperature = Math.max(15, Math.min(40, pattern.baseTemp + tempVariation));
    const humidity = Math.max(30, Math.min(95, pattern.humidity + humidityVariation));
    const precipitation = Math.max(0, Math.min(100, pattern.precipitation + precipitationVariation));
    
    const weatherType = precipitation > 50 ? 'thunderstorm' : 
                       precipitation > 30 ? 'rainy' :
                       precipitation > 10 ? 'partly-cloudy' :
                       humidity > 80 ? 'cloudy' : 'sunny';

    return {
      id: Date.now(),
      name: cityName,
      state: stateName,
      temperature: temperature,
      weatherType: weatherType,
      precipitation: precipitation,
      humidity: humidity,
      minTemp: Math.max(10, Math.min(35, temperature - 5)),
      maxTemp: Math.max(20, Math.min(45, temperature + 5)),
      description: this.getWeatherDescription(weatherType),
      windSpeed: Math.floor(Math.random() * 20) + 5,
      pressure: Math.floor(Math.random() * 50) + 1000,
      visibility: Math.floor(Math.random() * 5000) + 5000,
      sunrise: Date.now(),
      sunset: Date.now(),
      icon: '01d'
    };
  }

  // Get weather description
  getWeatherDescription(weatherType) {
    switch (weatherType) {
      case 'sunny':
        return 'Clear Sky';
      case 'cloudy':
        return 'Overcast Clouds';
      case 'rainy':
        return 'Light Rain';
      case 'thunderstorm':
        return 'Thunderstorm';
      case 'partly-cloudy':
        return 'Partly Cloudy';
      case 'foggy':
        return 'Mist';
      case 'hazy':
        return 'Haze';
      case 'stormy':
        return 'Storm';
      case 'snowy':
        return 'Snow';
      default:
        return 'Clear Sky';
    }
  }

  // Get current location weather
  async getCurrentLocationWeather() {
    try {
      const position = await this.getCurrentPosition();
      return await this.getWeatherByCoordinates(position.coords.latitude, position.coords.longitude);
    } catch (error) {
      console.error('Error getting current location weather:', error);
      return null;
    }
  }

  // Get current position
  getCurrentPosition() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported'));
        return;
      }

      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
      });
    });
  }
}

// Create and export a singleton instance
const weatherService = new WeatherService();
export default weatherService; 