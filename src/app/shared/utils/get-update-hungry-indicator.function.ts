/**
 * Получить обновлённые значения показателя голода
 * @param hungry Показатель голода
 * @returns
 */
export function getUpdateHungryIndicator(hungry: {
  value: string;
  label: string;
}): number {
  switch (hungry.value) {
    case 'small':
      return +(2 / 3).toFixed(2);
    case 'medium':
      return +(2 / 3).toFixed(2);
    default:
      return 1;
  }
}
