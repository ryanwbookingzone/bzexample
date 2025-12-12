import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ActivityGrid from './components/Dashboard/ActivityGrid';
import POSSystem from './components/POS/POSSystem';
import CalendarView from './components/Calendar/CalendarView';
import VenueMapView from './components/VenueMap/VenueMapView';
import CRMView from './components/CRM/CRMView';
import GameCardDashboard from './components/GameCard/GameCardDashboard';
import CardIssuance from './components/GameCard/CardIssuance';
import CardTopup from './components/GameCard/CardTopup';
import TransactionHistory from './components/GameCard/TransactionHistory';
import { useStore } from './store/useStore';

const App = () => {
  const [currentView, setCurrentView] = useState('pos');
  const { activities, setActivities } = useStore();
  const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);

  useEffect(() => {
    // Initialize store with default activities if none exist
    if (!activities.length) {
      setActivities(useStore.getState().activities);
    }
  }, [activities, setActivities]);

  const getViewTitle = () => {
    switch (currentView) {
      case 'dashboard':
        return 'Dashboard';
      case 'pos':
        return 'Point of Sale';
      case 'bookings':
        return 'Bookings';
      case 'venuemap':
        return 'Venue Map';
      case 'customers':
        return 'Customers';
      case 'staff':
        return 'Staff Management';
      case 'reports':
        return 'Reports & Analytics';
      case 'schedule':
        return 'Schedule';
      case 'settings':
        return 'Settings';
      case 'crm':
        return 'Customer Relationship Management';
      case 'gamecard':
        return 'GameCard Management';
      case 'gamecard-issue':
        return 'Issue New GameCard';
      case 'gamecard-topup':
        return 'Card Top-up Station';
      case 'gamecard-transactions':
        return 'Transaction History';
      default:
        return 'Dashboard';
    }
  };

  const handleViewBookingInPOS = (bookingId: string) => {
    setSelectedBookingId(bookingId);
    setCurrentView('pos');
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <ActivityGrid activities={[]} />;
      case 'pos':
        return (
          <POSSystem 
            key={selectedBookingId || 'default'} 
            selectedBookingId={selectedBookingId} 
            onBookingSelected={() => setSelectedBookingId(null)} 
          />
        );
      case 'bookings':
        return <CalendarView onViewBookingInPOS={handleViewBookingInPOS} />;
      case 'venuemap':
        return <VenueMapView onBookingCreated={(booking) => console.log('New booking created:', booking)} />;
      case 'crm':
        return <CRMView />;
      case 'gamecard':
        return <GameCardDashboard />;
      case 'gamecard-issue':
        return <CardIssuance />;
      case 'gamecard-topup':
        return <CardTopup />;
      case 'gamecard-transactions':
        return <TransactionHistory />;
      default:
        return <div className="flex items-center justify-center h-full text-gray-500">View not implemented yet</div>;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          title={getViewTitle()} 
          showSearch={false}
        />
        <main className="flex-1 overflow-hidden">
          {renderCurrentView()}
        </main>
      </div>
    </div>
  );
};

export default App;