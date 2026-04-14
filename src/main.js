const buttons = document.querySelectorAll(".nav-btn");
const cityName = document.getElementById("city-name");
const tempData = document.getElementById("temp-data");
const weather = document.getElementById("weather");
const humidity = document.getElementById("humidity");
const weatherIcon = document.getElementById("weather-icon");
const wind = document.getElementById("wind");
const visibility = document.getElementById("visibility");
const tempMax = document.getElementById("tempMax");
const tempMin = document.getElementById("tempMin");
const airQualityIndex = document.getElementById("air-quality-index");
const airQualityText = document.getElementById("air-quality-text");
const aqiPercent = document.getElementById("aqi-percent");
const dateElement = document.getElementById("date");
const sunriseElement = document.getElementById("sunrise-element");
const sunsetElement = document.getElementById("sunset-element");
const uviValue = document.getElementById("uvi-value");
const uviLevel = document.getElementById("uvi-level");
const feelsLikeValue = document.getElementById("feels-like-value");
const dayDailyForecast = document.querySelectorAll(".dayDailyForecast");
const forecastTemp = document.querySelectorAll(".forecast-temp");
const forecastIcon = document.querySelectorAll(".weather-forecast-icon");
const pressure = document.getElementById("pressure");
const pressureProgress = document.getElementById("pressure-progress");
const footer = document.getElementById("footer");
const weatherDashboard = document.getElementById("weather-dashboard");
const hourlyForecast = document.getElementById("hourly-forecast");
const loader = document.getElementById("loader");
const searchInput = document.getElementById("search-input");
const errorMessage = document.getElementById("error-message");
const searchButton = document.getElementById("search-button");
const airDescription = document.getElementById("air-description");
const dashboard = document.getElementById("dashboard");

import {
  getWeather,
  weatherIcons,
  getAirPollution,
  getUvIndex,
  getWeatherForecast,
  getWeatherType,
  weatherIconsForecast,
} from "./data.js";
import { updateHourlyChart ,myChart} from "../chart/chart.js";


searchButton.addEventListener("click", () => {
  const city = searchInput.value.trim();
  if (city) {
    getWeatherData(city);
    activateCityButton(city);
    searchInput.value = "";
  } else {
    errorMessage.classList.remove("hidden");
    errorMessage.textContent = "Please enter a city name";
    setTimeout(() => {
      errorMessage.classList.add("hidden");
    }, 3000);
  }
});

searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const city = searchInput.value.trim();
    if (city) {
      getWeatherData(city);
      searchInput.value = "";
    } else {
      errorMessage.classList.remove("hidden");
      errorMessage.textContent = "Please enter a city name";
      setTimeout(() => {
        errorMessage.classList.add("hidden");
      }, 3000);
    }
  }
});


const now = dayjs();
const formattedDate = now.format("MMMM D, YYYY");
dateElement.textContent = formattedDate;

getWeatherData("Lagos");

async function getWeatherData(value) {
  const data = await getWeather(value);
  if (!data || Number(data.cod) === 404) {
    errorMessage.classList.remove("hidden");
    setTimeout(() => {
      errorMessage.classList.add("hidden");
    }, 3000);
    return;
  }
  const airPollutionData = await getAirPollution(value);
  const uvIndexData = await getUvIndex(value);
  const forecastData = await getWeatherForecast(value);
  if (!airPollutionData?.list || !uvIndexData || !forecastData?.list) {
    errorMessage.classList.remove("hidden");
    errorMessage.textContent = "Data unavailable";

    setTimeout(() => {
      errorMessage.classList.add("hidden");
    }, 3000);

    return;
  }
  updateHourlyChart(myChart, forecastData);
  tempData.textContent = data.main.temp.toFixed(0);
  cityName.textContent = data.name;
  activateCityButton(data.name);
  weather.textContent = getWeatherLabel(data.weather[0].main);
  weatherIcon.innerHTML =
    weatherIcons[data.weather[0].main] || weatherIcons.Clear;
  humidity.textContent = `${data.main.humidity}%`;
  wind.textContent = getWindSpeed(data.wind.speed);
  visibility.textContent = `${Math.round(data.visibility / 1000)}`;
  tempMax.textContent = `High: ${data.main.temp_max.toFixed(0)}°`;
  tempMin.textContent = `Low: ${data.main.temp_min.toFixed(0)}°`;
  airQualityIndex.textContent = airPollutionData.list[0].main.aqi;
  airQualityText.textContent = getAQIText(airPollutionData.list[0].main.aqi);
  airQualityText.style.color = getAQIColor(airPollutionData.list[0].main.aqi);
  airQualityText.classList.remove(
    "text-green-500",
    "text-lime-500",
    "text-yellow-500",
    "text-orange-500",
    "text-red-600",
  );
  airQualityText.classList.add(getAQIColor(airPollutionData.list[0].main.aqi));
  aqiPercent.style.width = `${scaleAQILevelToValue(airPollutionData.list[0].main.aqi)}%`;
  aqiPercent.classList.remove(
    "bg-green-500",
    "bg-lime-500",
    "bg-yellow-500",
    "bg-orange-500",
    "bg-red-600",
  );
  aqiPercent.classList.add(getAQIBgColor(airPollutionData.list[0].main.aqi));
  airDescription.textContent = getAQIDescription(
    airPollutionData.list[0].main.aqi,
  );
  pressure.textContent = data.main.pressure;
  pressureProgress.style.background = `conic-gradient(#3b82f8 0% ${pressureToProgress(data.main.pressure)}%, #e5e7eb ${pressureToProgress(data.main.pressure)}% 100%)`;

  sunriseElement.textContent = dayjs.unix(data.sys.sunrise).format("hh:mm A");
  sunsetElement.textContent = dayjs.unix(data.sys.sunset).format("hh:mm A");
  uviValue.textContent = Math.round(uvIndexData.value);
  uviLevel.textContent = getUVLevel(uvIndexData.value);
  feelsLikeValue.textContent = data.main.feels_like.toFixed(0) + "°";

  const dailyForecast = getDailyForecast(forecastData);
  console.log(dailyForecast);
  dayDailyForecast.forEach((item, index) => {
    const forecast = dailyForecast[index];
    item.textContent = forecast.day;
  });
  forecastTemp.forEach((item, index) => {
    const forecast = dailyForecast[index];
    item.textContent = `${forecast.temp}°`;
  });

  forecastIcon.forEach((item, index) => {
    const forecast = dailyForecast[index];
    console.log(forecast.weather);
    item.innerHTML =
      weatherIconsForecast[getWeatherType(forecast.weather)] ||
      weatherIconsForecast.Clear;
  });
  loader.classList.add("hidden");

  weatherDashboard.classList.remove("hidden");
  hourlyForecast.classList.remove("hidden");
  footer.classList.remove("hidden");
  hideDashboard();
  setTimeout(() => {
    showDashboard();
  }, 100);
}

