import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

type StatusViewProps = {
  loading?: boolean;
  error?: string | null;
  empty?: boolean;
  emptyMessage?: string;
  onRetry?: () => void;
};

export function StatusView({
  loading,
  error,
  empty,
  emptyMessage = 'No sessions found.',
  onRetry,
}: StatusViewProps) {
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.label}>Loading sessions...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
        {onRetry && (
          <Pressable style={styles.button} onPress={onRetry}>
            <Text style={styles.buttonText}>Retry</Text>
          </Pressable>
        )}
      </View>
    );
  }

  if (empty) {
    return (
      <View style={styles.center}>
        <Text style={styles.label}>{emptyMessage}</Text>
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  label: { fontSize: 15, color: '#4b5563', textAlign: 'center' },
  errorText: { fontSize: 15, color: '#b91c1c', textAlign: 'center' },
  button: { paddingHorizontal: 18, paddingVertical: 10, borderRadius: 8, backgroundColor: '#111827' },
  buttonText: { color: '#fff', fontWeight: '600' },
});