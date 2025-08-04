import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, FlatList, TextInput } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const FavoritesPage = ({ onClose, favorites, onRemoveFavorite, onRemoveAllFavorites, onSelectCity }) => {
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [isSearchMode, setIsSearchMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleRemoveAll = () => {
    setShowConfirmDialog(true);
  };

  const confirmRemoveAll = () => {
    onRemoveAllFavorites();
    setShowConfirmDialog(false);
  };

  const cancelRemoveAll = () => {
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

  const filteredFavorites = favorites.filter(fav => 
    fav.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    fav.state.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderFavoriteItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.favoriteItem}
      onPress={() => {
        onSelectCity(item);
        onClose();
      }}
    >
      <View style={styles.favoriteCityInfo}>
        <Text style={styles.favoriteCityName}>{item.name}, {item.state}</Text>
        <View style={styles.favoriteWeatherInfo}>
          <Ionicons 
            name={getWeatherIcon(item.weatherType)} 
            size={24} 
            color="white" 
            style={styles.favoriteWeatherIcon}
          />
          <Text style={styles.favoriteTemperature}>{item.temperature}°C</Text>
          <Text style={styles.favoriteDescription}>{getWeatherDescription(item.weatherType)}</Text>
        </View>
      </View>
      <TouchableOpacity 
        style={styles.favoriteHeartButton}
        onPress={(e) => {
          e.stopPropagation();
          onRemoveFavorite(item.id);
        }}
      >
        <Ionicons name="heart" size={24} color="#FFD700" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <LinearGradient
      colors={['#6A5ACD', '#4169E1']}
      style={styles.favoritesContainer}
    >
      <StatusBar style="light" />
      <SafeAreaView style={styles.favoritesSafeArea}>
        <View style={styles.favoritesHeader}>
          <TouchableOpacity style={styles.backButton} onPress={onClose}>
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.favoritesTitle}>Favourite</Text>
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
                placeholder="Search favorites..."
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

        <View style={styles.favoritesCountContainer}>
          <Text style={styles.favoritesCountText}>
            {isSearchMode ? `${filteredFavorites.length} result${filteredFavorites.length !== 1 ? 's' : ''}` : `${favorites.length} City${favorites.length !== 1 ? 's' : ''} added as favourite`}
          </Text>
          {favorites.length > 0 && !isSearchMode && (
            <TouchableOpacity onPress={handleRemoveAll}>
              <Text style={styles.removeAllText}>Remove All</Text>
            </TouchableOpacity>
          )}
        </View>

        {(isSearchMode ? filteredFavorites.length > 0 : favorites.length > 0) ? (
          <FlatList
            data={isSearchMode ? filteredFavorites : favorites}
            renderItem={renderFavoriteItem}
            keyExtractor={(item) => item.id.toString()}
            style={styles.favoritesList}
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <View style={styles.emptyStateContainer}>
            <View style={styles.emptyStateIcon}>
              <Text style={styles.emptyStateEmoji}>{isSearchMode ? '🔍' : '😵'}</Text>
              <View style={styles.emptyStateClouds}>
                <Text style={styles.emptyStateCloud}>☁️</Text>
                <Text style={styles.emptyStateCloud}>☁️</Text>
              </View>
            </View>
            <Text style={styles.emptyStateText}>
              {isSearchMode ? 'No favorites found' : 'No Favourites added'}
            </Text>
          </View>
        )}
      </SafeAreaView>

      {showConfirmDialog && (
        <View style={styles.confirmationOverlay}>
          <View style={styles.confirmationDialog}>
            <Text style={styles.confirmationText}>
              Are you sure want to remove all the favourites?
            </Text>
            <View style={styles.confirmationButtons}>
              <TouchableOpacity 
                style={styles.confirmationButton} 
                onPress={cancelRemoveAll}
              >
                <Text style={styles.confirmationButtonText}>NO</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.confirmationButton} 
                onPress={confirmRemoveAll}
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
  favoritesContainer: {
    flex: 1,
  },
  favoritesSafeArea: {
    flex: 1,
  },
  favoritesHeader: {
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
  favoritesTitle: {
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
  favoritesCountContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  favoritesCountText: {
    fontSize: 16,
    color: '#E0E0E0',
  },
  removeAllText: {
    fontSize: 16,
    color: 'white',
    fontWeight: '500',
  },
  favoritesList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  favoriteItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.2)',
  },
  favoriteCityInfo: {
    flex: 1,
  },
  favoriteCityName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 8,
  },
  favoriteWeatherInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  favoriteWeatherIcon: {
    marginRight: 10,
  },
  favoriteTemperature: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
    marginRight: 10,
  },
  favoriteDescription: {
    fontSize: 14,
    color: 'white',
  },
  favoriteHeartButton: {
    padding: 5,
  },
  emptyStateContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  emptyStateIcon: {
    alignItems: 'center',
    marginBottom: 20,
  },
  emptyStateEmoji: {
    fontSize: 80,
    marginBottom: 10,
  },
  emptyStateClouds: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 100,
  },
  emptyStateCloud: {
    fontSize: 30,
  },
  emptyStateText: {
    fontSize: 18,
    color: 'white',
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

export default FavoritesPage; 