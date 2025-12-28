'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { Film, Star, Clock, Play, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import { useExperienceBuilderStore } from '@/store/experience-builder-store';

interface Movie {
  id: string;
  title: string;
  poster: string;
  backdrop?: string;
  rating: string;
  score: number;
  duration: string;
  genre: string;
  genres?: string[];
  overview: string;
  releaseDate: string;
  trailerKey?: string;
  trailerUrl?: string | null;
  trailerEmbed?: string | null;
  showtimes: string[];
}

// Genre categories with icons
const GENRE_CATEGORIES = [
  { id: 'all', label: 'All Movies', icon: '🎬', color: 'bg-purple-600' },
  { id: 'action', label: 'Action', icon: '💥', color: 'bg-red-500' },
  { id: 'animation', label: 'Animation', icon: '🎨', color: 'bg-blue-500' },
  { id: 'comedy', label: 'Comedy', icon: '😂', color: 'bg-yellow-500' },
  { id: 'drama', label: 'Drama', icon: '🎭', color: 'bg-indigo-500' },
  { id: 'horror', label: 'Horror', icon: '👻', color: 'bg-gray-800' },
  { id: 'sci-fi', label: 'Sci-Fi', icon: '🚀', color: 'bg-cyan-500' },
  { id: 'thriller', label: 'Thriller', icon: '🔪', color: 'bg-orange-600' },
  { id: 'family', label: 'Family', icon: '👨‍👩‍👧‍👦', color: 'bg-green-500' },
];

