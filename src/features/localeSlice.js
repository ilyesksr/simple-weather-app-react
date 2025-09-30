import { createSlice } from "@reduxjs/toolkit";
import moment from "moment";

const localeSlice = createSlice({
  name: "locale",
  initialState: {
    locale: "ar-dz",
    currentDate: moment().format("MMMM Do YYYY, h:mm:ss a"),
  },
  reducers: {
    toggleLocale: (state) => {
      state.locale = state.locale === "en" ? "ar-dz" : "en";
      moment.locale(state.locale);
      state.currentDate = moment().format("MMMM Do YYYY, h:mm:ss a");
    },
  },
});

export const { toggleLocale } = localeSlice.actions;
export default localeSlice.reducer;
