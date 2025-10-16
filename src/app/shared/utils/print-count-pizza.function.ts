/**
 * Изобразить количество пиццы
 * @param count - Количество пиццы
 * @returns
 */
export function printCountPizza(count: number): string {
  if (count <= 0) {
    return '';
  }
  let str = '';
  for (let i = 0; i < count; i++) {
    str = str + '🍕';
  }
  return str;
}
