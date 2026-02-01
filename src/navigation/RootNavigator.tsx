import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useAuth } from '../store/AuthContext';

import AuthStack from './AuthStack';
import AppStack from './AppStack';

export default function RootNavigator() {
  const { isLoggedIn, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return isLoggedIn ? <AppStack /> : <AuthStack />;
}
