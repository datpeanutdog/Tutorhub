import { STARTER_SESSIONS } from '@/data/sessions';
import { TutorSession } from '@/types/tutoring';

export async function fetchSessions(): Promise<TutorSession[]> {
  return STARTER_SESSIONS;
}