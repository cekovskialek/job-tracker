import React from 'react';
import { Text, View } from 'react-native';

import ScreenContainer from '../../../components/ScreenContainer';
import AppInput from '../../../components/AppInput';
import PrimaryButton from '../../../components/PrimaryButton';
import { styles } from './styles';
import { useLoginLogic } from './logic';

export default function LoginScreen({ navigation }: any) {
  const {
    username,
    setUsername,
    password,
    setPassword,
    error,
    loading,
    canLogin,
    handleLogin,
    goToRegister,
  } = useLoginLogic(navigation);

  return (
    <ScreenContainer>
      <View style={styles.center}>
        <Text style={styles.title}>Login</Text>
        <Text style={styles.subtitle}>Sign in to access your applications & goals.</Text>

        <View style={styles.card}>
          {!!error && <Text style={styles.error}>{error}</Text>}

          <AppInput
            label="Username"
            value={username}
            onChangeText={setUsername}
            placeholder="Username"
            autoCapitalize="none"
          />

          <AppInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Password"
            secureTextEntry
          />

          <View style={styles.actions}>
            <PrimaryButton
              title={loading ? 'Logging in...' : 'Login'}
              onPress={handleLogin}
              disabled={!canLogin || loading}
            />
            <PrimaryButton
              title="Go to Register"
              onPress={goToRegister}
              variant="secondary"
            />
          </View>
        </View>
      </View>
    </ScreenContainer>
  );
}
