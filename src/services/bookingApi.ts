import { supabase } from '@/services/supabase';

export type Booking = {
  id: number;
  user_id: string;
  session_id: number;
  notes?: string | null;
  checked_in?: boolean;
  created_at?: string;
};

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
  notes?: string;
}): Promise<Booking> {
  const { data, error } = await supabase
    .from('bookings')
    .insert(payload)
    .select()
    .single();

  if (error) throw error;
  return data as Booking;
}

export async function deleteBooking(bookingId: number): Promise<void> {
  const { error } = await supabase
    .from('bookings')
    .delete()
    .eq('id', bookingId);

  if (error) throw error;
}