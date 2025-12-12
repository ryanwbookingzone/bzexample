import React, { useState, useEffect } from 'react';
import { useStore } from '../../store/useStore';
import { 
  Users, 
  Clock, 
  Info, 
  CheckCircle, 
  XCircle, 
  Sofa, 
  Armchair, 
  Scaling as Bowling, 
  Axe, 
  Clapperboard, 
  ChevronLeft, 
  ChevronRight,
  ChevronsUpDown,
  RefreshCw,
  Plus
} from 'lucide-react';
import BowlingLaneMap from './venues/BowlingLaneMap';
import TableMap from './venues/TableMap';
import AxeThrowingMap from './venues/AxeThrowingMap';
import MovieTheaterMap from './venues/MovieTheaterMap';
import SeatLegend from './SeatLegend';
import SeatSelectionModal from './SeatSelectionModal';
import MovieTicketModal from './MovieTicketModal';

interface SeatMapViewProps {
  onBookingCreated?: (booking: any) => void;
}

export default function SeatMapView({ onBookingCreated }: SeatMapViewProps) {
  const [venueType, setVenueType] = useState<'tables' | 'bowling' | 'axe' | 'theater'>('bowling');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);
  const [showSeatSelection, setShowSeatSelection] = useState(false);
  const [showMovieTicketModal, setShowMovieTicketModal] = useState(false);
  const [selectedSeat, setSelectedSeat] = useState<string | null>(null);
  const [selectedMovie, setSelectedMovie] = useState<any | null>(null);
  const { bookings } = useStore();

  // Generate time slots for the day
  const timeSlots = Array.from({ length: 12 }, (_, i) => {
    const hour = i + 10; // Start at 10 AM
    return {
      id: `slot-${i}`,
      time: hour > 12 ? `${hour - 12}:00 PM` : `${hour}:00 AM`,
      available: Math.random() > 0.3 // Randomly set availability for demo
    };
  });

  // Sample movies data
  const movies = [
    {
      id: 'movie-1',
      title: 'Cosmic Adventure',
      genre: 'Sci-Fi',
      duration: '2h 15m',
      rating: 'PG-13',
      poster: 'https://images.pexels.com/photos/2510428/pexels-photo-2510428.jpeg?auto=compress&cs=tinysrgb&w=800',
      showTimes: ['10:30 AM', '1:15 PM', '4:00 PM', '7:30 PM', '10:15 PM']
    },
    {
      id: 'movie-2',
      title: 'Midnight Mystery',
      genre: 'Thriller',
      duration: '1h 58m',
      rating: 'R',
      poster: 'https://images.pexels.com/photos/2873486/pexels-photo-2873486.jpeg?auto=compress&cs=tinysrgb&w=800',
      showTimes: ['11:00 AM', '1:45 PM', '4:30 PM', '7:15 PM', '10:00 PM']
    },
    {
      id: 'movie-3',
      title: 'Summer Dreams',
      genre: 'Romance',
      duration: '1h 45m',
      rating: 'PG',
      poster: 'https://images.pexels.com/photos/3062541/pexels-photo-3062541.jpeg?auto=compress&cs=tinysrgb&w=800',
      showTimes: ['10:15 AM', '12:45 PM', '3:15 PM', '5:45 PM', '8:15 PM']
    },
    {
      id: 'movie-4',
      title: 'The Last Stand',
      genre: 'Action',
      duration: '2h 10m',
      rating: 'PG-13',
      poster: 'https://images.pexels.com/photos/2774546/pexels-photo-2774546.jpeg?auto=compress&cs=tinysrgb&w=800',
      showTimes: ['11:30 AM', '2:15 PM', '5:00 PM', '7:45 PM', '10:30 PM']
    }
  ];

  const handleDateChange = (direction: 'prev' | 'next') => {
    const newDate = new Date(selectedDate);
    newDate.setDate(selectedDate.getDate() + (direction === 'prev' ? -1 : 1));
    setSelectedDate(newDate);
  };

  const handleSeatSelect = (seatId: string) => {
    setSelectedSeat(seatId);
    setShowSeatSelection(true);
  };

  const handleMovieSelect = (movie: any) => {
    setSelectedMovie(movie);
    setShowMovieTicketModal(true);
  };

  const handleBookingConfirm = (bookingDetails: any) => {
    if (onBookingCreated) {
      onBookingCreated(bookingDetails);
    }
    setShowSeatSelection(false);
    setShowMovieTicketModal(false);
  };

  const renderVenueMap = () => {
    switch (venueType) {
      case 'bowling':
        return <BowlingLaneMap onSeatSelect={handleSeatSelect} />;
      case 'tables':
        return <TableMap onSeatSelect={handleSeatSelect} />;
      case 'axe':
        return <AxeThrowingMap onSeatSelect={handleSeatSelect} />;
      case 'theater':
        return <MovieTheaterMap onSeatSelect={handleSeatSelect} />;
      default:
        return null;
    }
  };

  const getVenueIcon = (type: string) => {
    switch (type) {
      case 'tables':
        return <Sofa className="w-5 h-5" />;
      case 'bowling':
        return <Bowling className="w-5 h-5" />;
      case 'axe':
        return <Axe className="w-5 h-5" />;
      case 'theater':
        return <Clapperboard className="w-5 h-5" />;
      default:
        return <Sofa className="w-5 h-5" />;
    }
  };

  return (
    <div className="h-full flex flex-col bg-white rounded-lg overflow-hidden shadow-soft">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 bg-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => handleDateChange('prev')}
              className="p-1.5 rounded-full hover:bg-gray-100 text-gray-600"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h2 className="text-lg font-semibold text-gray-800">
              {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
            </h2>
            <button 
              onClick={() => handleDateChange('next')}
              className="p-1.5 rounded-full hover:bg-gray-100 text-gray-600"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          
          <div className="flex gap-2">
            <button className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50">
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={() => setShowSeatSelection(true)}
              className="btn btn-primary px-3 py-1.5 text-sm flex items-center gap-1"
            >
              <Plus className="w-4 h-4" />
              New Booking
            </button>
          </div>
        </div>
        
        {/* Venue Type Selector */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setVenueType('bowling')}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
              venueType === 'bowling' 
                ? 'bg-primary-500 text-white' 
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Bowling className="w-4 h-4" />
            <span>Bowling Lanes</span>
          </button>
          <button
            onClick={() => setVenueType('tables')}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
              venueType === 'tables' 
                ? 'bg-primary-500 text-white' 
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Sofa className="w-4 h-4" />
            <span>Tables</span>
          </button>
          <button
            onClick={() => setVenueType('axe')}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
              venueType === 'axe' 
                ? 'bg-primary-500 text-white' 
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Axe className="w-4 h-4" />
            <span>Axe Throwing</span>
          </button>
          <button
            onClick={() => setVenueType('theater')}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
              venueType === 'theater' 
                ? 'bg-primary-500 text-white' 
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Clapperboard className="w-4 h-4" />
            <span>Movie Theater</span>
          </button>
        </div>
        
        {/* Time Slots */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {timeSlots.map(slot => (
            <button
              key={slot.id}
              onClick={() => setSelectedTimeSlot(slot.time)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                selectedTimeSlot === slot.time
                  ? 'bg-primary-500 text-white'
                  : slot.available
                    ? 'bg-white border border-gray-200 text-gray-700 hover:border-primary-300'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
              disabled={!slot.available}
            >
              {slot.time}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto p-4 bg-gray-50">
        {venueType === 'theater' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {movies.map(movie => (
              <div 
                key={movie.id} 
                className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-soft hover:shadow-medium transition-shadow cursor-pointer"
                onClick={() => handleMovieSelect(movie)}
              >
                <div className="aspect-[2/3] relative">
                  <img 
                    src={movie.poster} 
                    alt={movie.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute top-2 right-2 bg-black/70 text-white text-xs font-bold px-2 py-1 rounded">
                    {movie.rating}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 mb-1">{movie.title}</h3>
                  <div className="flex justify-between text-sm text-gray-500 mb-3">
                    <span>{movie.genre}</span>
                    <span>{movie.duration}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {movie.showTimes.slice(0, 3).map((time, index) => (
                      <span key={index} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                        {time}
                      </span>
                    ))}
                    {movie.showTimes.length > 3 && (
                      <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                        +{movie.showTimes.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col h-full">
            <div className="flex-1 bg-white rounded-lg border border-gray-200 p-4 mb-4">
              {renderVenueMap()}
            </div>
            <SeatLegend />
          </div>
        )}
      </div>

      {/* Seat Selection Modal */}
      {showSeatSelection && (
        <SeatSelectionModal
          venueType={venueType}
          seatId={selectedSeat || ''}
          onClose={() => setShowSeatSelection(false)}
          onConfirm={handleBookingConfirm}
        />
      )}

      {/* Movie Ticket Modal */}
      {showMovieTicketModal && selectedMovie && (
        <MovieTicketModal
          movie={selectedMovie}
          onClose={() => setShowMovieTicketModal(false)}
          onConfirm={handleBookingConfirm}
        />
      )}
    </div>
  );
}