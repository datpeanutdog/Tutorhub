export function formatSessionDuration(
  startTime: string,
  endTime: string
): string | null {
  const toMinutes = (time: string): number | null => {
    const match = /^(\d{1,2}):([0-5]\d)(?::[0-5]\d)?$/.exec(time);
    if (!match) return null;

    const hours = Number(match[1]);
    if (hours > 23) return null;

    return hours * 60 + Number(match[2]);
  };

  const start = toMinutes(startTime);
  const end = toMinutes(endTime);
  if (start === null || end === null || start === end) return null;

  const duration = (end - start + 24 * 60) % (24 * 60);
  const hours = Math.floor(duration / 60);
  const minutes = duration % 60;

  if (hours && minutes) return `${hours}h ${minutes}m`;
  if (hours) return `${hours}h`;
  return `${minutes}m`;
}
