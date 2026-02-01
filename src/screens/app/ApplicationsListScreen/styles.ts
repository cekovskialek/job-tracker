import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 12,
  },

  /* ✅ spacing меѓу Add/Profile/Goals */
  actions: {
    gap: 10,
    marginBottom: 14,
  },

  /* ✅ FlatList scroll spacing */
  list: {
    paddingTop: 4,
    paddingBottom: 24,
  },

  sectionTitle: {
    marginTop: 8,
    marginBottom: 8,
    fontSize: 14,
    fontWeight: '800',
    color: '#111827',
  },

  sectionHint: {
    fontSize: 12,
    color: '#667085',
    marginBottom: 8,
  },

  emptyText: {
    marginTop: 12,
    fontSize: 14,
    color: '#475467',
  },

  card: {
    borderWidth: 1,
    borderColor: '#D0D5DD',
    padding: 12,
    borderRadius: 12,
    marginBottom: 10, // ✅ подобро за FlatList
    backgroundColor: '#FFFFFF',
  },

  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },

  company: {
    fontWeight: '800',
    fontSize: 15,
    color: '#111827',
    flex: 1,
    paddingRight: 8,
  },

  meta: {
    fontSize: 13,
    color: '#475467',
    marginTop: 2,
  },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },

  badgeNeutral: {
    backgroundColor: '#F2F4F7',
    borderColor: '#D0D5DD',
  },
  badgeNeutralText: {
    color: '#344054',
  },

  badgeWarning: {
    backgroundColor: '#FFFAEB',
    borderColor: '#FEDF89',
  },
  badgeWarningText: {
    color: '#B54708',
  },

  badgeDanger: {
    backgroundColor: '#FEF3F2',
    borderColor: '#FECDCA',
  },
  badgeDangerText: {
    color: '#B42318',
  },
});
