import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: {
    value: 0,
    history: [],
    theme: "light",
  },
  reducers: {
    increment: (state) => {
      state.value += 1;
      state.history.push(state.value);
    },
    decrement: (state) => {
      if (state.value === 0) {
        state.value = 0;
      } else {
        state.value -= 1;
        state.history.push(state.value);
      }
    },
    reset: (state) => {
      state.value = 0;
      state.history.push(state.value);
    },
    incrementByValue: (state, action) => {
      state.value += action.payload;
      state.history.push(state.value);
    },
    resetHistory: (state) => {
      state.history = [];
    },
    toggleTheme: (state) => {
      state.theme = state.theme === "light" ? "dark" : "light";
    },
    loadFromStorage: (state, action) => {
      return action.payload;
    },
  },
});

export const {
  increment,
  decrement,
  resetHistory,
  reset,
  incrementByValue,
  toggleTheme,
  loadFromStorage,
} = counterSlice.actions;

export default counterSlice.reducer;
