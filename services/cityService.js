import { API_CONFIG } from '../config/api';

// City Search Service using OpenWeather Geocoding API
class CityService {
  constructor() {
    this.apiKey = API_CONFIG.OPENWEATHER_API_KEY;
    this.baseUrl = 'https://api.openweathermap.org/geo/1.0';
  }

  // Search cities by name using OpenWeather Geocoding API
  async searchCities(query, limit = 10) {
    try {
      console.log('Searching cities for:', query);
      
      // Use OpenWeather Geocoding API to search for cities
      const response = await fetch(
        `${this.baseUrl}/direct?q=${encodeURIComponent(query)}&limit=${limit}&appid=${this.apiKey}`
      );
      
      if (!response.ok) {
        throw new Error(`City search API error: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('City search results:', data);
      
      // Filter and format the results to focus on Indian cities
      const cities = data
        .filter(city => {
          // Prioritize Indian cities, but include others too
          const isIndian = city.country === 'IN';
          const hasValidName = city.name && city.name.length > 0;
          const hasValidState = city.state && city.state.length > 0;
          return hasValidName && (isIndian || hasValidState);
        })
        .map((city, index) => ({
          id: index + 1,
          name: city.name,
          state: city.state || city.country,
          country: city.country,
          lat: city.lat,
          lon: city.lon
        }))
        .slice(0, limit);
      
      return cities;
    } catch (error) {
      console.error('Error searching cities:', error);
      // Return fallback data if API fails
      return this.getFallbackCities(query);
    }
  }

  // Get popular Indian cities as fallback
  getFallbackCities(query = '') {
    const popularCities = [
      { id: 1, name: 'Mumbai', state: 'Maharashtra', country: 'IN' },
      { id: 2, name: 'Delhi', state: 'Delhi', country: 'IN' },
      { id: 3, name: 'Bangalore', state: 'Karnataka', country: 'IN' },
      { id: 4, name: 'Hyderabad', state: 'Telangana', country: 'IN' },
      { id: 5, name: 'Chennai', state: 'Tamil Nadu', country: 'IN' },
      { id: 6, name: 'Kolkata', state: 'West Bengal', country: 'IN' },
      { id: 7, name: 'Pune', state: 'Maharashtra', country: 'IN' },
      { id: 8, name: 'Ahmedabad', state: 'Gujarat', country: 'IN' },
      { id: 9, name: 'Jaipur', state: 'Rajasthan', country: 'IN' },
      { id: 10, name: 'Surat', state: 'Gujarat', country: 'IN' },
      { id: 13, name: 'Nagpur', state: 'Maharashtra', country: 'IN' },
      { id: 14, name: 'Indore', state: 'Madhya Pradesh', country: 'IN' },
      { id: 15, name: 'Thane', state: 'Maharashtra', country: 'IN' },
      { id: 16, name: 'Bhopal', state: 'Madhya Pradesh', country: 'IN' },
      { id: 17, name: 'Visakhapatnam', state: 'Andhra Pradesh', country: 'IN' },
      { id: 18, name: 'Patna', state: 'Bihar', country: 'IN' },
      { id: 19, name: 'Vadodara', state: 'Gujarat', country: 'IN' },
      { id: 27, name: 'Varanasi', state: 'Uttar Pradesh', country: 'IN' },
      { id: 28, name: 'Srinagar', state: 'Jammu & Kashmir', country: 'IN' },
      { id: 29, name: 'Aurangabad', state: 'Maharashtra', country: 'IN' },
      { id: 30, name: 'Dhanbad', state: 'Jharkhand', country: 'IN' },
      { id: 31, name: 'Amritsar', state: 'Punjab', country: 'IN' },
      { id: 32, name: 'Allahabad', state: 'Uttar Pradesh', country: 'IN' },
      { id: 33, name: 'Ranchi', state: 'Jharkhand', country: 'IN' },
      { id: 34, name: 'Howrah', state: 'West Bengal', country: 'IN' },
      { id: 41, name: 'Raipur', state: 'Chhattisgarh', country: 'IN' },
      { id: 42, name: 'Kota', state: 'Rajasthan', country: 'IN' },
      { id: 43, name: 'Guwahati', state: 'Assam', country: 'IN' },
      { id: 44, name: 'Chandigarh', state: 'Chandigarh', country: 'IN' },
      { id: 45, name: 'Solapur', state: 'Maharashtra', country: 'IN' },
      { id: 46, name: 'Hubli-Dharwad', state: 'Karnataka', country: 'IN' },
  
    ];

    if (!query) {
      return popularCities.slice(0, 10);
    }

    // Filter cities based on search query
    const filteredCities = popularCities.filter(city =>
      city.name.toLowerCase().includes(query.toLowerCase()) ||
      city.state.toLowerCase().includes(query.toLowerCase())
    );

    return filteredCities.slice(0, 10);
  }

  // Get popular cities for initial display
  getPopularCities() {
    return [
      { id: 1, name: 'Mumbai', state: 'Maharashtra', country: 'IN' },
      { id: 2, name: 'Delhi', state: 'Delhi', country: 'IN' },
      { id: 3, name: 'Bangalore', state: 'Karnataka', country: 'IN' },
      { id: 4, name: 'Hyderabad', state: 'Telangana', country: 'IN' },
      { id: 5, name: 'Chennai', state: 'Tamil Nadu', country: 'IN' },
      { id: 6, name: 'Kolkata', state: 'West Bengal', country: 'IN' },
      { id: 7, name: 'Pune', state: 'Maharashtra', country: 'IN' },
      { id: 8, name: 'Ahmedabad', state: 'Gujarat', country: 'IN' },
      { id: 9, name: 'Jaipur', state: 'Rajasthan', country: 'IN' },
      { id: 10, name: 'Surat', state: 'Gujarat', country: 'IN' }
    ];
  }
}

// Create and export a singleton instance
const cityService = new CityService();
export default cityService; 