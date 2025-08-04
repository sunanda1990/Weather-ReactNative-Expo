# OpenWeather API Setup Guide

## Getting Started with Real Weather Data

This Weather app now supports real-time weather data from OpenWeather API. Follow these steps to set up the API:

### 1. Get Your API Key

1. Go to [OpenWeather API](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to your account dashboard
4. Copy your API key

### 2. Configure the API Key

**Option 1: Update the config file (Recommended)**
1. Open `config/api.js`
2. Replace `'YOUR_OPENWEATHER_API_KEY_HERE'` with your actual API key
3. Save the file

**Option 2: Update the weather service directly**
1. Open `services/weatherService.js`
2. Replace the API_KEY value with your actual API key
3. Save the file

### 3. API Features

The app now includes:
- **Real-time weather data** for all Indian cities
- **Current temperature, humidity, and precipitation**
- **Weather conditions** (sunny, rainy, cloudy, etc.)
- **Fallback data** if API is unavailable
- **Loading indicators** during API calls

### 4. API Limits

- **Free tier**: 1,000 calls per day
- **Rate limit**: 60 calls per minute
- **Data refresh**: Every time you search for a city

### 5. Supported Features

- Current weather by city name
- Weather by coordinates (for location-based weather)
- 5-day forecast (ready for future implementation)
- Automatic fallback to generated data if API fails

### 6. Testing the Integration

1. Start the app: `npm start`
2. Open the search page
3. Search for any Indian city
4. Select the city to see real weather data
5. Check the console for API call logs

### 7. Troubleshooting

**If you see fallback data:**
- Check your API key is correct
- Verify your internet connection
- Check the console for error messages
- Ensure you haven't exceeded API limits

**If the app crashes:**
- Make sure the API key is properly configured
- Check that all imports are correct
- Restart the development server

### 8. Security Notes

- Never commit your API key to version control
- Consider using environment variables for production
- The free tier is sufficient for development and testing

### 9. Next Steps

Once the API is working, you can:
- Add weather forecasts
- Implement location-based weather
- Add weather alerts
- Include more weather details (UV index, air quality, etc.)

---

**Note**: The app will work with generated weather data even without an API key, but real-time data requires a valid OpenWeather API key. 