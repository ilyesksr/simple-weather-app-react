import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// i now that this api key must be private (in a env file) but this is just for practice
const API_KEY = "651d2235dccfc41731ca6c69e79ce9ae";

export const fetchWeatherByCoords = createAsyncThunk(
  "weather/fetchByCoords",
  async ({ lat, lon }) => {
    const res = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}`
    );
    const data = res.data;
    return {
      city: data.name,
      temp: Math.round(data.main.temp - 273.15),
      description: data.weather[0].description,
      min: Math.round(data.main.temp_min - 273.15),
      max: Math.round(data.main.temp_max - 273.15),
      icon: data.weather[0].icon,
    };
  }
);

export const fetchSuggestions = createAsyncThunk(
  "weather/fetchSuggestions",
  async (query) => {
    const res = await axios.get(
      `https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${API_KEY}`
    );
    return res.data;
  }
);

const weatherSlice = createSlice({
  name: "weather",
  initialState: {
    weather: {
      city: "",
      temp: null,
      description: "",
      min: null,
      max: null,
      icon: null,
    },
    suggestions: [],
    isLoading: false,
    error: null,
  },
  reducers: {
    clearSuggestions: (state) => {
      state.suggestions = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeatherByCoords.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchWeatherByCoords.fulfilled, (state, action) => {
        state.isLoading = false;
        state.weather = action.payload;
      })
      .addCase(fetchWeatherByCoords.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      })
      .addCase(fetchSuggestions.fulfilled, (state, action) => {
        state.suggestions = action.payload;
      });
  },
});

export const { clearSuggestions } = weatherSlice.actions;
export default weatherSlice.reducer;
