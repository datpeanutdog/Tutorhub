import { useMemo } from 'react';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SessionCard } from '../components/Sessioncard';
import { StatusView } from '../components/StatusView';
import { useSessions } from '../hooks/useSessions';
import type { AppTabParamList, RootStackParamList } from '../navigation/types';

type MyBookingsScreenProps = CompositeScreenProps<
  BottomTabScreenProps<AppTabParamList, 'MyBookings'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function MyBookingsScreen({ navigation }: MyBookingsScreenProps) {
  const { data: sessions, loading, error, refetch } = useSessions();

  const bookedSessions = useMemo(
    () =>
      Array.isArray(sessions)
        ? sessions.filter((item: any) => Boolean(item?.booked || item?.is_booked))
        : [],
    [sessions]
  );

  if (loading || error) {
    return (
      <StatusView
        loading={loading}
        error={error}
        empty={false}
        emptyMessage="No booked sessions yet."
        onRetry={() => {
          void refetch();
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
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 8 },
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
