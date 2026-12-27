import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import type { TutorSession } from '@/types/tutoring';
import { formatSessionDuration } from '../utils/sessionDuration';

type Props = {
  session: TutorSession;
  booked: boolean;
  conflict?: boolean;
  onPress: (sessionId: number) => void;
};

function SessionCardComponent({ session, booked, conflict, onPress }: Props) {
  const duration = formatSessionDuration(session.start_time, session.end_time);

  return (
    <Pressable
      onPress={() => onPress(session.id)}
      style={({ pressed }) => [styles.card, styles.shadow, pressed && styles.pressed]}
    >
      <View style={[styles.avatar, { backgroundColor: session.color }]}>
        <Text style={styles.avatarText}>{session.subject.slice(0, 1).toUpperCase()}</Text>
      </View>
      <View style={styles.body}>
        <View style={styles.row}>
          <Text style={styles.title} numberOfLines={1}>{session.subject}</Text>
          {conflict ? (
            <Text style={styles.conflictBadge}>Conflict</Text>
          ) : booked ? (
            <Text style={styles.bookedBadge}>Booked</Text>
          ) : null}
        </View>
        <Text style={styles.meta}>
          {session.category} · {session.day} {session.start_time}–{session.end_time}
          {duration ? ` · ${duration}` : ''}
        </Text>
        <Text style={styles.desc} numberOfLines={2}>{session.description}</Text>
      </View>
    </Pressable>
  );
}

export const SessionCard = React.memo(SessionCardComponent);

const styles = StyleSheet.create({
    card: {flexDirection: 'row', padding: 12, borderRadius: 8, backgroundColor: '#fff', marginBottom: 12},
    pressed: {opacity: 0.85},
    avatar: {width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginRight: 12},
    avatarText: {color: '#fff', fontWeight: 'bold', fontSize: 18},
    body: {flex: 1,gap : 4},
    row: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'},
    title: {fontSize: 16, fontWeight: 'bold', flex: 1, marginRight: 8},
    meta: {fontSize: 12, color: '#4B5563'},
    desc: {fontSize: 13, color: '#374151'},
    bookedBadge: {backgroundColor: '#10B981', color: '#fff', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, fontSize: 12},
    conflictBadge: {backgroundColor: '#EF4444', color: '#fff', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, fontSize: 12},
    shadow: Platform.select({
        ios: {shadowColor: '#000', shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.1, shadowRadius: 4},
        android: {elevation: 2},
        default: {},
    }),
});