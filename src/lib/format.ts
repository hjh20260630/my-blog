function pad(value: number): string {
  return String(value).padStart(2, '0');
}

export function formatFullDate(date: Date): string {
  return `${date.getUTCFullYear()} 年 ${pad(date.getUTCMonth() + 1)} 月 ${pad(date.getUTCDate())} 日`;
}

export function formatIsoDate(date: Date): string {
  return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`;
}
