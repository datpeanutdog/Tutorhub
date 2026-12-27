import { StyleSheet, Text, View } from 'react-native';

export function MyBookingsScreen() {
  return (
    <View style={styles.center}>
      <Text style={styles.title}>My Bookings</Text>
      <Text style={styles.subtitle}>Your booked tutoring sessions will appear here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 8 },
  title: { fontSize: 20, fontWeight: '700' },
  subtitle: { fontSize: 14, color: '#6b7280', textAlign: 'center' },
});