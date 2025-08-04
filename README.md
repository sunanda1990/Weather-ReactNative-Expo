# Weather App

A beautiful and modern weather application built with React Native and Expo, featuring a gradient UI design inspired by the provided reference images.

## Features

### Loading Screen
- Smooth gradient background (purple to blue)
- Animated weather icon with sun symbol
- "WEATHER" branding text
- 3-second loading animation

### Home Screen
- **Header Navigation**: Menu button, app logo with weather icon, and search functionality
- **Date & Time Display**: Current date and time information
- **Location**: City and state display with favorite functionality
- **Weather Information**: 
  - Large weather icon (sunny)
  - Current temperature (31°C)
  - Temperature unit toggle (Celsius/Fahrenheit)
  - Weather description ("Mostly Sunny")
- **Weather Details**: Min-Max temperature, precipitation, and humidity
- **Interactive Elements**: 
  - Favorite button (heart icon)
  - Temperature unit switcher
  - Menu and search buttons

## Design Features

- **Gradient Background**: Beautiful purple to blue gradient matching the reference design
- **Modern UI**: Clean, minimalist interface with proper spacing and typography
- **Responsive Design**: Optimized for mobile devices
- **Interactive Elements**: Touchable buttons with visual feedback
- **Status Bar**: Light status bar for better contrast

## Installation & Setup

1. **Prerequisites**
   - Node.js (v14 or higher)
   - npm or yarn
   - Expo CLI (`npm install -g @expo/cli`)

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Run the App**
   ```bash
   # For Android
   npm run android
   
   # For iOS (requires macOS)
   npm run ios
   
   # For Web
   npm run web
   
   # Start Expo development server
   npx expo start
   ```

## Dependencies

- `expo`: React Native framework
- `expo-linear-gradient`: For gradient backgrounds
- `expo-status-bar`: Status bar management
- `@expo/vector-icons`: Icon library (Ionicons)

## Project Structure

```
Weather/
├── App.js              # Main application component
├── package.json        # Dependencies and scripts
├── app.json           # Expo configuration
├── assets/            # Static assets
└── README.md          # This file
```

## Customization

### Colors
The app uses a purple-to-blue gradient. You can modify the colors in the `LinearGradient` components:
- Primary gradient: `['#6A5ACD', '#4169E1']`
- Active button color: `#FF4444`
- Sun icon color: `#FFA500`

### Weather Data
Currently, the app displays static weather data. To integrate real weather data:
1. Sign up for a weather API (OpenWeatherMap, WeatherAPI, etc.)
2. Add API calls in the HomeScreen component
3. Update the weather information dynamically

### Icons
The app uses Ionicons from `@expo/vector-icons`. You can change icons by modifying the `name` prop in the `Ionicons` components.

## Future Enhancements

- Real-time weather data integration
- Location-based weather updates
- Weather forecasts for upcoming days
- Multiple location support
- Weather alerts and notifications
- Dark/light theme toggle
- Weather animations based on conditions

## Troubleshooting

If you encounter any issues:

1. **Metro bundler issues**: Clear cache with `npx expo start --clear`
2. **Dependency issues**: Delete `node_modules` and run `npm install`
3. **Build issues**: Ensure you have the latest Expo CLI version

## License

This project is open source and available under the MIT License. 