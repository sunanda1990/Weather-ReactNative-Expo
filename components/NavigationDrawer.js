import React, { useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Animated, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const NavigationDrawer = ({ isOpen, onClose, onNavigate }) => {
  const slideAnim = new Animated.Value(isOpen ? 0 : -width * 0.7);

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: isOpen ? 0 : -width * 0.7,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [isOpen]);

  return (
    <>
      {isOpen && (
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={onClose}
        />
      )}
      <Animated.View
        style={[
          styles.drawer,
          {
            transform: [{ translateX: slideAnim }],
          },
        ]}
      >
        <View style={styles.drawerContent}>
          <View style={styles.drawerHeader}>
            <View style={styles.drawerLogoContainer}>
              <View style={styles.drawerLogoIcon} />
              <Text style={styles.drawerLogoText}>WEATHER</Text>
            </View>
          </View>
          
          <View style={styles.drawerMenu}>
            <TouchableOpacity 
              style={styles.menuItem}
              onPress={() => onNavigate('home')}
            >
              <Text style={styles.menuItemTextActive}>Home</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.menuItem}
              onPress={() => onNavigate('favourite')}
            >
              <Text style={styles.menuItemText}>Favourite</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.menuItem}
              onPress={() => onNavigate('recent')}
            >
              <Text style={styles.menuItemText}>Recent Search</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>
    </>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 1,
  },
  drawer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: width * 0.7,
    height: '100%',
    backgroundColor: 'white',
    zIndex: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 2,
      height: 0,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  drawerContent: {
    flex: 1,
    paddingTop: 50,
  },
  drawerHeader: {
    paddingHorizontal: 20,
    paddingBottom: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  drawerLogoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  drawerLogoIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#FFA500',
    marginRight: 8,
  },
  drawerLogoText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  drawerMenu: {
    paddingTop: 20,
  },
  menuItem: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  menuItemText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  menuItemTextActive: {
    fontSize: 16,
    color: '#000',
    fontWeight: 'bold',
  },
});

export default NavigationDrawer; 