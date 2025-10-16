import { SLICE_PIZZA_CONFIG } from '../configs';

/**
 * Получить количество кусочков пицц
 * @param sizePizza - Размер пиццы
 * @returns
 */
export function getCountSlicePizza(sizePizza: {
  value: string;
  label: string;
}): number {
  const config = SLICE_PIZZA_CONFIG;
  switch (sizePizza.value) {
    case 'small':
      return config[0].count;
    case 'medium':
      return config[1].count;
    case 'large':
      return config[2].count;
    default:
      return config[3].count;
  }
}
