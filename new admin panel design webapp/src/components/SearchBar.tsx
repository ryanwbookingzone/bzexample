import React from 'react';
import { Search, MapPin, Calendar } from 'lucide-react';

const SearchBar = () => {
  return (
    <div className="bg-white/10 backdrop-blur-md rounded-lg p-3 md:p-4 w-full max-w-4xl mx-auto flex flex-col gap-3 md:flex-row md:gap-4 border border-white/20">
      <div className="flex items-center gap-2 border-b border-white/20 pb-3 md:pb-0 md:border-b-0 md:border-r md:pr-4">
        <Search className="w-5 h-5 text-blue-400" />
        <input
          type="text"
          placeholder="Search activities, venues, or events"
          className="w-full bg-transparent outline-none text-white placeholder-gray-400 text-sm md:text-base"
        />
      </div>
      <div className="flex items-center gap-2 border-b border-white/20 pb-3 md:pb-0 md:border-b-0 md:border-r md:pr-4">
        <MapPin className="w-5 h-5 text-blue-400" />
        <input
          type="text"
          placeholder="Location"
          className="w-full bg-transparent outline-none text-white placeholder-gray-400 text-sm md:text-base"
        />
      </div>
      <div className="flex items-center gap-2">
        <Calendar className="w-5 h-5 text-blue-400" />
        <input
          type="text"
          placeholder="Select dates"
          className="w-full bg-transparent outline-none text-white placeholder-gray-400 text-sm md:text-base"
        />
      </div>
      <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-colors text-sm md:text-base">
        Search
      </button>
    </div>
  );
};

export default SearchBar;