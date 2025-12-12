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
  Plus,
  Building2,
  MapPin,
  ListChecks,
  ArrowLeft
} from 'lucide-react';
import BowlingLaneMap from './venues/BowlingLaneMap';
import TableMap from './venues/TableMap';
import AxeThrowingMap from './venues/AxeThrowingMap';
import MovieTheaterMap from './venues/MovieTheaterMap';
import BuildingOverview from './venues/BuildingOverview';
import TheaterList from './venues/TheaterList';
import VenueLegend from './VenueLegend';
import VenueSelectionModal from './VenueSelectionModal';
import MovieTicketModal from './MovieTicketModal';
import WaitlistModal from './WaitlistModal';
import TheaterSeatMap from './venues/TheaterSeatMap';
import BookingDetailModal from './BookingDetailModal';

interface VenueMapViewProps {
  onBookingCreated?: (booking: any) => void;
}

export default function VenueMapView({ onBookingCreated }: VenueMapViewProps) {
  const [venueType, setVenueType] = useState<'overview' | 'tables' | 'bowling' | 'axe' | 'theater'>('overview');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);
  const [showVenueSelection, setShowVenueSelection] = useState(false);
  const [showMovieTicketModal, setShowMovieTicketModal] = useState(false);
  const [showWaitlistModal, setShowWaitlistModal] = useState(false);
  const [showBookingDetail, setShowBookingDetail] = useState(false);
  const [selectedVenue, setSelectedVenue] = useState<string | null>(null);
  const [selectedMovie, setSelectedMovie] = useState<any | null>(null);
  const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);
  const [waitlistType, setWaitlistType] = useState<'tables' | 'bowling' | 'axe' | 'theater'>('tables');
  const [selectedTheater, setSelectedTheater] = useState<string | null>(null);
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
      showTimes: ['10:30 AM', '1:15 PM', '4:00 PM', '7:30 PM', '10:15 PM'],
      theater: 'Theater 1'
    },
    {
      id: 'movie-2',
      title: 'Midnight Mystery',
      genre: 'Thriller',
      duration: '1h 58m',
      rating: 'R',
      poster: 'https://images.pexels.com/photos/2873486/pexels-photo-2873486.jpeg?auto=compress&cs=tinysrgb&w=800',
      showTimes: ['11:00 AM', '1:45 PM', '4:30 PM', '7:15 PM', '10:00 PM'],
      theater: 'Theater 2'
    },
    {
      id: 'movie-3',
      title: 'Summer Dreams',
      genre: 'Romance',
      duration: '1h 45m',
      rating: 'PG',
      poster: 'https://images.pexels.com/photos/3062541/pexels-photo-3062541.jpeg?auto=compress&cs=tinysrgb&w=800',
      showTimes: ['10:15 AM', '12:45 PM', '3:15 PM', '5:45 PM', '8:15 PM'],
      theater: 'Theater 3'
    },
    {
      id: 'movie-4',
      title: 'The Last Stand',
      genre: 'Action',
      duration: '2h 10m',
      rating: 'PG-13',
      poster: 'https://images.pexels.com/photos/2774546/pexels-photo-2774546.jpeg?auto=compress&cs=tinysrgb&w=800',
      showTimes: ['11:30 AM', '2:15 PM', '5:00 PM', '7:45 PM', '10:30 PM'],
      theater: 'Theater 4'
    }
  ];

  // Sample theaters
  const theaters = [
    { id: 'theater-1', name: 'Theater 1', capacity: 180, currentMovie: 'Cosmic Adventure', nextShowtime: '4:00 PM' },
    { id: 'theater-2', name: 'Theater 2', capacity: 150, currentMovie: 'Midnight Mystery', nextShowtime: '4:30 PM' },
    { id: 'theater-3', name: 'Theater 3', capacity: 120, currentMovie: 'Summer Dreams', nextShowtime: '3:15 PM' },
    { id: 'theater-4', name: 'Theater 4', capacity: 200, currentMovie: 'The Last Stand', nextShowtime: '5:00 PM' },
    { id: 'theater-5', name: 'Theater 5', capacity: 100, currentMovie: 'Adventure Quest', nextShowtime: '6:30 PM' },
    { id: 'theater-6', name: 'Theater 6', capacity: 160, currentMovie: 'Mystery Island', nextShowtime: '7:15 PM' }
  ];

  const handleDateChange = (direction: 'prev' | 'next') => {
    const newDate = new Date(selectedDate);
    newDate.setDate(selectedDate.getDate() + (direction === 'prev' ? -1 : 1));
    setSelectedDate(newDate);
  };

  const handleVenueSelect = (venueId: string) => {
    // For demo purposes, we'll use a random booking ID
    // In a real app, you would look up the actual booking for this venue
    setSelectedVenue(venueId);
    setShowVenueSelection(true);
  };

  const handleMovieSelect = (movie: any) => {
    setSelectedMovie(movie);
    setShowMovieTicketModal(true);
  };

  const handleBookingConfirm = (bookingDetails: any) => {
    if (onBookingCreated) {
      onBookingCreated(bookingDetails);
    }
    setShowVenueSelection(false);
    setShowMovieTicketModal(false);
    setShowWaitlistModal(false);
  };

  const handleWaitlistOpen = (type: 'tables' | 'bowling' | 'axe' | 'theater') => {
    setWaitlistType(type);
    setShowWaitlistModal(true);
  };

  const handleAreaClick = (areaId: string) => {
    // Extract the venue type from the area ID
    const type = areaId.split('-')[0];
    
    switch (type) {
      case 'bowling':
        setVenueType('bowling');
        break;
      case 'restaurant':
        setVenueType('tables');
        break;
      case 'axe':
        setVenueType('axe');
        break;
      case 'theater':
        setVenueType('theater');
        break;
      default:
        break;
    }
  };

  const handleTheaterSelect = (theaterId: string) => {
    setSelectedTheater(theaterId);
  };

  const handleBackToOverview = () => {
    setVenueType('overview');
    setSelectedTheater(null);
  };

  const handleBackToTheaterList = () => {
    setSelectedTheater(null);
  };

  const handleEditOrder = (bookingId: string) => {
    // In a real app, this would navigate to the POS system with the booking loaded
    console.log('Editing order for booking:', bookingId);
  };

  const renderVenueMap = () => {
    if (venueType === 'overview') {
      return <BuildingOverview onAreaClick={handleAreaClick} />;
    }
    
    if (venueType === 'theater') {
      if (selectedTheater) {
        return <TheaterSeatMap theaterId={selectedTheater} onVenueSelect={handleVenueSelect} onBack={handleBackToTheaterList} />;
      } else {
        return <TheaterList theaters={theaters} onTheaterSelect={handleTheaterSelect} />;
      }
    }
    
    switch (venueType) {
      case 'bowling':
        return <BowlingLaneMap onVenueSelect={handleVenueSelect} />;
      case 'tables':
        return <TableMap onVenueSelect={handleVenueSelect} />;
      case 'axe':
        return <AxeThrowingMap onVenueSelect={handleVenueSelect} />;
      default:
        return null;
    }
  };

  const getVenueIcon = (type: string) => {
    switch (type) {
      case 'overview':
        return <Building2 className="w-5 h-5" />;
      case 'tables':
        return <Sofa className="w-5 h-5" />;
      case 'bowling':
        return <Bowling className="w-5 h-5" />;
      case 'axe':
        return <Axe className="w-5 h-5" />;
      case 'theater':
        return <Clapperboard className="w-5 h-5" />;
      default:
        return <Building2 className="w-5 h-5" />;
    }
  };

  return (
    <div className="h-full flex flex-col bg-white rounded-lg overflow-hidden shadow-soft">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 bg-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            {venueType !== 'overview' && (
              <button 
                onClick={handleBackToOverview}
                className="p-1.5 rounded-full hover:bg-gray-100 text-gray-600"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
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
            <button 
              onClick={() => setShowWaitlistModal(true)}
              className="btn btn-outline px-3 py-1.5 text-sm flex items-center gap-1"
            >
              <ListChecks className="w-4 h-4" />
              Waitlist
            </button>
            <button className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50">
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={() => setShowVenueSelection(true)}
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
            onClick={() => setVenueType('overview')}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
              venueType === 'overview' 
                ? 'bg-primary-500 text-white' 
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>Building Overview</span>
          </button>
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
            <span>Restaurant</span>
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
        
        {/* Breadcrumb navigation */}
        {(venueType !== 'overview' || selectedTheater) && (
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <button 
              onClick={handleBackToOverview}
              className="hover:text-primary-600 transition-colors"
            >
              Building Overview
            </button>
            {venueType !== 'overview' && (
              <>
                <ChevronRight className="w-4 h-4" />
                <button 
                  onClick={() => selectedTheater ? handleBackToTheaterList() : null}
                  className={`${selectedTheater ? 'hover:text-primary-600 transition-colors' : 'text-gray-700 font-medium'}`}
                >
                  {venueType === 'bowling' ? 'Bowling Lanes' : 
                   venueType === 'tables' ? 'Restaurant' : 
                   venueType === 'axe' ? 'Axe Throwing' : 
                   'Movie Theaters'}
                </button>
              </>
            )}
            {selectedTheater && (
              <>
                <ChevronRight className="w-4 h-4" />
                <span className="text-gray-700 font-medium">
                  {theaters.find(t => t.id === selectedTheater)?.name || 'Theater'}
                </span>
              </>
            )}
          </div>
        )}
        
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
        <div className="flex flex-col h-full">
          <div className="flex-1 bg-white rounded-lg border border-gray-200 p-4 mb-4">
            {renderVenueMap()}
          </div>
          <VenueLegend />
        </div>
      </div>

      {/* Venue Selection Modal */}
      {showVenueSelection && (
        <VenueSelectionModal
          venueType={venueType === 'overview' ? 'bowling' : venueType}
          venueId={selectedVenue || ''}
          onClose={() => setShowVenueSelection(false)}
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

      {/* Waitlist Modal */}
      {showWaitlistModal && (
        <WaitlistModal
          venueType={waitlistType}
          onClose={() => setShowWaitlistModal(false)}
          onJoinWaitlist={handleBookingConfirm}
        />
      )}

      {/* Booking Detail Modal */}
      {showBookingDetail && selectedBookingId && (
        <BookingDetailModal
          bookingId={selectedBookingId}
          onClose={() => setShowBookingDetail(false)}
          onEditOrder={handleEditOrder}
        />
      )}
    </div>
  );
}