import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, FlatList, TextInput } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const RecentSearchPage = ({ onClose, recentSearches, onClearAll, onSelectCity, onToggleFavorite, favorites }) => {
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [isSearchMode, setIsSearchMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleClearAll = () => {
    setShowConfirmDialog(true);
  };

  const confirmClearAll = () => {
    onClearAll();
    setShowConfirmDialog(false);
  };

  const cancelClearAll = () => {
    setShowConfirmDialog(false);
  };

  const getWeatherIcon = (weatherType) => {
    switch (weatherType) {
      case 'sunny':
        return 'sunny';
      case 'cloudy':
        return 'cloudy';
      case 'rainy':
        return 'rainy';
      case 'thunderstorm':
        return 'thunderstorm';
      case 'night':
        return 'moon';
      case 'partly-cloudy':
        return 'partly-sunny';
      default:
        return 'sunny';
    }
  };

  const getWeatherDescription = (weatherType) => {
    switch (weatherType) {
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
  };

  const isFavorite = (city) => {
    return favorites.some(fav => fav.name === city.name && fav.state === city.state);
  };

  const filteredRecentSearches = recentSearches.filter(search => 
    search.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    search.state.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderRecentItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.recentSearchItem}
      onPress={() => {
        onSelectCity(item);
        onClose();
      }}
    >
      <View style={styles.recentSearchCityInfo}>
        <Text style={styles.recentSearchCityName}>{item.name}, {item.state}</Text>
        <View style={styles.recentSearchWeatherInfo}>
          <Ionicons 
            name={getWeatherIcon(item.weatherType)} 
            size={24} 
            color="white" 
            style={styles.recentSearchWeatherIcon}
          />
          <Text style={styles.recentSearchTemperature}>{item.temperature}°C</Text>
          <Text style={styles.recentSearchDescription}>{getWeatherDescription(item.weatherType)}</Text>
        </View>
      </View>
      <TouchableOpacity 
        style={styles.recentSearchHeartButton}
        onPress={(e) => {
          e.stopPropagation();
          onToggleFavorite(item);
        }}
      >
        <Ionicons 
          name={isFavorite(item) ? "heart" : "heart-outline"} 
          size={24} 
          color={isFavorite(item) ? "#FFD700" : "white"} 
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <LinearGradient
      colors={['#6A5ACD', '#4169E1']}
      style={styles.recentSearchContainer}
    >
      <StatusBar style="light" />
      <SafeAreaView style={styles.recentSearchSafeArea}>
        <View style={styles.recentSearchHeader}>
          <TouchableOpacity style={styles.backButton} onPress={onClose}>
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.recentSearchTitle}>Recent Search</Text>
          <TouchableOpacity 
            style={styles.searchButton} 
            onPress={() => setIsSearchMode(!isSearchMode)}
          >
            <Ionicons name={isSearchMode ? "close" : "search"} size={24} color="white" />
          </TouchableOpacity>
        </View>

        {isSearchMode && (
          <View style={styles.searchInputContainer}>
            <View style={styles.searchInputWrapper}>
              <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search recent searches..."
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
        )}

        {/* Recent Search Count and Clear All */}
        <View style={styles.recentSearchCountContainer}>
          <Text style={styles.recentSearchCountText}>
            {isSearchMode ? `${filteredRecentSearches.length} result${filteredRecentSearches.length !== 1 ? 's' : ''}` : 'You recently searched for'}
          </Text>
          {recentSearches.length > 0 && !isSearchMode && (
            <TouchableOpacity onPress={handleClearAll}>
              <Text style={styles.clearAllText}>Clear All</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Recent Search List */}
        {(isSearchMode ? filteredRecentSearches.length > 0 : recentSearches.length > 0) ? (
          <FlatList
            data={isSearchMode ? filteredRecentSearches : recentSearches}
            renderItem={renderRecentItem}
            keyExtractor={(item) => item.id.toString()}
            style={styles.recentSearchList}
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <View style={styles.recentSearchEmptyStateContainer}>
            <View style={styles.recentSearchEmptyStateIcon}>
              <Text style={styles.recentSearchEmptyStateEmoji}>{isSearchMode ? '🔍' : '🔍'}</Text>
              <View style={styles.recentSearchEmptyStateClouds}>
                <Text style={styles.recentSearchEmptyStateCloud}>☁️</Text>
                <Text style={styles.recentSearchEmptyStateCloud}>☁️</Text>
              </View>
            </View>
            <Text style={styles.recentSearchEmptyStateText}>
              {isSearchMode ? 'No recent searches found' : 'No Recent Searches'}
            </Text>
            <Text style={styles.recentSearchEmptyStateSubtext}>
              {isSearchMode ? 'Try a different search term' : 'Your recent searches will appear here'}
            </Text>
          </View>
        )}
      </SafeAreaView>

      {/* Confirmation Dialog */}
      {showConfirmDialog && (
        <View style={styles.confirmationOverlay}>
          <View style={styles.confirmationDialog}>
            <Text style={styles.confirmationText}>
              Are you sure want to clear all recent searches?
            </Text>
            <View style={styles.confirmationButtons}>
              <TouchableOpacity 
                style={styles.confirmationButton} 
                onPress={cancelClearAll}
              >
                <Text style={styles.confirmationButtonText}>NO</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.confirmationButton} 
                onPress={confirmClearAll}
              >
                <Text style={styles.confirmationButtonText}>YES</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  recentSearchContainer: {
    flex: 1,
  },
  recentSearchSafeArea: {
    flex: 1,
  },
  recentSearchHeader: {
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
  recentSearchTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  searchButton: {
    padding: 10,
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
  recentSearchCountContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  recentSearchCountText: {
    fontSize: 16,
    color: '#E0E0E0',
  },
  clearAllText: {
    fontSize: 16,
    color: 'white',
    fontWeight: '500',
  },
  recentSearchList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  recentSearchItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.2)',
  },
  recentSearchCityInfo: {
    flex: 1,
  },
  recentSearchCityName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 8,
  },
  recentSearchWeatherInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  recentSearchWeatherIcon: {
    marginRight: 10,
  },
  recentSearchTemperature: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
    marginRight: 10,
  },
  recentSearchDescription: {
    fontSize: 14,
    color: 'white',
  },
  recentSearchHeartButton: {
    padding: 5,
  },
  recentSearchEmptyStateContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  recentSearchEmptyStateIcon: {
    alignItems: 'center',
    marginBottom: 20,
  },
  recentSearchEmptyStateEmoji: {
    fontSize: 80,
    marginBottom: 10,
  },
  recentSearchEmptyStateClouds: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 100,
  },
  recentSearchEmptyStateCloud: {
    fontSize: 30,
  },
  recentSearchEmptyStateText: {
    fontSize: 18,
    color: 'white',
    textAlign: 'center',
    marginBottom: 10,
  },
  recentSearchEmptyStateSubtext: {
    fontSize: 14,
    color: '#E0E0E0',
    textAlign: 'center',
  },
  confirmationOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  confirmationDialog: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    marginHorizontal: 40,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  confirmationText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
  },
  confirmationButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  confirmationButton: {
    flex: 1,
    paddingVertical: 10,
    marginHorizontal: 5,
  },
  confirmationButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6A5ACD',
    textAlign: 'center',
  },
});

export default RecentSearchPage; 