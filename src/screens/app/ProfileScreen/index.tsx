import React from 'react';
import { Text, View } from 'react-native';

import ScreenContainer from '../../../components/ScreenContainer';
import PrimaryButton from '../../../components/PrimaryButton';
import { styles } from './styles';
import { useProfileLogic } from './logic';

export default function ProfileScreen({ navigation }: any) {
  const { displayUser, initials, goToGoals, handleLogout } = useProfileLogic(navigation);

  return (
    <ScreenContainer>
      <Text style={styles.headerTitle}>Profile</Text>

      <View style={styles.card}>
        <View style={styles.row}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.label}>Logged in as</Text>
            <Text style={styles.username}>{displayUser}</Text>
          </View>
        </View>

       
      </View>

      <View style={styles.actions}>
        <PrimaryButton title="Career Goals" onPress={goToGoals} variant="secondary" />
        <PrimaryButton title="Logout" onPress={handleLogout} variant="danger" />
      </View>
    </ScreenContainer>
  );
}
