import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import HomeScreen from '../Screens/Home/HomeScreen';
import WishlistScreen from '../Screens/Wishlist/WishlistScreen';
import NotificationsScreen from '../Screens/Notifications/NotificationsScreen';
import MyProfileScreen from '../Screens/MyProfile/MyProfileScreen';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }: { route: any }) => ({
          headerShown: false,
          tabBarActiveTintColor: '#2b6cb0',
          tabBarInactiveTintColor: '#666',
          tabBarIcon: ({ color, size }: { color: string; size: number }) => {
            let name = 'bell-outline';
            if (route.name === 'Home') name = 'home-outline';
            else if (route.name === 'Wishlist') name = 'heart-outline';
            else if (route.name === 'Notifications') name = 'bell-outline';
            else if (route.name === 'My Profile') name = 'account-outline';
            return <MaterialCommunityIcons name={name} color={color} size={size} />;
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Wishlist" component={WishlistScreen} />
        <Tab.Screen name="Notifications" component={NotificationsScreen} />
        <Tab.Screen name="My Profile" component={MyProfileScreen} />
        
      </Tab.Navigator>
    </NavigationContainer>
  );
}