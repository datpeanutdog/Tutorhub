import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '@/context/authContext';

export function ProfileScreen() {
  const { user, signOut } = useAuth();

  return (
    <View style={styles.center}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.email}>{user?.email ?? 'No user email'}</Text>
      <Pressable style={styles.button} onPress={signOut}>
        <Text style={styles.buttonText}>Sign Out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  title: { fontSize: 22, fontWeight: '700' },
  email: { fontSize: 15, color: '#4b5563' },
  button: { backgroundColor: '#b91c1c', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 8 },
  buttonText: { color: '#fff', fontWeight: '600' },
});