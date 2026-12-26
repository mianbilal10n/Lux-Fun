/**
 * Generates and downloads a valid .ics calendar invite file with zero backend dependencies.
 */
export function downloadSaveTheDateIcs(options: {
  dateStr: string; // YYYY-MM-DD
  title: string;
  description: string;
  location?: string;
}): void {
  const cleanDate = options.dateStr.replace(/-/g, '');
  if (!/^\d{8}$/.test(cleanDate)) return;

  // Next day for all-day DTEND
  const [y, m, d] = options.dateStr.split('-').map(Number);
  const next = new Date(Date.UTC(y, m - 1, d + 1));
  const nextStr = `${next.getUTCFullYear()}${String(next.getUTCMonth() + 1).padStart(2, '0')}${String(
    next.getUTCDate()
  ).padStart(2, '0')}`;

  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const escape = (val: string) =>
    val.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Lux Fun Events//Save The Date//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:luxfun-${cleanDate}-${Date.now()}@luxfunevents`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${cleanDate}`,
    `DTEND;VALUE=DATE:${nextStr}`,
    `SUMMARY:${escape(options.title)}`,
    `DESCRIPTION:${escape(options.description)}`,
    `LOCATION:${escape(options.location || 'Al Ain, Abu Dhabi Emirate, UAE')}`,
    'STATUS:TENTATIVE',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `lux-fun-events-save-the-date-${options.dateStr}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
