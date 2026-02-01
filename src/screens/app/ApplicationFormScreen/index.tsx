import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text } from 'react-native';

import ScreenContainer from '../../../components/ScreenContainer';
import AppInput from '../../../components/AppInput';
import PrimaryButton from '../../../components/PrimaryButton';
import { styles } from './styles';
import { useApplicationFormLogic } from './logic';

export default function ApplicationFormScreen({ route, navigation }: any) {
  const {
    screenTitle,

    company,
    setCompany,
    position,
    setPosition,
    status,
    setStatus,
    deadlineDate,
    setDeadlineDate,
    contactName,
    setContactName,
    contactLink,
    setContactLink,
    notes,
    setNotes,

    canSave,
    handleSave,
  } = useApplicationFormLogic(route, navigation);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
    >
      <ScreenContainer>
        <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>{screenTitle}</Text>

          <AppInput
            label="Company"
            value={company}
            onChangeText={setCompany}
            placeholder="e.g. Google"
          />

          <AppInput
            label="Position"
            value={position}
            onChangeText={setPosition}
            placeholder="e.g. Frontend Intern"
          />

          <AppInput
            label="Status (Applied / Interview / Offer / Rejected)"
            value={status}
            onChangeText={txt => setStatus((txt as any) || 'Applied')}
            placeholder="Applied"
            autoCapitalize="none"
          />

          <AppInput
            label="Deadline Date (YYYY-MM-DD)"
            value={deadlineDate}
            onChangeText={setDeadlineDate}
            placeholder="e.g. 2026-02-15"
            autoCapitalize="none"
          />

          <AppInput
            label="Contact Name"
            value={contactName}
            onChangeText={setContactName}
            placeholder="e.g. Recruiter name"
          />

          <AppInput
            label="Contact Link (LinkedIn / Email / Website)"
            value={contactLink}
            onChangeText={setContactLink}
            placeholder="e.g. https://linkedin.com/in/..."
            autoCapitalize="none"
          />

          <AppInput
            label="Notes (company research)"
            value={notes}
            onChangeText={setNotes}
            placeholder="Write notes about the company, role, requirements..."
            multiline
            style={styles.notesInput}
          />

          <PrimaryButton title="Save" onPress={handleSave} disabled={!canSave} />
        </ScrollView>
      </ScreenContainer>
    </KeyboardAvoidingView>
  );
}
