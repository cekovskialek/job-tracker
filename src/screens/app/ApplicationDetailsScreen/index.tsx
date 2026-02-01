import React from 'react';
import { Text, View } from 'react-native';

import ScreenContainer from '../../../components/ScreenContainer';
import PrimaryButton from '../../../components/PrimaryButton';
import { styles } from './styles';
import { useApplicationDetailsLogic } from './logic';

export default function ApplicationDetailsScreen({ route, navigation }: any) {
  const { app, goToInterviewPrep, goToEdit, handleDelete } =
    useApplicationDetailsLogic(route, navigation);

  if (!app) {
    return (
      <View style={styles.notFoundWrap}>
        <Text>Application not found</Text>
      </View>
    );
  }

  return (
    <ScreenContainer>
      <Text style={styles.title}>{app.company}</Text>
      <Text style={styles.value}>{app.position}</Text>
      <Text style={styles.value}>Status: {app.status}</Text>

      <Text style={styles.sectionTitle}>Deadline</Text>
      <Text style={styles.value}>{app.deadlineDate ? app.deadlineDate : '—'}</Text>

      <Text style={styles.sectionTitle}>Contact</Text>
      <Text style={styles.value}>{app.contactName ? app.contactName : '—'}</Text>
      <Text style={styles.value}>{app.contactLink ? app.contactLink : '—'}</Text>

      <Text style={styles.sectionTitle}>Notes</Text>
      <Text style={styles.value}>{app.notes ? app.notes : '—'}</Text>

      <View style={styles.buttons}>
        <PrimaryButton title="Interview Prep" onPress={goToInterviewPrep} />
        <PrimaryButton title="Edit" onPress={goToEdit} variant="secondary" />
        <PrimaryButton title="Delete" onPress={handleDelete} variant="danger" />
      </View>
    </ScreenContainer>
  );
}
