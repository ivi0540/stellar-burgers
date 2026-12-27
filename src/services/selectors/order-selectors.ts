import type { RootState } from '../store';
import type { TOrder } from '@utils-types';

export const selectOrder = (state: RootState): TOrder | null => state.order.order;

export const selectOrderName = (state: RootState): string => state.order.name;

export const selectOrderLoading = (state: RootState): boolean => state.order.isLoading;

export const selectOrderError = (state: RootState): string | null => state.order.error;

export const selectOrders = (state: RootState): TOrder[] => state.order.orders;

export const selectCurrentOrder = (state: RootState): TOrder | null =>
  state.order.currentOrder;
