import {
  getCountSlicePizza,
  getUpdateHungryIndicator,
  transformHungryToNumber,
  transformTimeToNumber,
} from '.';
import { COUNT_HOURS_CONFIG } from '../configs';

/**
 * Получить количество пицц
 * @param countPeople - Кол-во людей
 * @param hungry - Показатель голода
 * @param sizePizza - Размер пиццы
 * @param hours - Время
 * @returns
 */
export function getCountPizza(
  countPeople: number,
  hungry: { value: string; label: string },
  sizePizza: { value: string; label: string },
  hours: number
): number {
  const configHours = COUNT_HOURS_CONFIG;
  const y = hours > transformTimeToNumber(configHours[0]) ? 1 : 0;
  const startHours = transformTimeToNumber(configHours[0]); // 3
  const endHours = hours - startHours;

  return Math.ceil(
    (countPeople *
      (transformHungryToNumber(hungry) * startHours +
        y * getUpdateHungryIndicator(hungry) * endHours)) /
      getCountSlicePizza(sizePizza)
  );
}
