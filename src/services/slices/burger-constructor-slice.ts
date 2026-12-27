import { createSlice } from '@reduxjs/toolkit';

import type { PayloadAction } from '@reduxjs/toolkit';
import type { TConstructorIngredient, TIngredient } from '@utils-types';

type TBurgerConstructorState = {
  bun: TConstructorIngredient | null;
  ingredients: TConstructorIngredient[];
};

const initialState: TBurgerConstructorState = {
  bun: null,
  ingredients: [],
};

// Уникальный id для каждого добавленного ингредиента (чтобы можно было удалить конкретный)
const createId = (): string => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

const burgerConstructorSlice = createSlice({
  name: 'burgerConstructor',
  initialState,
  reducers: {
    // Добавить ингредиент: булка заменяет предыдущую, остальные — в конец
    addIngredient: {
      prepare: (ingredient: TIngredient) => ({
        payload: {
          ...ingredient,
          id: createId(),
        } as TConstructorIngredient,
      }),
      reducer: (state, action: PayloadAction<TConstructorIngredient>) => {
        const item = action.payload;
        if (item.type === 'bun') {
          state.bun = item;
        } else {
          state.ingredients.push(item);
        }
      },
    },
    // Удалить ингредиент по id (булку удалить нельзя)
    removeIngredient: (state, action: PayloadAction<string>) => {
      state.ingredients = state.ingredients.filter((item) => item.id !== action.payload);
    },
    // Очистить конструктор (после оформления заказа)
    clearConstructor: (state) => {
      state.bun = null;
      state.ingredients = [];
    },
  },
});

export const { addIngredient, removeIngredient, clearConstructor } =
  burgerConstructorSlice.actions;

export const burgerConstructorReducer = burgerConstructorSlice.reducer;
