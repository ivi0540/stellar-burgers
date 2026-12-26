import { combineReducers } from '@reduxjs/toolkit';

import { ingredientsReducer, userReducer, burgerConstructorReducer } from './slices';

export const rootReducer = combineReducers({
  ingredients: ingredientsReducer,
  user: userReducer,
  burgerConstructor: burgerConstructorReducer,
});
