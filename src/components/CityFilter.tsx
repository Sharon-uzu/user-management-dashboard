import React from 'react';
import { MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';

const CityFilter: React.FC = () => {
  const { state, setCityFilter } = useApp();

  const cities = Array.from(new Set(state.users.map(user => user.address.city))).sort();

  return (
    <div className="relative">
      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
      <select
        value={state.cityFilter}
        onChange={(e) => setCityFilter(e.target.value)}
        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none bg-white cursor-pointer"
      >
        <option value="">All Cities</option>
        {cities.map(city => (
          <option key={city} value={city}>{city}</option>
        ))}
      </select>
    </div>
  );
};

export default CityFilter;