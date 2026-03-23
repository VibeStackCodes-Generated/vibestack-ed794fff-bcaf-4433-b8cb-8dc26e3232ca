import { useState, useRef, useEffect } from 'react';
import { Search, MapPin, X } from 'lucide-react';
import { availableCities } from '@/lib/weatherData';
import { motion, AnimatePresence } from 'framer-motion';

interface CitySearchProps {
  currentCity: string;
  onCityChange: (city: string) => void;
}

export function CitySearch({ currentCity, onCityChange }: CitySearchProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const filteredCities = availableCities.filter((city) =>
    city.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setIsFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (city: string) => {
    onCityChange(city);
    setQuery('');
    setIsOpen(false);
    setIsFocused(false);
    inputRef.current?.blur();
  };

  const handleClear = () => {
    setQuery('');
    inputRef.current?.focus();
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      <div
        className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 ${
          isFocused
            ? 'bg-white/25 border border-white/40 shadow-lg shadow-black/10'
            : 'bg-white/12 border border-white/18 hover:bg-white/18'
        }`}
      >
        <Search size={18} className="text-white/60 shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => {
            setIsFocused(true);
            setIsOpen(true);
          }}
          placeholder={`Search cities... (current: ${currentCity})`}
          className="flex-1 bg-transparent text-white placeholder-white/50 outline-none text-sm font-medium"
        />
        {query && (
          <button onClick={handleClear} className="text-white/50 hover:text-white/80 transition-colors">
            <X size={16} />
          </button>
        )}
      </div>

      <AnimatePresence>
        {isOpen && filteredCities.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-2 rounded-xl overflow-hidden z-50 bg-slate-800/95 backdrop-blur-xl border border-white/15 shadow-2xl"
          >
            {filteredCities.map((city) => (
              <button
                key={city}
                onClick={() => handleSelect(city)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-all duration-150 hover:bg-white/10 ${
                  city === currentCity ? 'bg-white/8' : ''
                }`}
              >
                <MapPin size={16} className="text-cyan-400 shrink-0" />
                <span className="text-white font-medium text-sm">{city}</span>
                {city === currentCity && (
                  <span className="ml-auto text-xs text-cyan-400 font-medium">Current</span>
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
