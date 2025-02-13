import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Accueil from './accueil';
import DetailAppartement from './details';

const Stack = createNativeStackNavigator();

export default function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Accueil"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Accueil" component={Accueil} />
        <Stack.Screen name="details" component={DetailAppartement} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
