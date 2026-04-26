import { useState, useEffect } from "react";
import { getWeather } from "../api/weatherApi";

export function useWeather(setApiError) {
  const [weatherData, setWeatherData] = useState(() => {
    const savedWeather = localStorage.getItem("lastWeather");
    return savedWeather ? JSON.parse(savedWeather) : {};
  });
  const [isWeatherLoading, setIsWeatherLoading] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsWeatherLoading(true);
    getWeather()
      .then((data) => {
        const newWeather = {
          temp: Math.round(data.main.temp),
          condition: data.weather[0].main,
        };

        setWeatherData(newWeather);
        localStorage.setItem("lastWeather", JSON.stringify(newWeather));
      })
      .catch(() => {
        setApiError(
          "Lo sentimos, algo ha salido mal con el clima. Por favor, inténtalo más tarde.",
        );
      })
      .finally(() => {
        setIsWeatherLoading(false);
      });
  }, [setApiError]);

  return { weatherData, isWeatherLoading };
}
