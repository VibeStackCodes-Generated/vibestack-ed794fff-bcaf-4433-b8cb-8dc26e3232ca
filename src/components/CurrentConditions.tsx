import { MapPin, Sunrise, Sunset } from 'lucide-react';
import { WeatherIcon } from './WeatherIcon';
import type { CurrentWeather } from '@/lib/weatherData';
import { motion } from 'framer-motion';

interface CurrentConditionsProps {
  weather: CurrentWeather;
}

export function CurrentConditions({ weather }: CurrentConditionsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card-strong p-6 sm:p-8 text-center"
    >
      <div className="flex items-center justify-center gap-2 mb-1">
        <MapPin size={16} className="text-cyan-300" />
        <span className="text-white/80 text-sm font-medium">
          {weather.city}, {weather.region}
        </span>
      </div>
      <p className="text-white/50 text-xs mb-6">Updated {weather.lastUpdated}</p>

      <div className="flex flex-col items-center gap-2 mb-4">
        <div className="float-animation">
          <WeatherIcon condition={weather.condition} size={80} className="drop-shadow-lg" />
        </div>
        <p className="text-white/90 text-lg font-medium mt-2">{weather.conditionText}</p>
      </div>

      <div className="flex items-start justify-center mb-2">
        <motion.span
          key={weather.temperature}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, type: 'spring' }}
          className="text-8xl sm:text-9xl font-extralight text-white temp-glow tracking-tighter"
        >
          {weather.temperature}
        </motion.span>
        <span className="text-3xl sm:text-4xl font-light text-white/60 mt-4">°F</span>
      </div>

      <p className="text-white/60 text-sm mb-6">
        Feels like {weather.feelsLike}°F
      </p>

      <div className="flex items-center justify-center gap-8 pt-4 border-t border-white/10">
        <div className="flex items-center gap-2">
          <Sunrise size={18} className="text-amber-300" />
          <div className="text-left">
            <p className="text-white/50 text-xs">Sunrise</p>
            <p className="text-white text-sm font-medium">{weather.sunrise}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Sunset size={18} className="text-orange-400" />
          <div className="text-left">
            <p className="text-white/50 text-xs">Sunset</p>
            <p className="text-white text-sm font-medium">{weather.sunset}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
