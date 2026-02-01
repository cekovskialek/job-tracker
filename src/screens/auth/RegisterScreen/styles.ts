import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    marginBottom: 6,
  },
  subtitle: {
    color: '#475467',
    marginBottom: 10,
  },
  error: {
    color: '#D92D20',
    fontWeight: '700',
  },
  hint: {
    color: '#475467',
    fontSize: 12,
  },
  card: {
    borderWidth: 1,
    borderColor: '#D0D5DD',
    borderRadius: 16,
    padding: 14,
    gap: 12,
    backgroundColor: '#fff',
  },
  actions: {
    gap: 10,
    marginTop: 8,
  },
});
