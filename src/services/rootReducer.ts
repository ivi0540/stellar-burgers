import { combineReducers } from '@reduxjs/toolkit';

import {
  ingredientsReducer,
  userReducer,
  burgerConstructorReducer,
  orderReducer,
  feedReducer,
} from './slices';

export const rootReducer = combineReducers({
  ingredients: ingredientsReducer,
  user: userReducer,
  burgerConstructor: burgerConstructorReducer,
  order: orderReducer,
  feed: feedReducer,
});
