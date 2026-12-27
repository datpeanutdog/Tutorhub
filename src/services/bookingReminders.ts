import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import type { Booking, Day, TutorSession } from '../types/tutoring';

const calendarWeekday: Record<Day, number> = {
  Sun: 1,
  Mon: 2,
  Tue: 3,
  Wed: 4,
  Thu: 5,
  Fri: 6,
  Sat: 7,
};

type ReminderResult = 'scheduled' | 'permission-denied' | 'unsupported';

function hasNotificationPermission(
  permission: Notifications.NotificationPermissionsStatus
): boolean {
  return (
    permission.granted ||
    permission.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL
  );
}

export async function scheduleBookingReminder(
  booking: Booking,
  session: TutorSession
): Promise<ReminderResult> {
  if (Platform.OS !== 'ios' && Platform.OS !== 'android') return 'unsupported';

  let permission = await Notifications.getPermissionsAsync();
  if (!hasNotificationPermission(permission)) {
    permission = await Notifications.requestPermissionsAsync();
  }
  if (!hasNotificationPermission(permission)) return 'permission-denied';

  const timeMatch = /^(\d{1,2}):([0-5]\d)(?::[0-5]\d)?$/.exec(session.start_time);
  if (!timeMatch || Number(timeMatch[1]) > 23) {
    throw new Error(`Invalid session start time: ${session.start_time}`);
  }

  let weekday = calendarWeekday[session.day];
  let reminderMinutes =
    Number(timeMatch[1]) * 60 + Number(timeMatch[2]) - 15;
  if (reminderMinutes < 0) {
    reminderMinutes += 24 * 60;
    weekday = weekday === 1 ? 7 : weekday - 1;
  }

  const hour = Math.floor(reminderMinutes / 60);
  const minute = reminderMinutes % 60;
  const trigger: Notifications.SchedulableNotificationTriggerInput =
    Platform.OS === 'ios'
      ? {
          type: Notifications.SchedulableTriggerInputTypes.CALENDAR,
          weekday,
          hour,
          minute,
          repeats: true,
        }
      : {
          type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
          weekday,
          hour,
          minute,
        };

  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Check-in reminder',
      body: `${session.subject} starts in 15 minutes.`,
      data: { bookingId: booking.id },
    },
    trigger,
  });

  return 'scheduled';
}

export async function ensureBookingReminder(
  booking: Booking,
  session: TutorSession
): Promise<ReminderResult> {
  if (Platform.OS !== 'ios' && Platform.OS !== 'android') return 'unsupported';

  const notifications = await Notifications.getAllScheduledNotificationsAsync();
  const alreadyScheduled = notifications.some(
    (notification) =>
      String(notification.content.data?.bookingId) === String(booking.id)
  );
  if (alreadyScheduled) return 'scheduled';

  return scheduleBookingReminder(booking, session);
}

export async function cancelBookingReminder(bookingId: number): Promise<void> {
  if (Platform.OS !== 'ios' && Platform.OS !== 'android') return;

  const notifications = await Notifications.getAllScheduledNotificationsAsync();
  const bookingReminders = notifications.filter(
    (notification) =>
      String(notification.content.data?.bookingId) === String(bookingId)
  );

  await Promise.all(
    bookingReminders.map((notification) =>
      Notifications.cancelScheduledNotificationAsync(notification.identifier)
    )
  );
}
