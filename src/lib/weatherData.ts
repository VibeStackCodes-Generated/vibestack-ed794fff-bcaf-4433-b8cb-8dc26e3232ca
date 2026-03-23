export type WeatherCondition = 'sunny' | 'partly-cloudy' | 'cloudy' | 'rainy' | 'stormy' | 'snowy' | 'foggy' | 'windy';

export interface CurrentWeather {
  city: string;
  region: string;
  country: string;
  temperature: number;
  feelsLike: number;
  condition: WeatherCondition;
  conditionText: string;
  humidity: number;
  windSpeed: number;
  windDirection: string;
  uvIndex: number;
  visibility: number;
  pressure: number;
  dewPoint: number;
  sunrise: string;
  sunset: string;
  lastUpdated: string;
}

export interface ForecastDay {
  day: string;
  date: string;
  high: number;
  low: number;
  condition: WeatherCondition;
  conditionText: string;
  precipitation: number;
}

export interface CityWeather {
  current: CurrentWeather;
  forecast: ForecastDay[];
}

export const citiesWeather: Record<string, CityWeather> = {
  'San Francisco': {
    current: {
      city: 'San Francisco',
      region: 'California',
      country: 'United States',
      temperature: 62,
      feelsLike: 59,
      condition: 'partly-cloudy',
      conditionText: 'Partly Cloudy',
      humidity: 72,
      windSpeed: 14,
      windDirection: 'WNW',
      uvIndex: 5,
      visibility: 9,
      pressure: 1015,
      dewPoint: 52,
      sunrise: '6:48 AM',
      sunset: '7:32 PM',
      lastUpdated: '2:30 PM PST',
    },
    forecast: [
      { day: 'Today', date: 'Mar 23', high: 64, low: 52, condition: 'partly-cloudy', conditionText: 'Partly Cloudy', precipitation: 10 },
      { day: 'Mon', date: 'Mar 24', high: 61, low: 50, condition: 'cloudy', conditionText: 'Overcast', precipitation: 30 },
      { day: 'Tue', date: 'Mar 25', high: 58, low: 49, condition: 'rainy', conditionText: 'Light Rain', precipitation: 70 },
      { day: 'Wed', date: 'Mar 26', high: 63, low: 51, condition: 'partly-cloudy', conditionText: 'Partly Cloudy', precipitation: 15 },
      { day: 'Thu', date: 'Mar 27', high: 66, low: 54, condition: 'sunny', conditionText: 'Sunny', precipitation: 5 },
    ],
  },
  'New York': {
    current: {
      city: 'New York',
      region: 'New York',
      country: 'United States',
      temperature: 45,
      feelsLike: 39,
      condition: 'cloudy',
      conditionText: 'Overcast',
      humidity: 58,
      windSpeed: 22,
      windDirection: 'NE',
      uvIndex: 3,
      visibility: 7,
      pressure: 1008,
      dewPoint: 31,
      sunrise: '6:58 AM',
      sunset: '7:18 PM',
      lastUpdated: '5:30 PM EST',
    },
    forecast: [
      { day: 'Today', date: 'Mar 23', high: 47, low: 35, condition: 'cloudy', conditionText: 'Overcast', precipitation: 40 },
      { day: 'Mon', date: 'Mar 24', high: 42, low: 32, condition: 'rainy', conditionText: 'Rain Showers', precipitation: 80 },
      { day: 'Tue', date: 'Mar 25', high: 38, low: 28, condition: 'snowy', conditionText: 'Light Snow', precipitation: 60 },
      { day: 'Wed', date: 'Mar 26', high: 44, low: 33, condition: 'partly-cloudy', conditionText: 'Partly Cloudy', precipitation: 20 },
      { day: 'Thu', date: 'Mar 27', high: 52, low: 40, condition: 'sunny', conditionText: 'Clear Skies', precipitation: 5 },
    ],
  },
  'Tokyo': {
    current: {
      city: 'Tokyo',
      region: 'Kantō',
      country: 'Japan',
      temperature: 71,
      feelsLike: 73,
      condition: 'sunny',
      conditionText: 'Clear & Sunny',
      humidity: 45,
      windSpeed: 8,
      windDirection: 'S',
      uvIndex: 7,
      visibility: 12,
      pressure: 1022,
      dewPoint: 48,
      sunrise: '5:42 AM',
      sunset: '5:58 PM',
      lastUpdated: '7:30 AM JST',
    },
    forecast: [
      { day: 'Today', date: 'Mar 24', high: 73, low: 58, condition: 'sunny', conditionText: 'Clear & Sunny', precipitation: 0 },
      { day: 'Tue', date: 'Mar 25', high: 70, low: 56, condition: 'partly-cloudy', conditionText: 'Partly Cloudy', precipitation: 10 },
      { day: 'Wed', date: 'Mar 26', high: 68, low: 55, condition: 'rainy', conditionText: 'Scattered Rain', precipitation: 55 },
      { day: 'Thu', date: 'Mar 27', high: 72, low: 57, condition: 'partly-cloudy', conditionText: 'Mostly Sunny', precipitation: 15 },
      { day: 'Fri', date: 'Mar 28', high: 75, low: 60, condition: 'sunny', conditionText: 'Sunny', precipitation: 0 },
    ],
  },
};

export const availableCities = Object.keys(citiesWeather);

export function getGradientClass(condition: WeatherCondition): string {
  switch (condition) {
    case 'sunny':
      return 'weather-gradient-sunny';
    case 'cloudy':
    case 'foggy':
      return 'weather-gradient-cloudy';
    case 'rainy':
    case 'stormy':
      return 'weather-gradient-rainy';
    default:
      return 'weather-gradient';
  }
}