function getDailyForecast(data) {
  const daily = {};

  data.list.forEach((item) => {
    const date = dayjs.unix(item.dt).format("YYYY-MM-DD");

    if (!daily[date]) {
      daily[date] = [];
    }

    daily[date].push(item);
  });

  const result = Object.keys(daily)
    .slice(0, 5)
    .map((date) => {
      const dayData = daily[date];

      const midday = dayData[Math.floor(dayData.length / 2)];

      return {
        day: dayjs.unix(midday.dt).format("ddd"),
        temp: Math.round(midday.main.temp),
        weather: midday.weather[0].description,
      };
    });

  return result;
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((btn) => {
      btn.classList.remove("active");
    });
    button.classList.add("active");
    getWeatherData(button.textContent);
  });
});

function getWeatherLabel(condition) {
  switch (condition) {
    case "Clear":
      return "Sunny";

    case "Clouds":
      return "Cloudy";

    case "Rain":
      return "Rainy";

    case "Drizzle":
      return "Light rain";

    case "Thunderstorm":
      return "Storm";

    default:
      return "Unknown weather";
  }
}

function getWindSpeed(speed) {
  return Math.round(speed * 3.6);
}

function getAQIText(aqi) {
  switch (aqi) {
    case 1:
      return "Good";
    case 2:
      return "Fair";
    case 3:
      return "Moderate";
    case 4:
      return "Poor";
    case 5:
      return "Very Poor";
    default:
      return "Unknown";
  }
}

function scaleAQILevelToValue(level) {
  return (6 - level) * 20;
}

function getAQIColor(aqi) {
  switch (aqi) {
    case 1:
      return "text-green-500";
    case 2:
      return "text-lime-500";
    case 3:
      return "text-yellow-500";
    case 4:
      return "text-orange-500";
    case 5:
      return "text-red-600";
    default:
      return "text-gray-400";
  }
}
function getAQIBgColor(aqi) {
  switch (aqi) {
    case 1:
      return "bg-green-500";
    case 2:
      return "bg-lime-500";
    case 3:
      return "bg-yellow-500";
    case 4:
      return "bg-orange-500";
    case 5:
      return "bg-red-600";
    default:
      return "bg-gray-400";
  }
}

function getUVLevel(uvi) {
  if (uvi <= 2) return "Low";
  if (uvi <= 5) return "Moderate";
  if (uvi <= 7) return "High";
  if (uvi <= 10) return "Very High";
  return "Extreme";
}

function pressureToProgress(pressure) {
  const min = 980;
  const max = 1050;

  let percent = ((pressure - min) / (max - min)) * 100;

  percent = Math.max(0, Math.min(100, percent));

  return Math.round(percent);
}
function getAQIDescription(aqi) {
  const descriptions = {
    1: "The air quality is good. Air pollution poses little or no risk to health.",
    2: "The air quality is fair. It is generally acceptable for most individuals.",
    3: "The air quality is moderate. Sensitive groups may experience minor health effects.",
    4: "The air quality is poor. Everyone may begin to experience health effects.",
    5: "The air quality is very poor. Health warnings of emergency conditions.",
  };

  return descriptions[aqi] || "Air quality information is unavailable.";
}

function showDashboard() {
  requestAnimationFrame(() => {
    dashboard.classList.remove("opacity-0", "translate-y-8");
    dashboard.classList.add("opacity-100", "translate-y-0");
  });
}

function hideDashboard() {
  dashboard.classList.add("opacity-0", "translate-y-8");
  dashboard.classList.remove("opacity-100", "translate-y-0");
}

function activateCityButton(city) {
  const cityLower = city.trim().toLowerCase();

  buttons.forEach((btn) => {
    const btnCity = btn.textContent.trim().toLowerCase();

    if (btnCity === cityLower) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}
