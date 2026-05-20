// 邻遇APP - Main Entry
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { View, Text, StyleSheet } from 'react-native';
import React from 'react';

// Screens
import HomeScreen from './screens/HomeScreen';
import NearbyScreen from './screens/NearbyScreen';
import CommunityScreen from './screens/CommunityScreen';
import TradeScreen from './screens/TradeScreen';
import ProfileScreen from './screens/ProfileScreen';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import SplashScreen from './screens/SplashScreen';

const Tab = createBottomTabNavigator();

// Theme colors
export const COLORS = {
  primary: '#00BFA5',    // 青绿色
  secondary: '#FF8A65',  // 暖橘色
  background: '#F5F5F5',
  white: '#FFFFFF',
  gray: '#9E9E9E',
  darkGray: '#616161',
  text: '#212121',
  lightText: '#757575',
  red: '#F44336',
};

export default function App() {
  const [showSplash, setShowSplash] = React.useState(true);
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);

  React.useEffect(() => {
    // Show splash for 2 seconds
    setTimeout(() => {
      setShowSplash(false);
    }, 2000);
  }, []);

  if (showSplash) {
    return <SplashScreen />;
  }

  if (!isLoggedIn) {
    return <LoginScreen onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let icon = '📍';
            if (route.name === '首页') icon = '🏠';
            else if (route.name === '附近') icon = '📍';
            else if (route.name === '社群') icon = '👥';
            else if (route.name === '易物') icon = '🔄';
            else if (route.name === '我的') icon = '👤';
            return <Text style={{ fontSize: size }}>{icon}</Text>;
          },
          tabBarActiveTintColor: COLORS.primary,
          tabBarInactiveTintColor: COLORS.gray,
          tabBarStyle: styles.tabBar,
          tabBarLabelStyle: styles.tabBarLabel,
          headerShown: false,
        })}
      >
        <Tab.Screen name="首页" component={HomeScreen} />
        <Tab.Screen name="附近" component={NearbyScreen} />
        <Tab.Screen name="社群" component={CommunityScreen} />
        <Tab.Screen name="易物" component={TradeScreen} />
        <Tab.Screen name="我的" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    paddingTop: 5,
    height: 60,
  },
  tabBarLabel: {
    fontSize: 11,
    marginBottom: 5,
  },
});