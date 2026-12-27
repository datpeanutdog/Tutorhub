import { useMemo } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusView } from '../components/StatusView';
import { useSessions } from '../hooks/useSessions';
import type { RootStackParamList } from '../navigation/types';

type SessionDetailsScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'SessionDetails'
>;

export function SessionDetailsScreen({
  route,
  navigation,
}: SessionDetailsScreenProps) {
  const { sessionId } = route.params;
  const { data: sessions, loading, error, refetch } = useSessions();

  const session = useMemo(
    () => sessions.find((item) => String(item.id) === String(sessionId)),
    [sessions, sessionId]
  );

  if (loading || error || !session) {
    return (
      <StatusView
        loading={loading}
        error={error}
        empty={!loading && !error && !session}
        emptyMessage="Session not found."
        onRetry={() => {
          void refetch();
        }}
      />
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>
          {(session as any).title ?? (session as any).subject ?? 'Session Details'}
        </Text>

        <View style={styles.card}>
          {(session as any).category ? (
            <View style={styles.row}>
              <Text style={styles.label}>Category</Text>
              <Text style={styles.value}>{(session as any).category}</Text>
            </View>
          ) : null}

          {(session as any).tutor_name || (session as any).tutor ? (
            <View style={styles.row}>
              <Text style={styles.label}>Tutor</Text>
              <Text style={styles.value}>
                {(session as any).tutor_name ?? (session as any).tutor}
              </Text>
            </View>
          ) : null}

          {(session as any).schedule ? (
            <View style={styles.row}>
              <Text style={styles.label}>Schedule</Text>
              <Text style={styles.value}>{(session as any).schedule}</Text>
            </View>
          ) : null}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About this session</Text>
          <Text style={styles.description}>
            {(session as any).summary ??
              (session as any).description ??
              'No description available for this session.'}
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          style={styles.button}
          onPress={() => navigation.navigate('BookSession', { sessionId })}
        >
          <Text style={styles.buttonText}>Book Session</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  content: {
    padding: 16,
    gap: 16,
  },
  title: {
    color: '#111827',
    fontSize: 24,
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#ffffff',
    borderColor: '#e5e7eb',
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    color: '#6b7280',
    fontSize: 14,
    fontWeight: '500',
  },
  value: {
    color: '#111827',
    fontSize: 14,
    fontWeight: '600',
  },
  section: {
    gap: 8,
  },
  sectionTitle: {
    color: '#111827',
    fontSize: 16,
    fontWeight: '700',
  },
  description: {
    color: '#4b5563',
    fontSize: 15,
    lineHeight: 22,
  },
  footer: {
    backgroundColor: '#ffffff',
    borderTopColor: '#e5e7eb',
    borderTopWidth: 1,
    padding: 16,
  },
  button: {
    backgroundColor: '#111827',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
