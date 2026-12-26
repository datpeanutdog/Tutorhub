import { useQuery } from '@tanstack/react-query';
import { fetchSessions } from '@/services/sessionsApi';

export function useSessions() {
  const query = useQuery({
    queryKey: ['sessions'],
    queryFn: fetchSessions,
  });

  return {
    data: query.data ?? [],
    loading: query.isLoading,
    error: query.error instanceof Error ? query.error.message : null,
    refetch: query.refetch,
  };
}