import { TutorSession } from '@/types/tutoring';

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;}


export function hasConflict(
  candidate: Pick<TutorSession, 'id' | 'day' | 'start_time' | 'end_time'>,
  bookedSessions: TutorSession[]
): TutorSession | null {
  const startA = toMinutes(candidate.start_time);
  const endA = toMinutes(candidate.end_time);
  for (const booked of bookedSessions) {
    if (booked.id === candidate.id || booked.day !== candidate.day) continue;
    const startB = toMinutes(booked.start_time);
    const endB = toMinutes(booked.end_time);
    if (startA < endB && endA > startB) return booked;
  }
  return null;
}