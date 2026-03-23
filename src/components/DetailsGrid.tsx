import {
  Droplets,
  Wind,
  Sun,
  Eye,
  Gauge,
  Thermometer,
} from 'lucide-react';
import type { CurrentWeather } from '@/lib/weatherData';
import { motion } from 'framer-motion';

interface DetailsGridProps {
  weather: CurrentWeather;
}

interface DetailCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  subtext?: string;
  index: number;
}

function DetailCard({ icon, label, value, subtext, index }: DetailCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.2 + index * 0.05 }}
      className="glass-card p-4 sm:p-5 flex flex-col gap-3 hover:bg-white/15 transition-all duration-300 group"
    >
      <div className="flex items-center gap-2">
        <div className="text-white/50 group-hover:text-cyan-300 transition-colors">
          {icon}
        </div>
        <span className="text-white/50 text-xs font-semibold uppercase tracking-wider">{label}</span>
      </div>
      <div>
        <p className="text-white text-2xl font-semibold">{value}</p>
        {subtext && <p className="text-white/40 text-xs mt-1">{subtext}</p>}
      </div>
    </motion.div>
  );
}

function getUvLabel(uv: number): string {
  if (uv <= 2) return 'Low';
  if (uv <= 5) return 'Moderate';
  if (uv <= 7) return 'High';
  if (uv <= 10) return 'Very High';
  return 'Extreme';
}

function getHumidityLabel(humidity: number): string {
  if (humidity < 30) return 'Dry conditions';
  if (humidity < 60) return 'Comfortable';
  if (humidity < 80) return 'Slightly humid';
  return 'Very humid';
}

export function DetailsGrid({ weather }: DetailsGridProps) {
  const details = [
    {
      icon: <Droplets size={16} />,
      label: 'Humidity',
      value: `${weather.humidity}%`,
      subtext: getHumidityLabel(weather.humidity),
    },
    {
      icon: <Wind size={16} />,
      label: 'Wind',
      value: `${weather.windSpeed} mph`,
      subtext: `Direction: ${weather.windDirection}`,
    },
    {
      icon: <Sun size={16} />,
      label: 'UV Index',
      value: `${weather.uvIndex}`,
      subtext: getUvLabel(weather.uvIndex),
    },
    {
      icon: <Eye size={16} />,
      label: 'Visibility',
      value: `${weather.visibility} mi`,
      subtext: weather.visibility >= 10 ? 'Excellent' : weather.visibility >= 5 ? 'Good' : 'Poor',
    },
    {
      icon: <Gauge size={16} />,
      label: 'Pressure',
      value: `${weather.pressure}`,
      subtext: 'hPa (millibars)',
    },
    {
      icon: <Thermometer size={16} />,
      label: 'Feels Like',
      value: `${weather.feelsLike}°F`,
      subtext: weather.feelsLike < weather.temperature ? 'Cooler than actual' : weather.feelsLike > weather.temperature ? 'Warmer than actual' : 'Same as actual',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 }}
    >
      <h3 className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-4 px-1">Weather Details</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {details.map((detail, index) => (
          <DetailCard key={detail.label} {...detail} index={index} />
        ))}
      </div>
    </motion.div>
  );
}
