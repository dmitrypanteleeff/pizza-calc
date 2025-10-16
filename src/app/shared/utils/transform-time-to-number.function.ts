/**
 * Преобразовать значения показателя времени в часы
 * @param hungry
 * @returns
 */
export function transformTimeToNumber(time: {
  value: string;
  label: React.ReactNode;
}): number {
  switch (time.value) {
    case 'hours':
      return 3;
    case 'half-day':
      return 6;
    default:
      return 12;
  }
}
