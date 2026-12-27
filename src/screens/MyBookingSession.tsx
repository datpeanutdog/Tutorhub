import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SessionCard } from '../components/Sessioncard';
import { StatusView } from '../components/StatusView';
import { useAuth } from '../context/authContext';
import { useSessions } from '../hooks/useSessions';
import type { AppTabParamList, RootStackParamList } from '../navigation/types';
import { fetchMyBookings } from '../services/bookingApi';
import type { TutorSession } from '../types/tutoring';

type MyBookingsScreenProps = CompositeScreenProps<
  BottomTabScreenProps<AppTabParamList, 'MyBookings'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function MyBookingsScreen({ navigation }: MyBookingsScreenProps) {
  const { user } = useAuth();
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

  const bookedSessions = useMemo(
    () => {
      const sessionsById = new Map(
        sessions.map((session) => [session.id, session] as const)
      );
      return (bookingsQuery.data ?? [])
        .map((booking) => sessionsById.get(booking.session_id))
        .filter((session): session is TutorSession => session !== undefined);
    },
    [sessions, bookingsQuery.data]
  );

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

      {bookedSessions.length === 0 ? (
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
          {bookedSessions.map((session: any) => (
            <SessionCard
              key={session.id}
              session={session}
              booked
              onPress={(sessionId) =>
                navigation.navigate('SessionDetails', { sessionId })
              }
            />
          ))}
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
