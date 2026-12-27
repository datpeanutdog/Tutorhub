import { StyleSheet, Text, View } from 'react-native';

export function BookSessionScreen() {
  return (
    <View style={styles.center}>
      <Text style={styles.title}>Book Session</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 20, fontWeight: '700' },
});