import React from 'react';
import { Text, View, Switch } from 'react-native';

import ScreenContainer from '../../../components/ScreenContainer';
import AppInput from '../../../components/AppInput';
import PrimaryButton from '../../../components/PrimaryButton';
import { styles } from './styles';
import { useInterviewPrepLogic } from './logic';

export default function InterviewPrepScreen({ route, navigation }: any) {
  const {
    app,

    researchCompany,
    setResearchCompany,
    reviewJobDescription,
    setReviewJobDescription,
    practiceQuestions,
    setPracticeQuestions,

    interviewPrepNotes,
    setInterviewPrepNotes,

    handleSave,
  } = useInterviewPrepLogic(route, navigation);

  if (!app) {
    return (
      <View style={styles.notFoundWrap}>
        <Text>Application not found</Text>
      </View>
    );
  }

  return (
    <ScreenContainer>
      <Text style={styles.title}>Interview Prep</Text>
      <Text style={styles.subtitle}>
        {app.company} — {app.position}
      </Text>

      <View style={styles.row}>
        <Text style={styles.rowText}>Research company</Text>
        <Switch value={researchCompany} onValueChange={setResearchCompany} />
      </View>

      <View style={styles.row}>
        <Text style={styles.rowText}>Review job description</Text>
        <Switch value={reviewJobDescription} onValueChange={setReviewJobDescription} />
      </View>

      <View style={styles.row}>
        <Text style={styles.rowText}>Practice questions</Text>
        <Switch value={practiceQuestions} onValueChange={setPracticeQuestions} />
      </View>

      <AppInput
        label="Prep notes"
        value={interviewPrepNotes}
        onChangeText={setInterviewPrepNotes}
        placeholder="Write interview prep notes..."
        multiline
        style={styles.notesInput}
      />

      <PrimaryButton title="Save" onPress={handleSave} />
    </ScreenContainer>
  );
}