export default function MoviesSection() {
  const { setActiveModal } = useExperienceBuilderStore();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [showTrailer, setShowTrailer] = useState<string | null>(null);
  const [selectedGenre, setSelectedGenre] = useState('all');
  const scrollContainer = React.useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    fetchMovies();
  }, []);
  
  const fetchMovies = async () => {
    try {
      const response = await fetch('/api/movies?category=now_playing');
      const data = await response.json();
      
      if (data.success) {
        setMovies(data.movies);
      } else {
        // Fallback to mock data
        setMovies(getMockMovies());
      }
    } catch (error) {
      console.error('Error fetching movies:', error);
      setMovies(getMockMovies());
    } finally {
      setLoading(false);
    }
  };
  
  const getMockMovies = (): Movie[] => [
    {
      id: 'mov-1',
      title: 'Space Odyssey',
      poster: 'https://images.pexels.com/photos/2169434/pexels-photo-2169434.jpeg',
      rating: 'PG-13',
      score: 8.5,
      duration: '2h 28m',
      genre: 'Sci-Fi',
      overview: 'An epic space adventure...',
      releaseDate: '2024-12-20',
      showtimes: ['10:00 AM', '12:30 PM', '1:30 PM', '3:00 PM', '4:00 PM', '6:30 PM', '7:30 PM', '10:00 PM'],
    },
  ];

  // Filter movies by selected genre
  const filteredMovies = useMemo(() => {
    if (selectedGenre === 'all') return movies;
    return movies.filter(movie => 
      movie.genre.toLowerCase().includes(selectedGenre.toLowerCase()) ||
      movie.genres?.some(g => g.toLowerCase().includes(selectedGenre.toLowerCase()))
    );
  }, [selectedGenre, movies]);

  // Get available genres from movies
  const availableGenres = useMemo(() => {
    const genreSet = new Set<string>();
    movies.forEach(movie => {
      if (movie.genre) genreSet.add(movie.genre.toLowerCase().split(',')[0].trim());
      movie.genres?.forEach(g => genreSet.add(g.toLowerCase()));
    });
    return Array.from(genreSet);
  }, [movies]);

  const scrollLeft = () => {
    if (scrollContainer.current) {
      scrollContainer.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainer.current) {
      scrollContainer.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };
  
  if (loading) {
    return (
      <div id="section-movies" className="bg-white rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Film size={24} className="text-purple-600" />
          <h2 className="text-2xl font-bold">Movies - Now in Theaters</h2>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="flex-shrink-0 w-64 bg-gray-200 rounded-lg overflow-hidden animate-pulse">
              <div className="h-96 bg-gray-300"></div>
              <div className="p-4 space-y-2">
                <div className="h-4 bg-gray-300 rounded"></div>
                <div className="h-3 bg-gray-300 rounded w-2/3"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  
  return (
    <div id="section-movies" className="bg-white rounded-xl p-6 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Film size={24} className="text-purple-600" />
          <h2 className="text-2xl font-bold">Movies - Now in Theaters</h2>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-600">Powered by TMDB</span>
          <div className="flex gap-2">
            <button
              onClick={scrollLeft}
              className="w-10 h-10 flex items-center justify-center bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-all shadow-md hover:shadow-lg active:scale-95"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={scrollRight}
              className="w-10 h-10 flex items-center justify-center bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-all shadow-md hover:shadow-lg active:scale-95"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Genre Tags - Mini Carousel at Top */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-4 scrollbar-thin scrollbar-thumb-purple-200">
        {GENRE_CATEGORIES.map(genre => {
          // Count movies that match this genre
          const count = genre.id === 'all' 
            ? movies.length 
            : movies.filter(m => 
                m.genre.toLowerCase().includes(genre.id) ||
                m.genres?.some(g => g.toLowerCase().includes(genre.id))
              ).length;
          
          // Only show genres that have movies (except 'all')
          if (genre.id !== 'all' && count === 0) return null;
          
          const isSelected = selectedGenre === genre.id;
          
          return (
            <button
              key={genre.id}
              onClick={() => setSelectedGenre(genre.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm whitespace-nowrap transition-all ${
                isSelected
                  ? `${genre.color} text-white shadow-lg scale-105`
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200'
              }`}
            >
              <span className="text-lg">{genre.icon}</span>
              <span>{genre.label}</span>
              {count > 0 && (
                <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                  isSelected ? 'bg-white/20' : 'bg-gray-200'
                }`}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>
      
      {/* Horizontal Scroll */}
      <div 
        ref={scrollContainer}
        className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
      >
        {filteredMovies.map(movie => (
          <div key={movie.id} className="flex-shrink-0 w-64 bg-gray-50 rounded-lg overflow-hidden hover:shadow-xl transition-shadow group">
            {/* Poster */}
            <div className="h-96 bg-gradient-to-br from-purple-100 to-blue-100 relative overflow-hidden">
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.pexels.com/photos/7991158/pexels-photo-7991158.jpeg';
                }}
              />
              
              {/* Overlay with trailer button */}
              {movie.trailerKey && (
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all duration-300 flex items-center justify-center">
                  <button
                    onClick={() => setShowTrailer(movie.trailerEmbed || null)}
                    className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-0 group-hover:scale-100"
                  >
                    <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors shadow-2xl">
                      <Play size={28} className="text-white ml-1" fill="white" />
                    </div>
                    <div className="text-white text-sm font-medium mt-2">Watch Trailer</div>
                  </button>
                </div>
              )}
              
              {/* Rating Badge */}
              <div className="absolute top-3 right-3 bg-black/80 rounded-lg px-3 py-1 flex items-center gap-1">
                <Star size={14} className="text-yellow-400 fill-yellow-400" />
                <span className="text-white font-bold text-sm">{movie.score}</span>
              </div>
              
              {/* MPAA Rating */}
              <div className="absolute top-3 left-3 bg-white/90 rounded-lg px-3 py-1">
                <span className="font-bold text-sm">{movie.rating}</span>
              </div>
              
              {/* Release Date */}
              {movie.releaseDate && (
                <div className="absolute bottom-3 left-3 bg-purple-600/90 rounded-lg px-3 py-1">
                  <span className="text-white text-xs font-medium">
                    {new Date(movie.releaseDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                </div>
              )}
            </div>
            
            {/* Info */}
            <div className="p-4">
              <h3 className="font-bold text-lg mb-2 truncate" title={movie.title}>
                {movie.title}
              </h3>
              
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                <span className="truncate">{movie.genre}</span>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Clock size={14} />
                  <span>{movie.duration}</span>
                </div>
              </div>
              
              {/* Overview */}
              {movie.overview && (
                <p className="text-xs text-gray-600 mb-3 line-clamp-2">
                  {movie.overview}
                </p>
              )}
              
              {/* Trailer Link */}
              {movie.trailerUrl && (
                <a
                  href={movie.trailerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs text-red-600 hover:text-red-700 font-medium mb-3"
                >
                  <Play size={12} />
                  Watch Trailer
                  <ExternalLink size={10} />
                </a>
              )}
              
              {/* Showtimes - 8 times in 3 columns */}
              <div className="grid grid-cols-3 gap-2 mb-3">
                {movie.showtimes.slice(0, 8).map((time, idx) => (
                  <div
                    key={idx}
                    onClick={() => setActiveModal('cinema_seats', { ...movie, selectedShowtime: time })}
                    className="px-2 py-2 bg-gray-100 hover:bg-purple-100 rounded-lg text-xs font-medium text-center transition-colors cursor-pointer"
                  >
                    {time}
                  </div>
                ))}
              </div>
              
              {/* Select Seats Button */}
              <button
                onClick={() => setActiveModal('cinema_seats', movie)}
                className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-bold hover:from-purple-700 hover:to-blue-700 transition-all shadow-md hover:shadow-lg"
              >
                Select Seats
              </button>
            </div>
          </div>
        ))}

        {filteredMovies.length === 0 && (
          <div className="flex-1 text-center py-12">
            <Film size={48} className="mx-auto text-gray-300 mb-3" />
            <p className="text-gray-500">No movies found in this genre</p>
          </div>
        )}
      </div>
      
      {/* Trailer Modal */}
      {showTrailer && (
        <div 
          className="fixed inset-0 bg-black/90 z-[60] flex items-center justify-center p-6 animate-fadeIn"
          onClick={() => setShowTrailer(null)}
        >
          <div 
            className="relative w-full max-w-5xl aspect-video bg-black rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowTrailer(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center transition-colors"
            >
              <span className="text-white text-xl font-bold">×</span>
            </button>
            <iframe
              src={`${showTrailer}?autoplay=1`}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
}
