const OPEN_WEATHER_API_KEY = 'c48e594e726978f37d9b66650c7bda6b';

export interface OpenWeatherData {
  name: string;
  main: {
    feels_like: number;
    humidity: number;
    pressure: number;
    temp: number;
    temp_max: number;
    temp_min: number;
  };
  weather: {
    description: string;
    icon: string;
    id: number;
    main: string;
  }[];
  wind: {
    deg: number;
    speed: number;
  };
}

export type OpenWeatherTempScale = 'metric' | 'imperial';
export async function fetchOpenWeatherData(
  city: string,
  tempScale: OpenWeatherTempScale,
): Promise<OpenWeatherData> {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${OPEN_WEATHER_API_KEY}&units=${tempScale}`,
  );
  if (!response.ok) {
    throw new Error('City not found');
  }
  const data = await response.json();
  return data;
}
export function getWeatherIconSrc(iconCode: string) {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}
