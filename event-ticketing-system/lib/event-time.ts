/** Convert a datetime-local value to a MySQL DATETIME without timezone conversion. */
export function parseEventDateTime(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(value);
  if (!match) return null;

  const [, yearText, monthText, dayText, hourText, minuteText, secondText = "00"] = match;
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  const hour = Number(hourText);
  const minute = Number(minuteText);
  const second = Number(secondText);
  const date = new Date(Date.UTC(year, month - 1, day, hour, minute, second));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 ||
      date.getUTCDate() !== day || hour > 23 || minute > 59 || second > 59) return null;

  return `${yearText}-${monthText}-${dayText} ${hourText}:${minuteText}:${String(second).padStart(2, "0")}`;
}

export function eventDateTimeInput(value: string): string {
  return value.replace(" ", "T").slice(0, 16);
}
