import React from 'react';
import { Clapperboard, Clock, Users, Film } from 'lucide-react';

interface Theater {
  id: string;
  name: string;
  capacity: number;
  currentMovie: string;
  nextShowtime: string;
}

interface TheaterListProps {
  theaters: Theater[];
  onTheaterSelect: (theaterId: string) => void;
}

export default function TheaterList({ theaters, onTheaterSelect }: TheaterListProps) {
  return (
    <div className="h-full">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <Clapperboard className="w-5 h-5 text-primary-500" />
        Movie Theaters
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {theaters.map(theater => (
          <div
            key={theater.id}
            onClick={() => onTheaterSelect(theater.id)}
            className="bg-white border border-gray-200 rounded-lg p-4 hover:border-primary-300 hover:shadow-md transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600">
                <Film className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 text-lg">{theater.name}</h4>
                <p className="text-xs text-gray-500">Now Playing</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="bg-gray-50 p-2 rounded-lg">
                <p className="text-sm font-medium text-gray-800">{theater.currentMovie}</p>
                <div className="flex items-center justify-between mt-1">
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Clock className="w-3 h-3" />
                    <span>Next: {theater.nextShowtime}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Users className="w-3 h-3" />
                    <span>Capacity: {theater.capacity}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-1">
                {['1:00 PM', '3:30 PM', '6:00 PM', '8:30 PM'].map((time, index) => (
                  <span key={index} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                    {time}
                  </span>
                ))}
              </div>
              
              <button className="w-full py-2 text-sm bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
                View Seating
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}