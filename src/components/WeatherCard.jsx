import { Stack, Typography, Button, Box, Input } from "@mui/joy";
import { useEffect, useRef, useState } from "react";
import "moment/min/locales";
import { useTranslation } from "react-i18next";
import SuggestionMenu from "./SuggestionMenu";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchSuggestions,
  clearSuggestions,
  fetchWeatherByCoords,
} from "../features/weatherSlice";
import { toggleLocale } from "../features/localeSlice";
function WeatherCard() {
  const dispatch = useDispatch();
  const { t, i18n } = useTranslation();

  const { weather, suggestions, isLoading } = useSelector(
    (state) => state.weather
  );
  const { locale, currentDate } = useSelector((state) => state.locale);

  const searchTimeoutRef = useRef(null);
  const direction = locale === "en" ? "ltr" : "rtl";
  const [citySearch, setCitySearch] = useState("");

  useEffect(() => {
    dispatch(fetchWeatherByCoords({ lat: 36.4736, lon: 2.8323 }));
  }, []);

  useEffect(() => {
    i18n.changeLanguage(locale === "en" ? "en" : "ar");
  }, [locale]);

  function handleCitySearchChange(e) {
    const value = e.target.value;
    setCitySearch(value);
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }
    searchTimeoutRef.current = setTimeout(() => {
      if (value.length > 2) {
        dispatch(fetchSuggestions(value));
      } else {
        dispatch(clearSuggestions());
      }
    }, 500);
  }

  function handleSuggestionClick(city) {
    dispatch(fetchWeatherByCoords({ lat: city.lat, lon: city.lon }));
    dispatch(clearSuggestions());
    setCitySearch("");
  }

  function handleToggleLocale() {
    dispatch(toggleLocale());
  }

  return (
    <>
      <form
        style={{
          display: "flex",
          justifyContent: "center",
          margin: "10px 0",
          width: "100%",
        }}
      >
        <div style={{ width: "80%", maxWidth: "500px", position: "relative" }}>
          <Input
            dir={direction}
            size="md"
            variant="solid"
            placeholder={t("search")}
            value={citySearch}
            onChange={handleCitySearchChange}
            sx={{ width: "100%" }}
          />
          <SuggestionMenu
            suggestions={suggestions}
            handleSuggestionClick={handleSuggestionClick}
          />
        </div>
      </form>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "80vw",
          maxHeight: "300px",
          maxWidth: "500px",
          backgroundColor: "rgb(28, 31, 36)",
          color: "white",
          borderRadius: "10px",
          padding: "20px",
        }}
      >
        <div
          dir={direction}
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "end",
            justifyContent: "start",
            width: "100%",
          }}
        >
          <Typography color="white" level="h1">
            {weather.city}
          </Typography>
          <Typography
            sx={
              direction === "ltr"
                ? { marginLeft: "10px" }
                : { marginRight: "10px" }
            }
            dir={direction}
            color="white"
            level="h5"
          >
            {currentDate}
          </Typography>
        </div>
        <hr style={{ width: "100%" }} />
        <Box
          dir={direction}
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <img
            src={
              weather.icon &&
              "https://openweathermap.org/img/wn/" + weather.icon + "@2x.png"
            }
            alt="weather"
          />
          <Stack spacing={2}>
            <h1>{weather.temp}°C</h1>
            <h5>{weather.description}</h5>
            <span>
              {t("min_temp")} {weather.min}°C | {t("max_temp")} {weather.max}°C
            </span>
          </Stack>
        </Box>
      </div>
      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "start",
          margin: "5px",
        }}
      >
        <Button
          loading={isLoading}
          variant="plain"
          onClick={handleToggleLocale}
        >
          {locale === "en" ? "العربية" : "English"}
        </Button>
      </div>
    </>
  );
}

export default WeatherCard;
