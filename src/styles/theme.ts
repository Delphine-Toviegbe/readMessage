import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    padding: 20,
  },

  logo: {
    textAlign: 'center',
    fontSize: 14,
    letterSpacing: 2,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#000000',
    padding: 30,
    borderRadius: 20,
  },

  status: {
    color: '#FFD400',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 15,
    fontWeight: '600',
  },

  transcript: {
    color: '#FFFFFF',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 30,
    minHeight: 40,
  },

  primaryButton: {
    backgroundColor: '#FFD400',
    padding: 18,
    borderRadius: 14,
    marginBottom: 15,
    alignItems: 'center',
  },

  primaryButtonText: {
    color: '#000000',
    fontSize: 18,
    fontWeight: '600',
  },

  stopButton: {
    backgroundColor: '#1C1C1C',
    padding: 18,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FFD400',
  },

  stopButtonText: {
    color: '#FFD400',
    fontSize: 18,
    fontWeight: '600',
  },

  secondaryButton: {
  backgroundColor: '#1C1C1C',
  padding: 16,
  borderRadius: 12,
  marginBottom: 12,
  alignItems: 'center',
  borderWidth: 1,
  borderColor: '#FFD400',
},

secondaryButtonText: {
  color: '#FFD400',
  fontSize: 16,
  fontWeight: '600',
},

});
