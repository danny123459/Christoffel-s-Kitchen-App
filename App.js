import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { MenuProvider } from './src/context/MenuContext';
import { COLORS } from './src/theme/colors';

// Import Screens
import HomeScreen from './src/screens/HomeScreen';
import ManageMenuScreen from './src/screens/ManageMenuScreen';
import GuestViewScreen from './src/screens/GuestViewScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <MenuProvider>
        <NavigationContainer>
          <Tab.Navigator
            screenOptions={({ route }) => ({
              tabBarIcon: ({ focused, color, size }) => {
                let iconName;
                if (route.name === 'Home') {
                  iconName = focused ? 'home' : 'home-outline';
                } else if (route.name === 'Manage') {
                  iconName = focused ? 'build' : 'build-outline';
                } else if (route.name === 'Guest View') {
                  iconName = focused ? 'restaurant' : 'restaurant-outline';
                }
                return <Ionicons name={iconName} size={size} color={color} />;
              },
              tabBarActiveTintColor: COLORS.primary,
              tabBarInactiveTintColor: COLORS.textLight,
              tabBarStyle: {
                backgroundColor: COLORS.white,
                borderTopColor: '#E0E0E0',
                height: 60,
                paddingBottom: 5,
              },
              headerShown: false, // We use custom headers in each screen
            })}
          >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Manage" component={ManageMenuScreen} />
            <Tab.Screen name="Guest View" component={GuestViewScreen} />
          </Tab.Navigator>
        </NavigationContainer>
      </MenuProvider>
    </SafeAreaProvider>
  );
}