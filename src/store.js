import { configureStore } from "@reduxjs/toolkit";
import weatherReducer from "./features/weatherSlice";
import localeReducer from "./features/localeSlice";

export const store = configureStore({
  reducer: {
    weather: weatherReducer,
    locale: localeReducer,
  },
});
