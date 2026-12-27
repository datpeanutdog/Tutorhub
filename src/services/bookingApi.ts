import { supabase } from '@/services/supabase';
import type { Booking } from '@/types/tutoring';

export async function fetchMyBookings(userId: string): Promise<Booking[]> {
  const { data, error } = await supabase
    .from('bookings')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return (data ?? []) as Booking[];
}

export async function createBooking(payload: {
  user_id: string;
  session_id: number;
  student_id: string;
  topic: string;
}): Promise<Booking> {
  const { data, error } = await supabase
    .from('bookings')
    .insert(payload)
    .select()
    .single();

  if (error) throw error;
  return data as Booking;
}

export async function deleteBooking(
  bookingId: number,
  userId: string
): Promise<void> {
  const { data, error } = await supabase
    .from('bookings')
    .delete()
    .eq('id', bookingId)
    .eq('user_id', userId)
    .select('id')
    .maybeSingle();

  if (error) throw error;
  if (!data) {
    throw new Error('Booking not found or you do not have permission to cancel it.');
  }
}