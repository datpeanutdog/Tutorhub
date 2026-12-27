import { useMemo, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SessionCard } from '../components/Sessioncard';
import { StatusView } from '../components/StatusView';
import { useAuth } from '../context/authContext';
import { useSessions } from '../hooks/useSessions';
import type { AppTabParamList, RootStackParamList } from '../navigation/types';
import { deleteBooking, fetchMyBookings } from '../services/bookingApi';
import { cancelBookingReminder } from '../services/bookingReminders';
import { hasConflict } from '../utils/hasConflict';
import type { Booking, TutorSession } from '../types/tutoring';

type MyBookingsScreenProps = CompositeScreenProps<
  BottomTabScreenProps<AppTabParamList, 'MyBookings'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function MyBookingsScreen({ navigation }: MyBookingsScreenProps) {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [cancellingBookingId, setCancellingBookingId] = useState<number | null>(
    null
  );
  const {
    data: sessions,
    loading: sessionsLoading,
    error: sessionsError,
    refetch: refetchSessions,
  } = useSessions();
  const bookingsQuery = useQuery({
    queryKey: ['bookings', user?.id],
    queryFn: () => {
      if (!user) {
        throw new Error('Sign in to view your bookings.');
      }
      return fetchMyBookings(user.id);
    },
    enabled: Boolean(user),
  });
  const error = sessionsError ?? (
    bookingsQuery.error instanceof Error
      ? bookingsQuery.error.message
      : bookingsQuery.error
        ? 'Could not load your bookings.'
        : null
  );
  const loading = sessionsLoading || bookingsQuery.isLoading;

  const bookedRows = useMemo(
    (): Array<{ booking: Booking; session: TutorSession }> => {
      const sessionsById = new Map(
        sessions.map((session) => [session.id, session] as const)
      );
      return (bookingsQuery.data ?? [])
        .flatMap((booking) => {
          const session = sessionsById.get(booking.session_id);
          return session ? [{ booking, session }] : [];
        });
    },
    [sessions, bookingsQuery.data]
  );
  const bookedSessions = bookedRows.map((row) => row.session);

  async function handleCancelBooking(bookingId: number) {
    if (!user) {
      Alert.alert('Sign in required', 'Please sign in to cancel a booking.');
      return;
    }

    try {
      setCancellingBookingId(bookingId);
      await deleteBooking(bookingId, user.id);

      let reminderWarning: string | null = null;
      try {
        await cancelBookingReminder(bookingId);
      } catch (reminderError: unknown) {
        reminderWarning =
          reminderError instanceof Error
            ? reminderError.message
            : 'Could not cancel the scheduled reminder.';
      }

      await queryClient.invalidateQueries({
        queryKey: ['bookings', user.id],
      });

      Alert.alert(
        'Booking canceled',
        reminderWarning
          ? `Your booking was canceled, but its reminder could not be canceled: ${reminderWarning}`
          : 'Your booking was canceled.'
      );
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Could not cancel this booking.';
      Alert.alert('Cancel failed', message);
    } finally {
      setCancellingBookingId(null);
    }
  }

  function confirmCancelBooking(bookingId: number) {
    Alert.alert(
      'Cancel booking?',
      'This will remove the session from My Bookings.',
      [
        { text: 'Keep booking', style: 'cancel' },
        {
          text: 'Cancel booking',
          style: 'destructive',
          onPress: () => {
            void handleCancelBooking(bookingId);
          },
        },
      ]
    );
  }

  if (loading || error) {
    return (
      <StatusView
        loading={loading}
        error={error}
        empty={false}
        onRetry={() => {
          void refetchSessions();
          void bookingsQuery.refetch();
        }}
      />
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>My Bookings</Text>
      <Text style={styles.subtitle}>
        Your booked tutoring sessions will appear here.
      </Text>

      {bookedRows.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>No sessions booked yet</Text>
          <Pressable
            style={styles.button}
            onPress={() => navigation.navigate('SessionList')}
          >
            <Text style={styles.buttonText}>Browse Sessions</Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.list}>
          {bookedRows.map(({ booking, session }) => {
            const conflict = hasConflict(session, bookedSessions);

            return (
              <View key={booking.id} style={styles.bookingItem}>
                <SessionCard
                  session={session}
                  booked
                  conflict={Boolean(conflict)}
                  onPress={(sessionId) =>
                    navigation.navigate('SessionDetails', { sessionId })
                  }
                />
                {conflict && (
                  <Text style={styles.conflictText}>
                    Conflicts with {conflict.subject}: {conflict.day}{' '}
                    {conflict.start_time}–{conflict.end_time}
                  </Text>
                )}
                <Pressable
                  accessibilityRole="button"
                  disabled={cancellingBookingId === booking.id}
                  onPress={() => confirmCancelBooking(booking.id)}
                  style={[
                    styles.cancelButton,
                    cancellingBookingId === booking.id && styles.disabledButton,
                  ]}
                >
                  <Text style={styles.cancelButtonText}>
                    {cancellingBookingId === booking.id
                      ? 'Canceling...'
                      : 'Cancel booking'}
                  </Text>
                </Pressable>
              </View>
            );
          })}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  content: { padding: 24, gap: 8, flexGrow: 1 },
  title: { fontSize: 20, fontWeight: '700', color: '#111827' },
  subtitle: { fontSize: 14, color: '#6b7280', marginBottom: 8 },
  list: { gap: 12 },
  bookingItem: { gap: 4 },
  conflictText: {
    color: '#b91c1c',
    fontSize: 13,
    marginBottom: 8,
  },
  cancelButton: {
    alignSelf: 'flex-start',
    borderColor: '#b91c1c',
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  disabledButton: { opacity: 0.6 },
  cancelButtonText: { color: '#b91c1c', fontSize: 14, fontWeight: '600' },
  emptyCard: {
    marginTop: 16,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    gap: 12,
  },
  emptyTitle: { fontSize: 15, fontWeight: '600', color: '#374151' },
  button: { backgroundColor: '#111827', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8 },
  buttonText: { color: '#ffffff', fontWeight: '600' },
});
