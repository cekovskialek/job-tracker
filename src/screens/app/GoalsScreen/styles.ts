import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 12,
    color: '#111827',
  },

  headerCard: {
    borderWidth: 1,
    borderColor: '#EAECF0',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    marginBottom: 14,
  },

  headerCardTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 10,
  },

  fieldGroup: {
    gap: 10,
  },

  listContent: {
    paddingBottom: 24,
  },

  emptyText: {
    marginTop: 10,
    fontSize: 14,
    color: '#475467',
  },

  goalCard: {
    borderWidth: 1,
    borderColor: '#EAECF0',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
  },

  goalTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 6,
  },

  goalMeta: {
    fontSize: 13,
    color: '#475467',
    marginBottom: 10,
  },

  row: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },

  half: {
    flex: 1,
  },

  dangerRow: {
    marginTop: 10,
  },
});
