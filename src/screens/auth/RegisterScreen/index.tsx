import React from 'react';
import { Text, View } from 'react-native';

import ScreenContainer from '../../../components/ScreenContainer';
import AppInput from '../../../components/AppInput';
import PrimaryButton from '../../../components/PrimaryButton';
import { styles } from './styles';
import { useRegisterLogic } from './logic';

export default function RegisterScreen({ navigation }: any) {
  const {
    username,
    setUsername,
    password,
    setPassword,
    error,
    loading,
    usernameOk,
    passwordOk,
    canRegister,
    handleRegister,
    goToLogin,
  } = useRegisterLogic(navigation);

  return (
    <ScreenContainer>
      <View style={styles.center}>
        <Text style={styles.title}>Register</Text>
        <Text style={styles.subtitle}>Create an account to save your progress securely.</Text>

        <View style={styles.card}>
          {!!error && <Text style={styles.error}>{error}</Text>}

          <AppInput
            label="Username"
            value={username}
            onChangeText={setUsername}
            placeholder="Username (min 3 chars)"
            autoCapitalize="none"
            error={!usernameOk && username.length > 0 ? 'Username must be at least 3 characters.' : undefined}
          />

          <AppInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Password (min 4 chars)"
            secureTextEntry
            error={!passwordOk && password.length > 0 ? 'Password must be at least 4 characters.' : undefined}
          />

         

          <View style={styles.actions}>
            <PrimaryButton
              title={loading ? 'Creating...' : 'Create Account'}
              onPress={handleRegister}
              disabled={!canRegister || loading}
            />
            <PrimaryButton
              title="Go to Login"
              onPress={goToLogin}
              variant="secondary"
            />
          </View>
        </View>
      </View>
    </ScreenContainer>
  );
}
