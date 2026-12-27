import { useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useAuth } from '../context/authContext';
import { useSessions } from '../hooks/useSessions';
import type { RootStackParamList } from '../navigation/types';
import { createBooking } from '../services/bookingApi';

type BookSessionScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'BookSession'
>;

export function BookSessionScreen({ route, navigation }: BookSessionScreenProps) {
  const { sessionId } = route.params;
  const { data: sessions } = useSessions();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [topic, setTopic] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const session = useMemo(
    () => sessions.find((item) => item.id === sessionId),
    [sessions, sessionId]
  );

  function goToMyBookings() {
    navigation.navigate('Tabs', { screen: 'MyBookings' });
  }

  async function handleConfirm() {
    if (!user) {
      Alert.alert('Sign in required', 'Please sign in before booking a session.');
      return;
    }

    if (!session) {
      Alert.alert('Session unavailable', 'This session could not be found.');
      return;
    }

    try {
      setSubmitting(true);
      await createBooking({
        user_id: user.id,
        session_id: session.id,
        student_id: user.id,
        topic: topic.trim() || session.subject,
      });
      await queryClient.invalidateQueries({
        queryKey: ['bookings', user.id],
      });
      Alert.alert('Booked', 'Your session has been booked.', [
        {
          text: 'OK',
          onPress: goToMyBookings,
        },
      ]);
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Could not save your booking.';
      Alert.alert('Booking failed', message);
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
        placeholder="Topic (optional)"
        value={topic}
        onChangeText={setTopic}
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
