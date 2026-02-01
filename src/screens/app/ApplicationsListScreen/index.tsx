import React from 'react';
import { View, Text, Pressable, FlatList } from 'react-native';

import ScreenContainer from '../../../components/ScreenContainer';
import PrimaryButton from '../../../components/PrimaryButton';
import { styles } from './styles';
import { useApplicationsListLogic } from './logic';

export default function ApplicationsListScreen({ navigation }: any) {
  const {
    upcoming,
    others,
    goToAdd,
    goToProfile,
    goToGoals,
    openDetails,
    getDeadlineBadge,
  } = useApplicationsListLogic(navigation);

  const renderCard = ({ item }: { item: any }) => {
    const badge = getDeadlineBadge(item._daysLeft);

    const badgeStyle =
      badge.tone === 'danger'
        ? styles.badgeDanger
        : badge.tone === 'warning'
        ? styles.badgeWarning
        : styles.badgeNeutral;

    const badgeTextStyle =
      badge.tone === 'danger'
        ? styles.badgeDangerText
        : badge.tone === 'warning'
        ? styles.badgeWarningText
        : styles.badgeNeutralText;

    return (
      <Pressable onPress={() => openDetails(item.id)}>
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.company} numberOfLines={1}>
              {item.company}
            </Text>

            <View style={[styles.badge, badgeStyle]}>
              <Text style={[styles.badgeText, badgeTextStyle]}>
                {badge.label}
              </Text>
            </View>
          </View>

          <Text style={styles.meta}>{item.position}</Text>
          <Text style={styles.meta}>Status: {item.status}</Text>
          <Text style={styles.meta}>
            Deadline: {item.deadlineDate ? item.deadlineDate : '—'}
          </Text>
        </View>
      </Pressable>
    );
  };

  const ListHeader = () => (
    <>
      <Text style={styles.title}>Applications</Text>

      {/* ✅ GAP BETWEEN BUTTONS */}
      <View style={styles.actions}>
        <PrimaryButton title="Add Application" onPress={goToAdd} />
        <PrimaryButton title="Profile" onPress={goToProfile} variant="secondary" />
        <PrimaryButton title="Career Goals" onPress={goToGoals} variant="secondary" />
      </View>

      {upcoming.length > 0 ? (
        <>
          <Text style={styles.sectionTitle}>Upcoming deadlines</Text>
          <Text style={styles.sectionHint}>Next 14 days (including overdue)</Text>
        </>
      ) : null}
    </>
  );

  const ListFooter = () =>
    others.length > 0 ? (
      <Text style={styles.sectionTitle}></Text>
    ) : null;

  const combinedData = [...upcoming, ...others];

  return (
    <ScreenContainer>
      {combinedData.length === 0 ? (
        <>
          <Text style={styles.title}>Applications</Text>

          <View style={styles.actions}>
            <PrimaryButton title="Add Application" onPress={goToAdd} />
            <PrimaryButton title="Profile" onPress={goToProfile} variant="secondary" />
            <PrimaryButton title="Career Goals" onPress={goToGoals} variant="secondary" />
          </View>

          <Text style={styles.emptyText}>
            No applications yet. Add your first one 👇
          </Text>
        </>
      ) : (
        <FlatList
          data={combinedData}
          keyExtractor={item => item.id}
          renderItem={renderCard}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
          ListHeaderComponent={ListHeader}
          ListFooterComponent={others.length > 0 ? ListFooter : null}
        />
      )}
    </ScreenContainer>
  );
}
