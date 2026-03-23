import { useState, useCallback } from 'react';
import { CitySearch } from '@/components/CitySearch';
import { CityQuickSelect } from '@/components/CityQuickSelect';
import { CurrentConditions } from '@/components/CurrentConditions';
import { ForecastRow } from '@/components/ForecastRow';
import { DetailsGrid } from '@/components/DetailsGrid';
import { citiesWeather, getGradientClass } from '@/lib/weatherData';
import { motion, AnimatePresence } from 'framer-motion';
import { CloudSun } from 'lucide-react';

export default function Index() {
  const [selectedCity, setSelectedCity] = useState('San Francisco');
  const cityWeather = citiesWeather[selectedCity];

  const handleCityChange = useCallback((city: string) => {
    setSelectedCity(city);
  }, []);

  const gradientClass = getGradientClass(cityWeather.current.condition);

  return (
    <div className={`min-h-screen ${gradientClass} transition-all duration-700`}>
      {/* Ambient background effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-cyan-400/8 blur-3xl pulse-slow" />
        <div className="absolute bottom-[-15%] left-[-10%] w-[600px] h-[600px] rounded-full bg-blue-500/8 blur-3xl pulse-slow" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-[40%] left-[50%] w-[300px] h-[300px] rounded-full bg-sky-300/5 blur-3xl pulse-slow" style={{ animationDelay: '3s' }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center gap-5 mb-8"
        >
          <div className="flex items-center gap-2.5">
            <CloudSun size={28} className="text-cyan-300" />
            <h1 className="text-xl font-bold text-white tracking-tight">WeatherVue</h1>
          </div>

          <CitySearch currentCity={selectedCity} onCityChange={handleCityChange} />
          <CityQuickSelect currentCity={selectedCity} onCityChange={handleCityChange} />
        </motion.header>

        {/* Main Content */}
        <AnimatePresence mode="wait">
          <motion.main
            key={selectedCity}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-5"
          >
            {/* Current Conditions */}
            <CurrentConditions weather={cityWeather.current} />

            {/* 5-Day Forecast */}
            <ForecastRow forecast={cityWeather.forecast} />

            {/* Details Grid */}
            <DetailsGrid weather={cityWeather.current} />
          </motion.main>
        </AnimatePresence>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-10 pb-6"
        >
          <p className="text-white/30 text-xs">
            WeatherVue Dashboard &middot; Data for demonstration purposes
          </p>
        </motion.footer>
      </div>
    </div>
  );
}
