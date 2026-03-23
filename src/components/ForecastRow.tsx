import { WeatherIcon } from './WeatherIcon';
import { Droplets } from 'lucide-react';
import type { ForecastDay } from '@/lib/weatherData';
import { motion } from 'framer-motion';

interface ForecastRowProps {
  forecast: ForecastDay[];
}

export function ForecastRow({ forecast }: ForecastRowProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="glass-card p-5 sm:p-6"
    >
      <h3 className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-4">5-Day Forecast</h3>
      <div className="space-y-1">
        {forecast.map((day, index) => (
          <motion.div
            key={day.day}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
            className={`flex items-center gap-3 py-3 px-2 rounded-xl transition-colors hover:bg-white/5 ${
              index < forecast.length - 1 ? 'border-b border-white/5' : ''
            }`}
          >
            <div className="w-16 sm:w-20">
              <p className={`text-sm font-semibold ${day.day === 'Today' ? 'text-cyan-300' : 'text-white'}`}>
                {day.day}
              </p>
              <p className="text-white/40 text-xs">{day.date}</p>
            </div>

            <div className="flex items-center gap-1.5 w-14">
              <Droplets size={12} className="text-blue-300/70" />
              <span className="text-blue-300/80 text-xs font-medium">{day.precipitation}%</span>
            </div>

            <div className="flex-1 flex justify-center">
              <WeatherIcon condition={day.condition} size={26} />
            </div>

            <div className="flex items-center gap-3 w-24 justify-end">
              <span className="text-white font-semibold text-sm">{day.high}°</span>
              <div className="w-16 h-1.5 rounded-full bg-white/10 overflow-hidden hidden sm:block">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-400 to-cyan-300"
                  style={{ width: `${((day.high - day.low) / 30) * 100}%`, marginLeft: `${((day.low - 20) / 60) * 100}%` }}
                />
              </div>
              <span className="text-white/50 font-medium text-sm">{day.low}°</span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
