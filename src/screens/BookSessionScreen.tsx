import { useMemo, useState } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSessions } from '../hooks/useSessions';
import type { RootStackParamList } from '../navigation/types';

type BookSessionScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'BookSession'
>;

export function BookSessionScreen({ route, navigation }: BookSessionScreenProps) {
  const { sessionId } = route.params;
  const { data: sessions, refetch } = useSessions();
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const session = useMemo(
    () =>
      Array.isArray(sessions)
        ? sessions.find((item: any) => String(item.id) === String(sessionId))
        : undefined,
    [sessions, sessionId]
  );

  function goToMyBookings() {
    const nav = navigation as any;
    const parent = nav.getParent?.();
    if (parent) {
      parent.navigate('MainTabs', { screen: 'MyBookings' });
      return;
    }
    nav.navigate('MainTabs', { screen: 'MyBookings' });
  }

  async function handleConfirm() {
    try {
      setSubmitting(true);
      await refetch();
      Alert.alert('Booked', 'Your session has been booked.', [
        {
          text: 'OK',
          onPress: goToMyBookings,
        },
      ]);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <View style={styles.center}>
      <Text style={styles.title}>Book Session</Text>
      {session ? (
        <Text style={styles.meta}>
          {(session as any).title ?? (session as any).subject ?? `Session #${sessionId}`}
        </Text>
      ) : null}
      <TextInput
        style={styles.input}
        placeholder="Notes (optional)"
        value={notes}
        onChangeText={setNotes}
        editable={!submitting}
      />
      <Pressable
        style={[styles.button, submitting && styles.buttonDisabled]}
        onPress={handleConfirm}
        disabled={submitting}
      >
        <Text style={styles.buttonText}>
          {submitting ? 'Booking...' : 'Confirm Booking'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  title: { fontSize: 20, fontWeight: '700' },
  meta: { fontSize: 14, color: '#4b5563' },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#ffffff',
  },
  button: { backgroundColor: '#111827', paddingHorizontal: 18, paddingVertical: 12, borderRadius: 8 },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: '#ffffff', fontWeight: '600' },
});
