import { SIZE_PIZZA_CONFIG } from '../configs';

export function getArraySizePizza(): string[] {
  const data = SIZE_PIZZA_CONFIG;
  return data.map((item) => item.value);
}
