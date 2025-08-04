import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, TextInput, FlatList, ScrollView, ActivityIndicator } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import weatherService from '../services/weatherService';
import cityService from '../services/cityService';

// Popular cities for initial display
const popularCities = cityService.getPopularCities();

const SearchPage = ({ onClose, onSelectCity }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredCities, setFilteredCities] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [loading, setLoading] = useState(false);
  const [weatherData, setWeatherData] = useState({});

  useEffect(() => {
    const searchCities = async () => {
      if (searchQuery.trim() === '') {
        setFilteredCities([]);
      } else {
        try {
          const cities = await cityService.searchCities(searchQuery, 10);
          setFilteredCities(cities);
        } catch (error) {
          console.error('Error searching cities:', error);
          setFilteredCities([]);
        }
      }
    };

    const timeoutId = setTimeout(searchCities, 300);
    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  const handleCitySelect = async (city) => {
    setLoading(true);
    const cityString = `${city.name}, ${city.state}`;
    
    try {
      // Fetch real weather data from OpenWeather API
      const weatherInfo = await weatherService.getCurrentWeather(city.name, city.state);
      
      if (!recentSearches.includes(cityString)) {
        setRecentSearches(prev => [cityString, ...prev.slice(0, 4)]);
      }
      
      onSelectCity({ ...city, weatherData: weatherInfo });
      onClose();
    } catch (error) {
      console.error('Error fetching weather data:', error);
      if (!recentSearches.includes(cityString)) {
        setRecentSearches(prev => [cityString, ...prev.slice(0, 4)]);
      }
      onSelectCity(city);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  const handleRecentSelect = async (cityString) => {
    setLoading(true);
    const [cityName, stateName] = cityString.split(', ');
    const city = popularCities.find(c => c.name === cityName && c.state === stateName);
    
    if (city) {
      try {
        const weatherInfo = await weatherService.getCurrentWeather(city.name, city.state);
        
        onSelectCity({ ...city, weatherData: weatherInfo });
        onClose();
      } catch (error) {
        console.error('Error fetching weather data:', error);
        onSelectCity(city);
        onClose();
      } finally {
        setLoading(false);
      }
    }
  };

  const renderCityItem = ({ item }) => (
    <TouchableOpacity
      style={styles.cityItem}
      onPress={() => handleCitySelect(item)}
      disabled={loading}
    >
      <View style={styles.cityInfo}>
        <Text style={styles.cityName}>{item.name}</Text>
        <Text style={styles.cityState}>{item.state}</Text>
      </View>
      {loading ? (
        <ActivityIndicator size="small" color="#666" />
      ) : (
        <Ionicons name="location" size={20} color="#666" />
      )}
    </TouchableOpacity>
  );

  const renderRecentItem = ({ item }) => (
    <TouchableOpacity
      style={styles.recentItem}
      onPress={() => handleRecentSelect(item)}
      disabled={loading}
    >
      {loading ? (
        <ActivityIndicator size="small" color="#666" />
      ) : (
        <Ionicons name="time" size={16} color="#666" />
      )}
      <Text style={styles.recentText}>{item}</Text>
    </TouchableOpacity>
  );

  return (
    <LinearGradient
      colors={['#6A5ACD', '#4169E1']}
      style={styles.searchContainer}
    >
      <StatusBar style="light" />
      <SafeAreaView style={styles.searchSafeArea}>
       
        <View style={styles.searchHeader}>
          <TouchableOpacity style={styles.backButton} onPress={onClose}>
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.searchTitle}>Search City</Text>
          <View style={styles.placeholder} />
        </View>

   
        <View style={styles.searchInputContainer}>
          <View style={styles.searchInputWrapper}>
            <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search for a city..."
              placeholderTextColor="#999"
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoFocus={true}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={20} color="#666" />
              </TouchableOpacity>
            )}
          </View>
        </View>

  
        <ScrollView style={styles.searchContent} showsVerticalScrollIndicator={false}>
          {/* Recent Searches */}
          {recentSearches.length > 0 && searchQuery.length === 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Recent Searches</Text>
              {recentSearches.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.recentItem}
                  onPress={() => handleRecentSelect(item)}
                >
                  <Ionicons name="time" size={16} color="#666" />
                  <Text style={styles.recentText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

     
          {searchQuery.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                {filteredCities.length > 0 ? 'Search Results' : 'No cities found'}
              </Text>
              {filteredCities.length > 0 && (
                <FlatList
                  data={filteredCities}
                  renderItem={renderCityItem}
                  keyExtractor={(item) => item.id.toString()}
                  scrollEnabled={false}
                />
              )}
            </View>
          )}


          {searchQuery.length === 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Popular Cities</Text>
              {popularCities.map((city) => (
                <TouchableOpacity
                  key={city.id}
                  style={styles.cityItem}
                  onPress={() => handleCitySelect(city)}
                >
                  <View style={styles.cityInfo}>
                    <Text style={styles.cityName}>{city.name}</Text>
                    <Text style={styles.cityState}>{city.state}</Text>
                  </View>
                  <Ionicons name="location" size={20} color="#666" />
                </TouchableOpacity>
              ))}
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  searchContainer: {
    flex: 1,
  },
  searchSafeArea: {
    flex: 1,
  },
  searchHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  backButton: {
    padding: 10,
  },
  searchTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  placeholder: {
    width: 44,
  },
  searchInputContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  searchInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  searchContent: {
    flex: 1,
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 20,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    paddingHorizontal: 20,
  },
  cityItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  cityInfo: {
    flex: 1,
  },
  cityName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  cityState: {
    fontSize: 14,
    color: '#666',
  },
  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  recentText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 10,
  },
});

export default SearchPage; 