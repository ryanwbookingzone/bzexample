'use client';

/**
 * Cinema Movies Page
 * Browse and select movies/showtimes
 */

import React, { useState } from 'react';
import { Film, Clock, Star, Calendar } from 'lucide-react';
import Link from 'next/link';

interface Movie {
  id: string;
  title: string;
  genre: string;
  rating: string;
  duration: string;
  poster: string;
  rating_score: number;
  showtimes: string[];
}

export default function CinemaMoviesPage() {
  const [selectedGenre, setSelectedGenre] = useState('All');

  // Mock movies - TODO: Fetch from Supabase
  const movies: Movie[] = [
    {
      id: '1',
      title: 'The Last Stand',
      genre: 'Action',
      rating: 'PG-13',
      duration: '2h 15m',
      poster: 'https://images.pexels.com/photos/7991158/pexels-photo-7991158.jpeg',
      rating_score: 8.5,
      showtimes: ['1:30 PM', '4:00 PM', '7:30 PM', '10:00 PM']
    },
    {
      id: '2',
      title: 'Love in Paris',
      genre: 'Romance',
      rating: 'PG',
      duration: '1h 55m',
      poster: 'https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg',
      rating_score: 7.2,
      showtimes: ['2:00 PM', '5:00 PM', '8:00 PM']
    },
    {
      id: '3',
      title: 'Space Odyssey',
      genre: 'Sci-Fi',
      rating: 'PG-13',
      duration: '2h 30m',
      poster: 'https://images.pexels.com/photos/2169434/pexels-photo-2169434.jpeg',
      rating_score: 9.1,
      showtimes: ['12:00 PM', '3:30 PM', '7:00 PM', '10:30 PM']
    },
    {
      id: '4',
      title: 'Laugh Out Loud',
      genre: 'Comedy',
      rating: 'R',
      duration: '1h 45m',
      poster: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg',
      rating_score: 7.8,
      showtimes: ['1:00 PM', '3:45 PM', '6:30 PM', '9:15 PM']
    }
  ];

  const genres = ['All', ...Array.from(new Set(movies.map(m => m.genre)))];

  const filteredMovies = selectedGenre === 'All' 
    ? movies 
    : movies.filter(m => m.genre === selectedGenre);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Film size={32} className="text-purple-600" />
            <h1 className="text-4xl font-bold text-gray-900">Now Showing</h1>
          </div>
          <p className="text-gray-600">Select a movie and choose your seats</p>
        </div>

        {/* Genre Filter */}
        <div className="mb-8">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {genres.map(genre => (
              <button
                key={genre}
                onClick={() => setSelectedGenre(genre)}
                className={`px-6 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                  selectedGenre === genre
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        {/* Movies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredMovies.map(movie => (
            <div key={movie.id} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow">
              {/* Movie Poster */}
              <div className="aspect-[2/3] relative overflow-hidden bg-gray-200">
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="450"%3E%3Crect fill="%23ddd" width="300" height="450"/%3E%3C/svg%3E';
                  }}
                />
                <div className="absolute top-4 right-4 bg-black/80 rounded-lg px-3 py-1 flex items-center gap-1">
                  <Star size={16} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-white font-bold">{movie.rating_score}</span>
                </div>
                <div className="absolute top-4 left-4 bg-white/90 rounded-lg px-3 py-1">
                  <span className="font-bold text-gray-900">{movie.rating}</span>
                </div>
              </div>

              {/* Movie Info */}
              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">
                  {movie.title}
                </h3>
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                  <span className="flex items-center gap-1">
                    <Film size={14} />
                    {movie.genre}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {movie.duration}
                  </span>
                </div>

                {/* Showtimes */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                    <Calendar size={14} />
                    <span className="font-medium">Showtimes Today</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {movie.showtimes.slice(0, 4).map((time, idx) => (
                      <Link
                        key={idx}
                        href="/cinema/seat-selection"
                        className="px-3 py-2 bg-gray-100 hover:bg-purple-600 hover:text-white rounded-lg text-center text-sm font-medium transition-colors"
                      >
                        {time}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Book Button */}
                <Link
                  href="/cinema/seat-selection"
                  className="block w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-bold text-center hover:from-purple-700 hover:to-blue-700 transition-all"
                >
                  Select Seats
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

