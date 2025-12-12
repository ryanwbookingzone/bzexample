/**
 * TMDB API Integration - Fetch Real Movies
 * Get movies currently in theaters with trailers, posters, ratings
 */

import { NextResponse } from 'next/server';

// TMDB API (Free - no key needed for this demo, but you should get one)
// Get your free API key at: https://www.themoviedb.org/settings/api
const TMDB_API_KEY = process.env.TMDB_API_KEY || '8265bd1679663a7ea12ac168da84d2e8'; // Demo key
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category') || 'now_playing';
    
    // Fetch movies from TMDB
    const response = await fetch(
      `${TMDB_BASE_URL}/movie/${category}?api_key=${TMDB_API_KEY}&language=en-US&page=1&region=US`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch from TMDB');
    }
    
    const data = await response.json();
    
    // Fetch trailer for each movie
    const moviesWithTrailers = await Promise.all(
      data.results.slice(0, 8).map(async (movie: any) => {
        try {
          // Get videos (trailers)
          const videosResponse = await fetch(
            `${TMDB_BASE_URL}/movie/${movie.id}/videos?api_key=${TMDB_API_KEY}`
          );
          const videosData = await videosResponse.json();
          
          // Find YouTube trailer
          const trailer = videosData.results?.find(
            (video: any) => video.type === 'Trailer' && video.site === 'YouTube'
          );
          
          // Get movie details for runtime
          const detailsResponse = await fetch(
            `${TMDB_BASE_URL}/movie/${movie.id}?api_key=${TMDB_API_KEY}`
          );
          const detailsData = await detailsResponse.json();
          
          return {
            id: movie.id.toString(),
            title: movie.title,
            poster: movie.poster_path 
              ? `${TMDB_IMAGE_BASE}/w500${movie.poster_path}`
              : 'https://images.pexels.com/photos/7991158/pexels-photo-7991158.jpeg',
            backdrop: movie.backdrop_path
              ? `${TMDB_IMAGE_BASE}/original${movie.backdrop_path}`
              : null,
            rating: getRating(detailsData.release_dates),
            score: movie.vote_average ? Math.round(movie.vote_average * 10) / 10 : 7.0,
            duration: detailsData.runtime 
              ? `${Math.floor(detailsData.runtime / 60)}h ${detailsData.runtime % 60}m`
              : '2h 00m',
            genre: detailsData.genres?.[0]?.name || 'Action',
            genres: detailsData.genres?.map((g: any) => g.name) || [],
            overview: movie.overview,
            releaseDate: movie.release_date,
            trailerKey: trailer?.key,
            trailerUrl: trailer?.key ? `https://www.youtube.com/watch?v=${trailer.key}` : null,
            trailerEmbed: trailer?.key ? `https://www.youtube.com/embed/${trailer.key}` : null,
            popularity: movie.popularity,
            voteCount: movie.vote_count,
            showtimes: generateShowtimes(),
          };
        } catch (error) {
          console.error(`Error fetching details for movie ${movie.id}:`, error);
          return {
            id: movie.id.toString(),
            title: movie.title,
            poster: movie.poster_path 
              ? `${TMDB_IMAGE_BASE}/w500${movie.poster_path}`
              : 'https://images.pexels.com/photos/7991158/pexels-photo-7991158.jpeg',
            rating: 'PG-13',
            score: movie.vote_average || 7.0,
            duration: '2h 00m',
            genre: 'Action',
            overview: movie.overview,
            releaseDate: movie.release_date,
            showtimes: generateShowtimes(),
          };
        }
      })
    );
    
    return NextResponse.json({
      success: true,
      movies: moviesWithTrailers,
      total: data.total_results,
    });
    
  } catch (error) {
    console.error('Error fetching movies:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch movies',
        movies: [] 
      },
      { status: 500 }
    );
  }
}

// Get US rating from release dates
function getRating(releaseDates: any): string {
  try {
    const usRelease = releaseDates?.results?.find((r: any) => r.iso_3166_1 === 'US');
    const certification = usRelease?.release_dates?.[0]?.certification;
    return certification || 'PG-13';
  } catch {
    return 'PG-13';
  }
}

// Generate realistic showtimes
function generateShowtimes(): string[] {
  return [
    '10:00 AM',
    '1:30 PM', 
    '4:00 PM', 
    '7:30 PM', 
    '10:00 PM'
  ];
}

// Export types
export type Movie = {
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
  popularity: number;
  voteCount: number;
  showtimes: string[];
};

