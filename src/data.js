const apiKey = "3100e8a48b120a07f0a581f96bdfea2a"

export async function getWeather(city){
    try{

        const weatherResponse = await fetch( `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);

        const weatherData = await weatherResponse.json();

        return weatherData;

    } catch (error) {
    console.error("Error:", error);
  }
}

export async function getAirPollution(city){
    try{
        const weatherResponse = await fetch( `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);

        const weatherData = await weatherResponse.json();

        const lat = weatherData.coord.lat;
        const lon = weatherData.coord.lon;

        const pollutionResponse = await fetch(`https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`);

        const pollutionData = await pollutionResponse.json();

        return pollutionData;

    } catch (error) {
        console.error("Error:", error);
    }
}

export async function getUvIndex(city){
    try{
        const weatherResponse = await fetch( `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);

        const weatherData = await weatherResponse.json();

        const lat = weatherData.coord.lat;
        const lon = weatherData.coord.lon;

        const uviResponse = await fetch(`https://api.openweathermap.org/data/2.5/uvi?lat=${lat}&lon=${lon}&appid=${apiKey}`);

        const uviData = await uviResponse.json();

        return uviData;

    } catch (error) {
        console.error("Error:", error);
    }
}

export async function getWeatherForecast(city){
    try{
        const weatherResponse = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`);

        const weatherData = await weatherResponse.json();
        
        return weatherData;

    } catch (error) {
        console.error("Error:", error);
        return null;
    }
}

export function getWeatherType(weatherData) {
  const text = weatherData.toLowerCase();

  if (text.includes("clear")) return "Clear";
  if (text.includes("cloud")) return "Clouds";
  if (text.includes("rain")) return "Rain";
  if (text.includes("drizzle")) return "Drizzle";
  if (text.includes("thunder")) return "Thunderstorm";

  return "Other";
}

export const weatherIcons = {
  Clear: `
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
      stroke-linejoin="round" class="text-white">
      <circle cx="12" cy="12" r="4"></circle>
      <path d="M12 2v2"></path>
      <path d="M12 20v2"></path>
      <path d="m4.93 4.93 1.41 1.41"></path>
      <path d="m17.66 17.66 1.41 1.41"></path>
      <path d="M2 12h2"></path>
      <path d="M20 12h2"></path>
      <path d="m6.34 17.66-1.41 1.41"></path>
      <path d="m19.07 4.93-1.41 1.41"></path>
    </svg>
  `,

  Clouds: `
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
      stroke-linejoin="round" class="text-white">
      <path d="M17.5 19H9a5 5 0 1 1 1-9.9A5.5 5.5 0 0 1 17.5 19z"></path>
    </svg>
  `,

  Rain: `
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
      stroke-linejoin="round" class="text-white">
      <path d="M16 13v8"></path>
      <path d="M8 13v8"></path>
      <path d="M12 15v8"></path>
      <path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"></path>
    </svg>
  `,

  Drizzle: `
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
      stroke-linejoin="round" class="text-white">
      <path d="M8 13v5"></path>
      <path d="M12 13v5"></path>
      <path d="M16 13v5"></path>
      <path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"></path>
    </svg>
  `,

  Thunderstorm: `
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
      stroke-linejoin="round" class="text-white">
      <path d="M13 11h-2l1-7-4 8h2l-1 7 4-8z"></path>
      <path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"></path>
    </svg>
  `
};

export const weatherIconsForecast = {
    Clear: `
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
      stroke-linejoin="round" class="text-yellow-400">
      <circle cx="12" cy="12" r="4"></circle>
      <path d="M12 2v2"></path>
      <path d="M12 20v2"></path>
      <path d="m4.93 4.93 1.41 1.41"></path>
      <path d="m17.66 17.66 1.41 1.41"></path>
      <path d="M2 12h2"></path>
      <path d="M20 12h2"></path>
      <path d="m6.34 17.66-1.41 1.41"></path>
      <path d="m19.07 4.93-1.41 1.41"></path>
    </svg>
  `,

  Clouds: `
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
      stroke-linejoin="round" class="text-gray-400">
      <path d="M17.5 19H9a5 5 0 1 1 1-9.9A5.5 5.5 0 0 1 17.5 19z"></path>
    </svg>
  `,

  Rain: `
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
      stroke-linejoin="round" class="text-blue-400">
      <path d="M16 13v8"></path>
      <path d="M8 13v8"></path>
      <path d="M12 15v8"></path>
      <path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"></path>
    </svg>
  `,

  Drizzle: `
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
      stroke-linejoin="round" class="text-blue-300">
      <path d="M8 13v5"></path>
      <path d="M12 13v5"></path>
      <path d="M16 13v5"></path>
      <path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"></path>
    </svg>
  `,

  Thunderstorm: `
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
      stroke-linejoin="round" class="text-purple-400">
      <path d="M13 11h-2l1-7-4 8h2l-1 7 4-8z"></path>
      <path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"></path>
    </svg>
  `
};