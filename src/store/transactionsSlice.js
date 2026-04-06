import { createSlice } from '@reduxjs/toolkit';

const initialTransactions = [
  { id: '1', date: '2026-04-01', amount: 4500, category: 'Salary', type: 'income', name: 'Monthly Salary' },
  { id: '2', date: '2026-04-02', amount: 120, category: 'Food', type: 'expense', name: 'Whole Foods Market' },
  { id: '3', date: '2026-04-03', amount: 45, category: 'Transport', type: 'expense', name: 'Uber Rides' },
  { id: '4', date: '2026-04-03', amount: 1500, category: 'Housing', type: 'expense', name: 'Apartment Rent' },
  { id: '5', date: '2026-04-04', amount: 200, category: 'Shopping', type: 'expense', name: 'Amazon Purchases' },
  { id: '6', date: '2026-04-05', amount: 80, category: 'Entertainment', type: 'expense', name: 'Netflix & Spotify' },
  { id: '7', date: '2026-04-05', amount: 350, category: 'Freelance', type: 'income', name: 'Upwork Project' },
];

const initialState = {
  transactions: initialTransactions,
};

const transactionsSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    addTransaction: (state, action) => {
      state.transactions.unshift(action.payload);
    },
    editTransaction: (state, action) => {
      const index = state.transactions.findIndex(t => t.id === action.payload.id);
      if (index !== -1) {
        state.transactions[index] = action.payload;
      }
    },
    deleteTransaction: (state, action) => {
      state.transactions = state.transactions.filter(t => t.id !== action.payload);
    },
  },
});

export const { addTransaction, editTransaction, deleteTransaction } = transactionsSlice.actions;
export default transactionsSlice.reducer;
