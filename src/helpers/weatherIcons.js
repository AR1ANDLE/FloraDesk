import clearDay from "@meteocons/svg/fill/clear-day.svg";
import cloudy from "@meteocons/svg/fill/cloudy.svg";
import fog from "@meteocons/svg/fill/fog.svg";
import rain from "@meteocons/svg/fill/rain.svg";
import snow from "@meteocons/svg/fill/snow.svg";
import thunder from "@meteocons/svg/fill/extreme-thunderstorms.svg";
import notAvailable from "@meteocons/svg/fill/not-available.svg";

const icons = {
  "clear-day": clearDay,
  cloudy,
  fog,
  rain,
  snow,
  "extreme-thunderstorms": thunder,
  "not-available": notAvailable,
};

export const getWeatherIcon = (name) => icons[name] ?? notAvailable;
