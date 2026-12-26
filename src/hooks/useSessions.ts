import { useCallback, useEffect, useState } from 'react';
import { fetchSessions } from '@/services/sessionsApi';
import type { TutorSession } from '@/types/tutoring';

export function useSessions() {
  const [data, setData] = useState<TutorSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const sessions = await fetchSessions();
      setData(sessions);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load sessions');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return { data, loading, error, refetch: load };
}