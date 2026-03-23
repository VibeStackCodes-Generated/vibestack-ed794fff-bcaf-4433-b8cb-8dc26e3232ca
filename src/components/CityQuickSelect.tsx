import { MapPin } from 'lucide-react';
import { availableCities } from '@/lib/weatherData';
import { motion } from 'framer-motion';

interface CityQuickSelectProps {
  currentCity: string;
  onCityChange: (city: string) => void;
}

export function CityQuickSelect({ currentCity, onCityChange }: CityQuickSelectProps) {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {availableCities.map((city) => (
        <motion.button
          key={city}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onCityChange(city)}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
            city === currentCity
              ? 'bg-white/25 text-white border border-white/30 shadow-lg shadow-cyan-500/10'
              : 'bg-white/8 text-white/60 border border-white/10 hover:bg-white/15 hover:text-white/90'
          }`}
        >
          <MapPin size={13} />
          {city}
        </motion.button>
      ))}
    </div>
  );
}
