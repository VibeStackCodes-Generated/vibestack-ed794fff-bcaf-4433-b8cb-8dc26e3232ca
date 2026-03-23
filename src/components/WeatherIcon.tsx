import {
  Sun,
  Cloud,
  CloudSun,
  CloudRain,
  CloudLightning,
  Snowflake,
  CloudFog,
  Wind,
} from 'lucide-react';
import type { WeatherCondition } from '@/lib/weatherData';

interface WeatherIconProps {
  condition: WeatherCondition;
  size?: number;
  className?: string;
}

export function WeatherIcon({ condition, size = 24, className = '' }: WeatherIconProps) {
  const iconProps = { size, className };

  switch (condition) {
    case 'sunny':
      return <Sun {...iconProps} className={`text-amber-300 ${className}`} />;
    case 'partly-cloudy':
      return <CloudSun {...iconProps} className={`text-sky-200 ${className}`} />;
    case 'cloudy':
      return <Cloud {...iconProps} className={`text-slate-300 ${className}`} />;
    case 'rainy':
      return <CloudRain {...iconProps} className={`text-blue-300 ${className}`} />;
    case 'stormy':
      return <CloudLightning {...iconProps} className={`text-purple-300 ${className}`} />;
    case 'snowy':
      return <Snowflake {...iconProps} className={`text-cyan-200 ${className}`} />;
    case 'foggy':
      return <CloudFog {...iconProps} className={`text-gray-300 ${className}`} />;
    case 'windy':
      return <Wind {...iconProps} className={`text-teal-300 ${className}`} />;
    default:
      return <Sun {...iconProps} className={`text-amber-300 ${className}`} />;
  }
}
