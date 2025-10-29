// src/navigation/AppNavigator.js o .jsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack'; // ✅ corregido
import HomeScreen from '../screens/HomeScreen';
import PlayerScreen from '../screens/PlayerScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="Home"
      component={HomeScreen}
      options={{ title: 'Inicio' }}
    />
    <Stack.Screen
      name="Player"
      component={PlayerScreen}
      options={{ title: 'Reproductor' }}
    />
  </Stack.Navigator>
);

export default AppNavigator;
