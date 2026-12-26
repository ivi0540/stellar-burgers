import type { RootState } from '../store';
import type { TConstructorIngredient } from '@utils-types';

export const selectConstructorBun = (state: RootState): TConstructorIngredient | null =>
  state.burgerConstructor.bun;

export const selectConstructorIngredients = (
  state: RootState
): TConstructorIngredient[] => state.burgerConstructor.ingredients;

export const selectConstructorTotal = (state: RootState): number => {
  const bun = state.burgerConstructor.bun;
  const ingredients = state.burgerConstructor.ingredients;
  const bunPrice = bun ? bun.price * 2 : 0;
  const ingredientsPrice = ingredients.reduce((sum, item) => sum + item.price, 0);
  return bunPrice + ingredientsPrice;
};

export const selectIngredientCount = (state: RootState, id: string): number => {
  const bun = state.burgerConstructor.bun;
  const ingredients = state.burgerConstructor.ingredients;
  const bunCount = bun && bun._id === id ? 2 : 0;
  const ingredientsCount = ingredients.filter((item) => item._id === id).length;
  return bunCount + ingredientsCount;
};
