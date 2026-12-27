import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SessionCard } from '../components/Sessioncard';
import { StatusView } from '../components/StatusView';
import { useSessions } from '../hooks/useSessions';
import type { AppTabParamList, RootStackParamList } from '../navigation/types';
import { useFilterStore } from '../store/useFilterStore';
import type { Category } from '../types/tutoring';
import { filterSessions } from '../utils/filterSessions';

type SessionListScreenProps = CompositeScreenProps<
  BottomTabScreenProps<AppTabParamList, 'SessionList'>,
  NativeStackScreenProps<RootStackParamList>
>;

const categories: Array<Category | 'All'> = [
  'All',
  'Programming',
  'Math',
  'Science',
  'Language',
  'Business',
];

export function SessionListScreen({ navigation }: SessionListScreenProps) {
  const { data: sessions, loading, error, refetch } = useSessions();
  const query = useFilterStore((state) => state.query);
  const category = useFilterStore((state) => state.category);
  const setQuery = useFilterStore((state) => state.setQuery);
  const setCategory = useFilterStore((state) => state.setCategory);
  const filteredSessions = filterSessions(sessions, query, category);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Find a Session</Text>
      <TextInput
        style={styles.search}
        placeholder="Search subjects or tutors"
        placeholderTextColor="#6b7280"
        autoCapitalize="none"
        value={query}
        onChangeText={setQuery}
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={categoriesScrollStyle}
        contentContainerStyle={styles.categories}
      >
        {categories.map((item) => {
          const selected = item === category;
          return (
            <Pressable
              key={item}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              style={[styles.category, selected && styles.selectedCategory]}
              onPress={() => setCategory(item)}
            >
              <Text
                style={[
                  styles.categoryLabel,
                  selected && styles.selectedCategoryLabel,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.results}>
        {loading || error || filteredSessions.length === 0 ? (
          <StatusView
            loading={loading}
            error={error}
            empty={!loading && !error && filteredSessions.length === 0}
            emptyMessage="No sessions match your filters."
            onRetry={() => {
              void refetch();
            }}
          />
        ) : (
          <ScrollView contentContainerStyle={styles.sessionList}>
            {filteredSessions.map((session) => (
              <SessionCard
                key={session.id}
                session={session}
                booked={false}
                onPress={(sessionId) =>
                  navigation.navigate('SessionDetails', { sessionId })
                }
              />
            ))}
          </ScrollView>
        )}
      </View>
    </View>
  );
}

const categoriesScrollStyle = {
  flexGrow: 0,
  marginBottom: 12,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    paddingTop: 16,
  },
  title: {
    color: '#111827',
    fontSize: 24,
    fontWeight: '700',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  search: {
    backgroundColor: '#ffffff',
    borderColor: '#d1d5db',
    borderRadius: 8,
    borderWidth: 1,
    color: '#111827',
    fontSize: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 12,
  },
  categories: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  category: {
    backgroundColor: '#ffffff',
    borderColor: '#d1d5db',
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  selectedCategory: {
    backgroundColor: '#111827',
    borderColor: '#111827',
  },
  categoryLabel: {
    color: '#374151',
    fontSize: 14,
    fontWeight: '500',
  },
  selectedCategoryLabel: {
    color: '#ffffff',
  },
  results: {
    flex: 1,
  },
  sessionList: {
    gap: 12,
    padding: 16,
    paddingTop: 4,
  },
});
