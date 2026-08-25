import { configureStore } from "@reduxjs/toolkit";

const initialState = {};

const appReducer = (state = initialState, action) => {
  return state;
};

export const store = configureStore({
  reducer: {
    app: appReducer,
  },
});