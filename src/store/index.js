import { configureStore } from '@reduxjs/toolkit';
import uiReducer from './uiSlice';
import transactionsReducer from './transactionsSlice';

const loadState = () => {
  try {
    const serializedState = localStorage.getItem('financeDashboardState');
    if (serializedState === null) {
      return undefined;
    }
    return JSON.parse(serializedState);
  } catch (err) {
    console.error("Could not load state", err);
    return undefined;
  }
};

const saveState = (state) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem('financeDashboardState', serializedState);
  } catch (err) {
    console.error("Could not save state", err);
  }
};

const preloadedState = loadState();

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    transactions: transactionsReducer,
  },
  preloadedState,
});

store.subscribe(() => {
  saveState({
    ui: store.getState().ui,
    transactions: store.getState().transactions,
  });
});
