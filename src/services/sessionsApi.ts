import { STARTER_SESSIONS } from '@/data/sessions';
import type { TutorSession } from '@/types/tutoring';

export async function fetchSessions(): Promise<TutorSession[]> {
  return STARTER_SESSIONS;
}