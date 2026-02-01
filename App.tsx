import React from 'react';
import { NavigationContainer } from '@react-navigation/native';

import RootNavigator from './src/navigation/RootNavigator';
import { AuthProvider } from './src/store/AuthContext';
import { ApplicationsProvider } from './src/store/ApplicationsContext';
import { GoalsProvider } from './src/store/GoalsContext';

export default function App() {
  return (
    <AuthProvider>
      <ApplicationsProvider>
        <GoalsProvider>
          <NavigationContainer>
            <RootNavigator />
          </NavigationContainer>
        </GoalsProvider>
      </ApplicationsProvider>
    </AuthProvider>
  );
}
