import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import SearchPage from './SearchPage';
import FavoritesPage from './FavoritesPage';
import RecentSearchPage from './RecentSearchPage';
import NavigationDrawer from './NavigationDrawer';
import weatherService from '../services/weatherService';

const HomeScreen = () => {
  const [isCelsius, setIsCelsius] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isRecentSearchOpen, setIsRecentSearchOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState({ name: 'Udupi', state: 'Karnataka' });
  const [currentDate, setCurrentDate] = useState('');
  const [currentTime, setCurrentTime] = useState('');
  const [favorites, setFavorites] = useState([]);

  const formatDate = (date) => {
    const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    
    const day = days[date.getDay()];
    const dateNum = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    
    return `${day}, ${dateNum} ${month} ${year}`;
  };

  const formatTime = (date) => {
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    
    hours = hours % 12;
    hours = hours ? hours : 12; 
    
    const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;
    
    return `${hours}:${formattedMinutes} ${ampm}`;
  };

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      setCurrentDate(formatDate(now));
      setCurrentTime(formatTime(now));
    };

    updateDateTime();

    const interval = setInterval(updateDateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  // Update isFavorite state when selectedCity changes
  useEffect(() => {
    const isCityInFavorites = favorites.some(fav => 
      fav.name === selectedCity.name && fav.state === selectedCity.state
    );
    setIsFavorite(isCityInFavorites);
  }, [selectedCity, favorites]);

  useEffect(() => {
    const fetchDefaultCityWeather = async () => {
      try {
        console.log('Fetching weather data for Udupi from API...');
        const weatherData = await weatherService.getCurrentWeather(selectedCity.name, selectedCity.state);
        
        if (weatherData) {
          console.log('Weather data received for Udupi:', weatherData);
          setSelectedCity(prev => ({
            ...prev,
            temperature: weatherData.temperature,
            weatherType: weatherData.weatherType,
            precipitation: weatherData.precipitation,
            humidity: weatherData.humidity,
            minTemp: weatherData.minTemp,
            maxTemp: weatherData.maxTemp,
            description: weatherData.description,
            windSpeed: weatherData.windSpeed,
            pressure: weatherData.pressure,
            visibility: weatherData.visibility,
            sunrise: weatherData.sunrise,
            sunset: weatherData.sunset,
            icon: weatherData.icon
          }));
        }
      } catch (error) {
        console.error('Error fetching weather data for Udupi:', error);
        // Fallback to generated data if API fails
        const getWeatherData = (cityName, stateName) => {
          const weatherPatterns = {
            'Karnataka': { baseTemp: 28, humidity: 70, precipitation: 20 },
            'Maharashtra': { baseTemp: 30, humidity: 65, precipitation: 15 },
            'Goa': { baseTemp: 29, humidity: 80, precipitation: 40 },
            'West Bengal': { baseTemp: 29, humidity: 75, precipitation: 30 },
            'United States': { baseTemp: 22, humidity: 50, precipitation: 10 },
            'Tamil Nadu': { baseTemp: 31, humidity: 68, precipitation: 25 },
            'Telangana': { baseTemp: 32, humidity: 60, precipitation: 15 },
            'Delhi': { baseTemp: 33, humidity: 55, precipitation: 5 },
            'Gujarat': { baseTemp: 34, humidity: 58, precipitation: 8 },
            'Rajasthan': { baseTemp: 35, humidity: 45, precipitation: 5 }
          };

          // const pattern = weatherPatterns[stateName] || weatherPatterns['Karnataka'];
          // const tempVariation = Math.floor(Math.random() * 8) - 4; 
          // const humidityVariation = Math.floor(Math.random() * 20) - 10; 
          // const precipitationVariation = Math.floor(Math.random() * 30) - 15; 

          return {
            temperature: Math.max(15, Math.min(40, pattern.baseTemp + tempVariation)),
            humidity: Math.max(30, Math.min(95, pattern.humidity + humidityVariation)),
            precipitation: Math.max(0, Math.min(100, pattern.precipitation + precipitationVariation)),
            minTemp: Math.max(10, Math.min(35, pattern.baseTemp + tempVariation - 5)),
            maxTemp: Math.max(20, Math.min(45, pattern.baseTemp + tempVariation + 5))
          };
        };

        const weatherData = getWeatherData(selectedCity.name, selectedCity.state);
        const weatherTypes = ['sunny', 'cloudy', 'rainy', 'partly-cloudy', 'thunderstorm', 'night'];
        const weatherType = weatherData.precipitation > 50 ? 'thunderstorm' : 
                           weatherData.precipitation > 30 ? 'rainy' :
                           weatherData.precipitation > 10 ? 'partly-cloudy' :
                           weatherData.humidity > 80 ? 'cloudy' : 'sunny';

        setSelectedCity(prev => ({
          ...prev,
          temperature: weatherData.temperature,
          weatherType: weatherType,
          precipitation: weatherData.precipitation,
          humidity: weatherData.humidity,
          minTemp: weatherData.minTemp,
          maxTemp: weatherData.maxTemp
        }));
      }
    };

    // fetch weather data if the selectedCity doesn't have temperature data yet
    if (!selectedCity.temperature) {
      fetchDefaultCityWeather();
    }
  }, []); 

  const [recentSearches, setRecentSearches] = useState([]);

  const toggleUnit = () => {
    setIsCelsius(!isCelsius);
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  const closeDrawer = () => {
    setIsDrawerOpen(false);
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
  };

  const closeSearch = () => {
    setIsSearchOpen(false);
  };

  const handleCitySelect = (city) => {
    
    if (city.weatherData) {
      setSelectedCity({
        name: city.name,
        state: city.state,
        ...city.weatherData
      });
      addToRecentSearches({
        name: city.name,
        state: city.state,
        ...city.weatherData
      });
    } else {
      // City already has weather data directly (from favorites/recent searches)
      setSelectedCity(city);
      // Don't add to recent searches if it's already there to avoid duplicates
      const isAlreadyInRecent = recentSearches.some(search => 
        search.name === city.name && search.state === city.state
      );
      if (!isAlreadyInRecent) {
        addToRecentSearches(city);
      }
    }
  };

  const toggleFavorites = () => {
    setIsFavoritesOpen(!isFavoritesOpen);
  };

  const closeFavorites = () => {
    setIsFavoritesOpen(false);
  };

  const addToFavorites = () => {
    // Check if city is already in favorites
    const isAlreadyFavorite = favorites.some(fav => 
      fav.name === selectedCity.name && fav.state === selectedCity.state
    );
    
    if (isAlreadyFavorite) {
      // Remove from favorites
      setFavorites(prev => prev.filter(fav => 
        !(fav.name === selectedCity.name && fav.state === selectedCity.state)
      ));
      setIsFavorite(false);
    } else {
      // Add to favorites
      // Get weather data from existing city data or generate new
      const existingCity = [...favorites, ...recentSearches].find(
        city => city.name === selectedCity.name && city.state === selectedCity.state
      );

      const newFavorite = {
        id: Date.now(),
        name: selectedCity.name,
        state: selectedCity.state,
        temperature: existingCity ? existingCity.temperature : 31,
        weatherType: existingCity ? existingCity.weatherType : 'sunny',
        precipitation: existingCity ? existingCity.precipitation : 0,
        humidity: existingCity ? existingCity.humidity : 65,
        minTemp: existingCity ? existingCity.minTemp : 26,
        maxTemp: existingCity ? existingCity.maxTemp : 34
      };
      
      setFavorites(prev => [...prev, newFavorite]);
      setIsFavorite(true);
    }
  };

  const removeFavorite = (id) => {
    setFavorites(prev => {
      const updatedFavorites = prev.filter(fav => fav.id !== id);
      // If the removed favorite is the currently selected city, update isFavorite state
      const removedFavorite = prev.find(fav => fav.id === id);
      if (removedFavorite && 
          removedFavorite.name === selectedCity.name && 
          removedFavorite.state === selectedCity.state) {
        setIsFavorite(false);
      }
      return updatedFavorites;
    });
  };

  const removeAllFavorites = () => {
    setFavorites([]);
  };

  const toggleRecentSearch = () => {
    setIsRecentSearchOpen(!isRecentSearchOpen);
  };

  const closeRecentSearch = () => {
    setIsRecentSearchOpen(false);
  };

  const clearAllRecentSearches = () => {
    setRecentSearches([]);
  };

  const addToRecentSearches = (city) => {
    // Check if the city already has weather data (from API or existing data)
    if (city.temperature !== undefined && city.weatherType !== undefined) {
      // Use the existing weather data from the city object
      const newRecentSearch = {
        id: Date.now(),
        name: city.name,
        state: city.state,
        temperature: city.temperature,
        weatherType: city.weatherType,
        precipitation: city.precipitation || 0,
        humidity: city.humidity || 65,
        minTemp: city.minTemp || (city.temperature - 5),
        maxTemp: city.maxTemp || (city.temperature + 5)
      };
      
      // Remove if already exists and add to beginning
      setRecentSearches(prev => {
        const filtered = prev.filter(item => 
          !(item.name === city.name && item.state === city.state)
        );
        return [newRecentSearch, ...filtered.slice(0, 9)]; // Keep max 10 items
      });
      return;
    }

    // If city doesn't have weather data, generate it (fallback for old data)
    const getWeatherData = (cityName, stateName) => {
      const weatherPatterns = {
        'Karnataka': { baseTemp: 28, humidity: 70, precipitation: 20 },
        'Maharashtra': { baseTemp: 30, humidity: 65, precipitation: 15 },
        'Goa': { baseTemp: 29, humidity: 80, precipitation: 40 },
        'West Bengal': { baseTemp: 29, humidity: 75, precipitation: 30 },
        'United States': { baseTemp: 22, humidity: 50, precipitation: 10 },
        'Tamil Nadu': { baseTemp: 31, humidity: 68, precipitation: 25 },
        'Telangana': { baseTemp: 32, humidity: 60, precipitation: 15 },
        'Delhi': { baseTemp: 33, humidity: 55, precipitation: 5 },
        'Gujarat': { baseTemp: 34, humidity: 58, precipitation: 8 },
        'Rajasthan': { baseTemp: 35, humidity: 45, precipitation: 5 }
      };

      const pattern = weatherPatterns[stateName] || weatherPatterns['Karnataka'];
      const tempVariation = Math.floor(Math.random() * 8) - 4; // 
      const humidityVariation = Math.floor(Math.random() * 20) - 10; 
      const precipitationVariation = Math.floor(Math.random() * 30) - 15; 

      return {
        temperature: Math.max(15, Math.min(40, pattern.baseTemp + tempVariation)),
        humidity: Math.max(30, Math.min(95, pattern.humidity + humidityVariation)),
        precipitation: Math.max(0, Math.min(100, pattern.precipitation + precipitationVariation)),
        minTemp: Math.max(10, Math.min(35, pattern.baseTemp + tempVariation - 5)),
        maxTemp: Math.max(20, Math.min(45, pattern.baseTemp + tempVariation + 5))
      };
    };

    const weatherData = getWeatherData(city.name, city.state);
    const weatherTypes = ['sunny', 'cloudy', 'rainy', 'partly-cloudy', 'thunderstorm', 'night'];
    const weatherType = weatherData.precipitation > 50 ? 'thunderstorm' : 
                       weatherData.precipitation > 30 ? 'rainy' :
                       weatherData.precipitation > 10 ? 'partly-cloudy' :
                       weatherData.humidity > 80 ? 'cloudy' : 'sunny';

    const newRecentSearch = {
      id: Date.now(),
      name: city.name,
      state: city.state,
      temperature: weatherData.temperature,
      weatherType: weatherType,
      precipitation: weatherData.precipitation,
      humidity: weatherData.humidity,
      minTemp: weatherData.minTemp,
      maxTemp: weatherData.maxTemp
    };
    
    // Remove if already exists and add to beginning
    setRecentSearches(prev => {
      const filtered = prev.filter(item => 
        !(item.name === city.name && item.state === city.state)
      );
      return [newRecentSearch, ...filtered.slice(0, 9)]; // Keep max 10 items
    });
  };

  const toggleFavoriteFromRecent = (city) => {
    const isAlreadyFavorite = favorites.some(fav => 
      fav.name === city.name && fav.state === city.state
    );
    
    if (isAlreadyFavorite) {
      // Remove from favorites
      setFavorites(prev => prev.filter(fav => 
        !(fav.name === city.name && fav.state === city.state)
      ));
    } else {
      // Add to favorites
      const newFavorite = {
        id: Date.now(),
        name: city.name,
        state: city.state,
        temperature: city.temperature,
        weatherType: city.weatherType,
        precipitation: city.precipitation,
        humidity: city.humidity,
        minTemp: city.minTemp,
        maxTemp: city.maxTemp
      };
      setFavorites(prev => [...prev, newFavorite]);
    }
  };

  const handleNavigation = (screen) => {
    closeDrawer();
    if (screen === 'favourite') {
      setIsFavoritesOpen(true);
    } else if (screen === 'recent') {
      setIsRecentSearchOpen(true);
    }
    console.log(`Navigating to: ${screen}`);
  };

  if (isSearchOpen) {
    return (
      <SearchPage
        onClose={closeSearch}
        onSelectCity={handleCitySelect}
      />
    );
  }

  if (isFavoritesOpen) {
    return (
      <FavoritesPage
        onClose={closeFavorites}
        favorites={favorites}
        onRemoveFavorite={removeFavorite}
        onRemoveAllFavorites={removeAllFavorites}
        onSelectCity={handleCitySelect}
      />
    );
  }

  if (isRecentSearchOpen) {
    return (
      <RecentSearchPage
        onClose={closeRecentSearch}
        recentSearches={recentSearches}
        onClearAll={clearAllRecentSearches}
        onSelectCity={handleCitySelect}
        onToggleFavorite={toggleFavoriteFromRecent}
        favorites={favorites}
      />
    );
  }

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#6A5ACD', '#4169E1']}
        style={styles.gradientBackground}
      >
        <StatusBar style="light" />
        <SafeAreaView style={styles.safeArea}>
   
          <View style={styles.header}>
            <TouchableOpacity style={styles.menuButton} onPress={toggleDrawer}>
              <Ionicons name="menu" size={24} color="white" />
            </TouchableOpacity>
            <View style={styles.logoContainer}>
              <View style={styles.logoIcon} />
              <Text style={styles.logoText}>WEATHER</Text>
            </View>
            <TouchableOpacity style={styles.searchButton} onPress={toggleSearch}>
              <Ionicons name="search" size={24} color="white" />
            </TouchableOpacity>
          </View>

         
          <View style={styles.dateTimeContainer}>
            <Text style={styles.dateText}>{currentDate}</Text>
            <Text style={styles.timeText}>{currentTime}</Text>
          </View>

          
          <View style={styles.locationContainer}>
            <Text style={styles.locationText}>{selectedCity.name}, {selectedCity.state}</Text>
            <TouchableOpacity style={styles.favoriteButton} onPress={addToFavorites}>
              <Ionicons 
                name={isFavorite ? "heart" : "heart-outline"} 
                size={20} 
                color="white" 
              />
              <Text style={styles.favoriteText}>
                {isFavorite ? "Added to favourite" : "Add to favourite"}
              </Text>
            </TouchableOpacity>
          </View>

          
          <View style={styles.weatherIconContainer}>
            <Ionicons name="sunny" size={120} color="white" />
          </View>

         
          <View style={styles.temperatureContainer}>
            <Text style={styles.temperatureText}>
              {(() => {
                if (selectedCity.temperature !== undefined) {
                  const tempCelsius = selectedCity.temperature;
                  if (isCelsius) {
                    return tempCelsius;
                  } else {
                    return Math.round((tempCelsius * 9/5) + 32);
                  }
                }
                
                const cityData = [...favorites, ...recentSearches].find(
                  city => city.name === selectedCity.name && city.state === selectedCity.state
                );
                const tempCelsius = cityData ? cityData.temperature : 31;
                if (isCelsius) {
                  return tempCelsius;
                } else {
                  return Math.round((tempCelsius * 9/5) + 32);
                }
              })()}
            </Text>
            <View style={styles.toggleContainer}>
              <Text style={styles.toggleLabel}>°C</Text>
              <TouchableOpacity 
                style={[styles.toggleSwitch, isCelsius ? styles.toggleSwitchLeft : styles.toggleSwitchRight]} 
                onPress={() => setIsCelsius(!isCelsius)}
              >
                <View style={[styles.toggleKnob, isCelsius ? styles.toggleKnobLeft : styles.toggleKnobRight]} />
              </TouchableOpacity>
              <Text style={styles.toggleLabel}>°F</Text>
            </View>
          </View>

        
          <Text style={styles.weatherDescription}>
            {(() => {
              if (selectedCity.weatherType !== undefined) {
                switch (selectedCity.weatherType) {
                  case 'sunny':
                    return 'Mostly Sunny';
                  case 'cloudy':
                    return 'Mostly Cloudy';
                  case 'rainy':
                    return 'Rain';
                  case 'thunderstorm':
                    return 'Thunderstorm';
                  case 'night':
                    return 'Clear Night';
                  case 'partly-cloudy':
                    return 'Partly Cloudy';
                  default:
                    return 'Mostly Sunny';
                }
              }
              
              const cityData = [...favorites, ...recentSearches].find(
                city => city.name === selectedCity.name && city.state === selectedCity.state
              );
              if (!cityData) return 'Mostly Sunny';
              
              switch (cityData.weatherType) {
                case 'sunny':
                  return 'Mostly Sunny';
                case 'cloudy':
                  return 'Mostly Cloudy';
                case 'rainy':
                  return 'Rain';
                case 'thunderstorm':
                  return 'Thunderstorm';
                case 'night':
                  return 'Clear Night';
                case 'partly-cloudy':
                  return 'Partly Cloudy';
                default:
                  return 'Mostly Sunny';
              }
            })()}
          </Text>

        
          <View style={styles.weatherDetails}>
            <View style={styles.detailItem}>
              <Ionicons name="thermometer" size={24} color="white" />
              <Text style={styles.detailLabel}>Min - Max</Text>
              <Text style={styles.detailValue}>
                {(() => {
                  if (selectedCity.minTemp !== undefined && selectedCity.maxTemp !== undefined) {
                    const minTemp = selectedCity.minTemp;
                    const maxTemp = selectedCity.maxTemp;
                    
                    if (isCelsius) {
                      return `${minTemp}° - ${maxTemp}°`;
                    } else {
                      const minTempF = Math.round((minTemp * 9/5) + 32);
                      const maxTempF = Math.round((maxTemp * 9/5) + 32);
                      return `${minTempF}° - ${maxTempF}°`;
                    }
                  }
                  
                  const cityData = [...favorites, ...recentSearches].find(
                    city => city.name === selectedCity.name && city.state === selectedCity.state
                  );
                  const minTemp = cityData ? cityData.minTemp : 22;
                  const maxTemp = cityData ? cityData.maxTemp : 34;
                  
                  if (isCelsius) {
                    return `${minTemp}° - ${maxTemp}°`;
                  } else {
                    const minTempF = Math.round((minTemp * 9/5) + 32);
                    const maxTempF = Math.round((maxTemp * 9/5) + 32);
                    return `${minTempF}° - ${maxTempF}°`;
                  }
                })()}
              </Text>
            </View>
            <View style={styles.detailItem}>
              <Ionicons name="rainy" size={24} color="white" />
              <Text style={styles.detailLabel}>Precipitation</Text>
              <Text style={styles.detailValue}>
                {(() => {
                  if (selectedCity.precipitation !== undefined) {
                    return `${selectedCity.precipitation}%`;
                  }
                  
                  const cityData = [...favorites, ...recentSearches].find(
                    city => city.name === selectedCity.name && city.state === selectedCity.state
                  );
                  return cityData ? `${cityData.precipitation}%` : '0%';
                })()}
              </Text>
            </View>
            <View style={styles.detailItem}>
              <Ionicons name="water" size={24} color="white" />
              <Text style={styles.detailLabel}>Humid</Text>
              <Text style={styles.detailValue}>
                {(() => {
                  if (selectedCity.humidity !== undefined) {
                    return `${selectedCity.humidity}%`;
                  }
                  
                  const cityData = [...favorites, ...recentSearches].find(
                    city => city.name === selectedCity.name && city.state === selectedCity.state
                  );
                  return cityData ? `${cityData.humidity}%` : '47%';
                })()}
              </Text>
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>

   
      <NavigationDrawer
        isOpen={isDrawerOpen}
        onClose={closeDrawer}
        onNavigate={handleNavigation}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradientBackground: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  menuButton: {
    padding: 10,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#FFA500',
    marginRight: 8,
  },
  logoText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  searchButton: {
    padding: 10,
  },
  dateTimeContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  dateText: {
    color: '#E0E0E0',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 5,
  },
  timeText: {
    color: '#E0E0E0',
    fontSize: 14,
    textAlign: 'center',
  },
  locationContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  locationText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },
  favoriteButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  favoriteText: {
    color: 'white',
    marginLeft: 5,
    fontSize: 14,
  },
  weatherIconContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  temperatureContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  temperatureText: {
    fontSize: 72,
    fontWeight: 'bold',
    color: 'white',
    marginRight: 20,
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 20,
  },
  toggleLabel: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginHorizontal: 8,
  },
  toggleSwitch: {
    width: 50,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleSwitchLeft: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  toggleSwitchRight: {
    backgroundColor: '#FF4444',
  },
  toggleKnob: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  toggleKnobLeft: {
    alignSelf: 'flex-start',
  },
  toggleKnobRight: {
    alignSelf: 'flex-end',
  },
  weatherDescription: {
    textAlign: 'center',
    fontSize: 18,
    color: 'white',
    marginBottom: 40,
  },
  weatherDetails: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  detailItem: {
    alignItems: 'center',
    flex: 1,
  },
  detailLabel: {
    color: 'white',
    fontSize: 12,
    marginTop: 8,
    marginBottom: 4,
  },
  detailValue: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HomeScreen; 