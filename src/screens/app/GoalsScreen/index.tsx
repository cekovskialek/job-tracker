import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  View,
  Text,
  FlatList,
} from 'react-native';

import ScreenContainer from '../../../components/ScreenContainer';
import AppInput from '../../../components/AppInput';
import PrimaryButton from '../../../components/PrimaryButton';
import { styles } from './styles';
import { useGoalsLogic } from './logic';

export default function GoalsScreen() {
  const {
    goals,
    title,
    target,
    setTitle,
    setTarget,
    canAdd,
    handleAdd,
    increment,
    decrement,
    deleteGoal,
  } = useGoalsLogic();

  const Header = (
    <>
      <Text style={styles.title}>Career Goals</Text>

      <View style={styles.headerCard}>
        <Text style={styles.headerCardTitle}>Add a Goal</Text>

        <View style={styles.fieldGroup}>
          <AppInput
            label="Goal title"
            value={title}
            onChangeText={setTitle}
            placeholder="Goal title (e.g. Apply to 20 jobs)"
          />

          <AppInput
            label="Target number"
            value={target}
            onChangeText={setTarget}
            placeholder="Target number (e.g. 20)"
            keyboardType="numeric"
          />

          <PrimaryButton
            title="Add Goal"
            onPress={handleAdd}
            disabled={!canAdd}
          />
        </View>
      </View>

      {goals.length === 0 ? (
        <Text style={styles.emptyText}>No goals yet. Add your first goal above 👆</Text>
      ) : null}
    </>
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScreenContainer>
        <FlatList
          data={goals}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={Header}
          contentContainerStyle={styles.listContent}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => (
            <View style={styles.goalCard}>
              <Text style={styles.goalTitle}>{item.title}</Text>
              <Text style={styles.goalMeta}>
                Progress: {item.progress} / {item.target}
              </Text>

              <View style={styles.row}>
                <View style={styles.half}>
                  <PrimaryButton
                    title="−"
                    onPress={() => decrement(item.id)}
                    variant="secondary"
                  />
                </View>
                <View style={styles.half}>
                  <PrimaryButton
                    title="+"
                    onPress={() => increment(item.id)}
                  />
                </View>
              </View>

              <View style={styles.dangerRow}>
                <PrimaryButton
                  title="Delete Goal"
                  onPress={() => deleteGoal(item.id)}
                  variant="danger"
                />
              </View>
            </View>
          )}
          // Perf tweaks (optional but nice)
          initialNumToRender={10}
          windowSize={7}
          removeClippedSubviews
        />
      </ScreenContainer>
    </KeyboardAvoidingView>
  );
}
