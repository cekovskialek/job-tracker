import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  headerTitle: {
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 12,
  },

  card: {
    borderWidth: 1,
    borderColor: '#D0D5DD',
    borderRadius: 16,
    padding: 14,
    backgroundColor: '#FFFFFF',
    gap: 10,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#D0D5DD',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F9FAFB',
  },

  avatarText: {
    fontWeight: '900',
    fontSize: 16,
    color: '#101828',
  },

  label: {
    fontSize: 12,
    color: '#475467',
  },

  username: {
    fontSize: 16,
    fontWeight: '900',
    color: '#101828',
  },

  badge: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#D0D5DD',
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },

  badgeText: {
    fontSize: 12,
    color: '#344054',
    fontWeight: '700',
  },

  actions: {
    gap: 10,
    marginTop: 14,
  },
});
