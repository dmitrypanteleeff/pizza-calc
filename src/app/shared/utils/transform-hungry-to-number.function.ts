/**
 * Преобразовать значения показателя голода в коэффициент
 * @param hungry
 * @returns
 */
export function transformHungryToNumber(hungry: {
  value: string;
  label: React.ReactNode;
}): number {
  switch (hungry.value) {
    case 'small':
      return 0.5;
    case 'medium':
      return 0.75;
    default:
      return 1;
  }
}
