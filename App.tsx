import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import CameraScreen from './src/screens/CameraScreen';
import LocationScreen from './src/screens/LocationScreen';
import SensorsScreen from './src/screens/SensorsScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="auto" />
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ color, size }) => {
              const icons: Record<string, keyof typeof Ionicons.glyphMap> = {
                Camera: 'camera',
                Location: 'location',
                Sensors: 'radio',
              };
              return <Ionicons name={icons[route.name]} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#1565C0',
            tabBarInactiveTintColor: '#9E9E9E',
            headerStyle: { backgroundColor: '#1565C0' },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: '700' },
          })}>
          <Tab.Screen
            name="Camera"
            component={CameraScreen}
            options={{ title: 'Camera' }}
          />
          <Tab.Screen
            name="Location"
            component={LocationScreen}
            options={{ title: 'Location' }}
          />
          <Tab.Screen
            name="Sensors"
            component={SensorsScreen}
            options={{ title: 'Sensors' }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
